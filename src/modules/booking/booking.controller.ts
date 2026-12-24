import type { Request, Response } from "express";
import { bookingService } from "./booking.service.js";
import sendResponse from "../../utils/sendResponse.js";

const createBooking = async (req: Request, res: Response) => {
  const result = await bookingService.createBooking(req.body, req.user!.id);

  sendResponse(res, {
    statusCode: 201,
    message: "Tickets booked successfully",
    data: result,
  });
};

export const bookingController = {
  createBooking,
};