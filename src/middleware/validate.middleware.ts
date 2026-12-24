import type { NextFunction, Request, Response } from "express";

export const validate = (schema: any, target: string = "body") => {
return (req: Request, res: Response, next: NextFunction) => {
    const dataToCheck = (req as any)[target];
    const result = schema.safeParse(dataToCheck);

    if (!result.success) {
    const errors = result.error.issues.map((issue: any) => {
        return {
        field: issue.path.join("."),
        message: issue.message,
        };
    });

    return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: errors,
    });
    }

    if (target === "body") {
    req.body = result.data;
    }

    next();
};
};