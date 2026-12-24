import { z } from "zod";
export const createBookingSchema = z.object({
    event_id: z.number().int("Must be a whole number").min(1, "Must be at least 1"),
    tickets_booked: z.number().int("Must be a whole number").min(1, "Must be at least 1"),
});
export const bookingIdSchema = z.object({
    id: z.coerce.number().int("Invalid id").min(1, "Invalid id"),
});
//# sourceMappingURL=booking.validation.js.map