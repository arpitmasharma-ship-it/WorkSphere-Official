import express from "express";

import {
  createComment,
  getComments,
} from "../controllers/commentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all comment routes
router.use(authMiddleware);

// Add comment to a task
router.post("/:taskId", createComment);

// Get all comments of a task
router.get("/:taskId", getComments);

export default router;