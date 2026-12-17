import api from "./axios.js";

// GET ACTIVITY HISTORY
export const getActivities = (workspaceId) =>
  api.get(`/activities/${workspaceId}`);