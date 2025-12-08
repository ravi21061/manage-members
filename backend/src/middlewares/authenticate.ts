import { Request, Response, NextFunction } from "express";
import sendResponse from "../utils/Response";

// authenticate using session only 
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    if (req.session && req.session.userId) {
        next();
    } else {
        return sendResponse(res, 401, false, null, "Unauthorized");
    }
};