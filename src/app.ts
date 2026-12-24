import express from "express";
import type { Application } from "express";

const app: Application = express();

app.use(express.json());

app.get("/", (_req, res) => {
res.json({ message: "EventHive API running" });
});

export default app;