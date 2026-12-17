import express from "express";
import {
  getProjects,
  createProject,
  deleteProject,
  updateProject,
} from "../controllers/projectController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all project routes
router.use(authMiddleware);

router.get("/", getProjects);
router.post("/", createProject);
router.delete("/:id", deleteProject);
router.put("/:id", updateProject);

export default router;