import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

export const errorMiddleware = (
error: any,
req: Request,
res: Response,
next: NextFunction
) => {
if (error instanceof AppError) {
    return res.status(error.statusCode).json({
    success: false,
    message: error.message,
    });
}

if (error instanceof SyntaxError) {
    return res.status(400).json({
    success: false,
    message: "Invalid JSON in request body",
    });
}

console.log(error);

return res.status(500).json({
    success: false,
    message: "Internal Server Error",
});
};