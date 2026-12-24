import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
export const auth = (...allowedRoles) => {
    return (req, res, next) => {
        const header = req.headers.authorization;
        if (!header) {
            throw new AppError("Authentication token is missing", 401);
        }
        let token = header;
        if (header.startsWith("Bearer ")) {
            token = header.slice(7);
        }
        let decoded;
        try {
            decoded = jwt.verify(token, env.jwtSecret);
        }
        catch (error) {
            throw new AppError("Invalid or expired token", 401);
        }
        req.user = {
            id: decoded.id,
            role: decoded.role,
        };
        if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
            throw new AppError("You do not have permission to perform this action", 403);
        }
        next();
    };
};
//# sourceMappingURL=auth.middleware.js.map