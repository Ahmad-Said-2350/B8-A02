import express from "express";
const app = express();
app.get("/", (_req, res) => {
    res.json({ message: "EventHive API running" });
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
//# sourceMappingURL=server.js.map