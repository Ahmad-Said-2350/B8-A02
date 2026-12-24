import { Router } from "express";
import { authController } from "./auth.controller.js";
import { validate } from "../../middleware/validate.middleware.js";
import { signupSchema, loginSchema } from "./auth.validation.js";
const router = Router();
router.post("/signup", validate(signupSchema), authController.signup);
router.post("/login", validate(loginSchema), authController.login);
export const authRoutes = router;
//# sourceMappingURL=auth.route.js.map