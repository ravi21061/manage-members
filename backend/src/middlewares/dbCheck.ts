import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const checkDatabase = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    // Database is running
    return next();
  } catch (error) {
    // console.error("Database connection error:", error);

    return res.status(503).json({
      success: false,
      message: "Database is not reachable",
      error: (error as Error).message,
    });
  }
};
