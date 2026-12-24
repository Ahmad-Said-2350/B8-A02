import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../../config/db.js";
import { env } from "../../config/env.js";
import { AppError } from "../../utils/AppError.js";
const signupUser = async (payload) => {
    const { name, email, password, role } = payload;
    const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (existing.rows.length > 0) {
        throw new AppError("Email already registered", 409);
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(`INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, role, created_at, updated_at`, [name, email, hashedPassword, role]);
    return result.rows[0];
};
const loginUser = async (payload) => {
    const { email, password } = payload;
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (result.rows.length === 0) {
        throw new AppError("Invalid email or password", 401);
    }
    const user = result.rows[0];
    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if (!isPasswordMatched) {
        throw new AppError("Invalid email or password", 401);
    }
    const token = jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, {
        expiresIn: env.jwtExpiresIn,
    });
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};
export const authService = {
    signupUser,
    loginUser,
};
//# sourceMappingURL=auth.service.js.map