import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { ValidationError, validationResult } from "express-validator";

// Types
import { ErrorMessageType } from "../types/errorMessageType";

import sendResponse from "../utils/Response";

declare module "express-session" {
  interface SessionData {
    userId: number;
    email?: string;
    name: string;
  }
}

const prisma = new PrismaClient();

export const registerUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendResponse(res, 400, false, errors, errors.array()[0].msg);
  }
  const { name, email, password } = req.body;
  // Registration logic here (e.g., save user to database)
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });
    console.log("Registered user:", user);
    req.session.userId = user.id;
    req.session.email = user.email;
    req.session.name = user.name;
    return sendResponse(
      res,
      201,
      true,
      { email: user.email },
      "User registered successfully"
    );
  } catch (error) {
    return sendResponse(res, 500, false, null, "Registration failed");
  }
};

export const loginUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendResponse(res, 400, false, errors, errors.array()[0].msg);
  }
  const { email, password } = req.body;
  // Login logic here (e.g., verify user credentials)
  try {
    const user = await prisma.user.findUnique({
      where: { email }
    });
    if (user && (await bcrypt.compare(password, user.password))) {
      req.session.userId = user.id;
      req.session.email = user.email;
      req.session.name = user.name;
      return sendResponse(
        res,
        200,
        true,
        {
          id: user.id,
          email: user.email,
          name: user.name
        },
        "Login successful"
      );
    } else {
      return sendResponse(res, 401, false, null, "Invalid credentials");
    }
  } catch (error) {
    return sendResponse(res, 500, false, null, "Login failed");
  }
};

export const logoutUser = (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      return sendResponse(res, 500, false, null, "Logout failed");
    }
    return sendResponse(res, 200, true, null, "Logout successful");
  });
};
