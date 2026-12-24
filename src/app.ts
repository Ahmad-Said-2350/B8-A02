import express from "express";
import type { Application } from "express";
import { authRoutes } from "./modules/auth/auth.route.js";
import { eventRoutes } from "./modules/event/event.route.js";
import { bookingRoutes } from "./modules/booking/booking.route.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { AppError } from "./utils/AppError.js";

const app: Application = express();

app.use(express.json());

app.get("/", (req, res) => {
res.json({ message: "EventHive API running" });
});




app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/bookings", bookingRoutes);

app.use((req, res, next) => {
next(new AppError("Route not found", 404));
});

app.use(errorMiddleware);

export default app;