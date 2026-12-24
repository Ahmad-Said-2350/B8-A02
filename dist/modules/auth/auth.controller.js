import { authService } from "./auth.service.js";
import sendResponse from "../../utils/sendResponse.js";
const signup = async (req, res) => {
    const result = await authService.signupUser(req.body);
    sendResponse(res, {
        statusCode: 201,
        message: "User registered successfully",
        data: result,
    });
};
const login = async (req, res) => {
    const result = await authService.loginUser(req.body);
    sendResponse(res, {
        statusCode: 200,
        message: "Login successful",
        data: result,
    });
};
export const authController = {
    signup,
    login,
};
//# sourceMappingURL=auth.controller.js.map