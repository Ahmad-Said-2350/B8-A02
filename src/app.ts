import express from "express";
import type { Application } from "express";

import { errorMiddleware } from "./middleware/error.middleware.js";
import { authRoutes } from './modules/auth/auth.route.js';


const app: Application = express();

app.use(express.json());

app.get("/", (req, res) => {
res.json({ message: "EventHive API running" });
});


app.use("/api/v1/auth", authRoutes);





app.use(errorMiddleware);

export default app;