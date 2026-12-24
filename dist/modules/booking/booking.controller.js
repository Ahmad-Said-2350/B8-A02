import { bookingService } from "./booking.service.js";
import sendResponse from "../../utils/sendResponse.js";
const createBooking = async (req, res) => {
    const result = await bookingService.createBooking(req.body, req.user.id);
    sendResponse(res, {
        statusCode: 201,
        message: "Tickets booked successfully",
        data: result,
    });
};
const getMyBookings = async (req, res) => {
    const result = await bookingService.getMyBookings(req.user.id);
    sendResponse(res, {
        statusCode: 200,
        message: "Bookings retrieved successfully",
        data: result,
    });
};
const cancelBooking = async (req, res) => {
    const bookingId = Number(req.params.id);
    const result = await bookingService.cancelBooking(bookingId, req.user.id);
    sendResponse(res, {
        statusCode: 200,
        message: "Booking cancelled successfully",
        data: result,
    });
};
export const bookingController = {
    createBooking,
    getMyBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.controller.js.map