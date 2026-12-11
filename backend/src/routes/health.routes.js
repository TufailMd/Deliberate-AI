import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (req, res) => {
  const dbState = mongoose.connection.readyState;

  const databaseStatus = dbState === 1 ? "connected" : "disconnected";

  res.status(dbState === 1 ? 200 : 503).json({
    success: dbState === 1,
    message: "Deliberate Ai API health check",
    service: "Deliberate Ai Backend",
    database: databaseStatus,
    timestamp: new Date().toISOString(),
  });
});

export default router;
