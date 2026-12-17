import express from "express";
import { getActivities } from "../controllers/activityController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:workspaceId", authMiddleware, getActivities);

export default router;