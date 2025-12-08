import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import sendResponse from "../utils/Response";

const prisma = new PrismaClient();

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    sendResponse(res, 200, true, users);
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to fetch users");
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    sendResponse(res, 200, true, user);
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to fetch user");
  }
};

export const addUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });
    sendResponse(res, 201, true, newUser, "User created successfully");
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to create user");
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const { name, email, password } = req.body;
    let updatedPassword;
    if (password) {
      updatedPassword = await bcrypt.hash(password, 10);
    }
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
        password: updatedPassword || undefined,
      },
    });
    sendResponse(res, 200, true, updatedUser, "User updated successfully");
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to update user");
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id, 10);
    await prisma.user.delete({ where: { id: userId } });
    sendResponse(res, 200, true, null, `User with id ${userId} deleted`);
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to delete user");
  }
};
