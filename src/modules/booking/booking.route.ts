import { Router } from "express";
import { bookingController } from "./booking.controller.js";
import { auth } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { createBookingSchema } from "./booking.validation.js";

const router = Router();

router.post("/", auth(), validate(createBookingSchema), bookingController.createBooking);

export const bookingRoutes = router;