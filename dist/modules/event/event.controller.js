import { eventService } from "./event.service.js";
import sendResponse from "../../utils/sendResponse.js";
const createEvent = async (req, res) => {
    const organizerId = req.user.id;
    const result = await eventService.createEvent(req.body, organizerId);
    sendResponse(res, {
        statusCode: 201,
        message: "Event created successfully",
        data: result,
    });
};
const getAllEvents = async (req, res) => {
    const search = typeof req.query.search === "string" ? req.query.search : undefined;
    const result = await eventService.getAllEvents(search);
    sendResponse(res, {
        statusCode: 200,
        message: "Events retrieved successfully",
        data: result,
    });
};
const getEventById = async (req, res) => {
    const id = Number(req.params.id);
    const result = await eventService.getEventById(id);
    sendResponse(res, {
        statusCode: 200,
        message: "Event retrieved successfully",
        data: result,
    });
};
const updateEvent = async (req, res) => {
    const id = Number(req.params.id);
    const result = await eventService.updateEvent(id, req.user.id, req.body);
    sendResponse(res, {
        statusCode: 200,
        message: "Event updated successfully",
        data: result,
    });
};
const deleteEvent = async (req, res) => {
    const id = Number(req.params.id);
    await eventService.deleteEvent(id, req.user.id);
    sendResponse(res, {
        statusCode: 200,
        message: "Event deleted successfully",
        data: null,
    });
};
export const eventController = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.controller.js.map