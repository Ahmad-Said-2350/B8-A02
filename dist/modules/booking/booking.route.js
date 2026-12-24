import { Router } from "express";
import { bookingController } from "./booking.controller.js";
import { auth } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { createBookingSchema, bookingIdSchema } from "./booking.validation.js";
const router = Router();
router.post("/", auth(), validate(createBookingSchema), bookingController.createBooking);
router.get("/", auth(), bookingController.getMyBookings);
router.patch("/:id/cancel", auth(), validate(bookingIdSchema, "params"), bookingController.cancelBooking);
export const bookingRoutes = router;
//# sourceMappingURL=booking.route.js.map