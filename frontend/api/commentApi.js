import api from "./axios.js";

// Get comments of a task
export const getComments = (taskId) => {
  return api.get(`/comments/${taskId}`);
};

// Add a comment to a task
export const createComment = (taskId, text) => {
  return api.post(`/comments/${taskId}`, { text });
};