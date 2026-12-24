import { Router } from "express";
import { eventController } from "./event.controller.js";
import { auth } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { createEventSchema, eventIdSchema } from "./event.validation.js";

const router = Router();

router.post("/", auth("organizer"), validate(createEventSchema), eventController.createEvent);
router.get("/", eventController.getAllEvents);
router.get("/:id", validate(eventIdSchema, "params"), eventController.getEventById);

export const eventRoutes = router;