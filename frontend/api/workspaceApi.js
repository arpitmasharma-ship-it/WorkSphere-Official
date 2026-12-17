
import api from "./axios.js";

// Create workspace
export const createWorkspace = (workspaceData) => {
  return api.post("/workspaces", workspaceData);
};

// Get logged-in user's workspaces
export const getWorkspaces = () => {
  return api.get("/workspaces");
};

// Add member to workspace
export const addWorkspaceMember = (workspaceId, memberData) =>
    api.post(`/workspaces/${workspaceId}/members`, memberData);


// Update member role
export const updateMemberRole = (workspaceId, memberId, role) =>
    api.put(`/workspaces/${workspaceId}/members/${memberId}`, { role });

// Remove workspace member
export const removeWorkspaceMember = (workspaceId, memberId) =>
    api.delete(`/workspaces/${workspaceId}/members/${memberId}`);