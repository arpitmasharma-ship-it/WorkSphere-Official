import express from "express";

import {
    createWorkspace,
    getWorkspaces,
    addWorkspaceMember,
    updateMemberRole,
removeWorkspaceMember,
} from "../controllers/workspaceController.js";

import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();

/* 
router.use(authMiddleware)
Sabhi neeche defined routes ke liye
 */
// Protect all workspace routes
router.use(authMiddleware); 
/* Iska matlab is router ke dono routes par pehle JWT authentication check hoga.
 Bina valid token ke user workspace create ya fetch nahi kar sakta. */

// Create workspace
router.post("/", createWorkspace);

// Get logged-in user's workspaces
router.get("/", getWorkspaces);

// Add member to workspace
router.post("/:workspaceId/members", addWorkspaceMember);

router.put("/:workspaceId/members/:memberId", updateMemberRole);

router.delete("/:workspaceId/members/:memberId", removeWorkspaceMember);

export default router;