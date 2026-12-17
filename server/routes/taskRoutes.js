import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTasksByProject
} from "../controllers/taskController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.get("/project/:projectId", getTasksByProject);

export default router;