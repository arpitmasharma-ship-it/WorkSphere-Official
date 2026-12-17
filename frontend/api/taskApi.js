import api from "./axios.js";

// Get all tasks
// export const getTasks = () => api.get("/tasks");
export const getTasks = (workspaceId) =>
  api.get("/tasks", {
    params: { workspaceId },
  });

// Create a task
export const createTask = (taskData) => api.post("/tasks", taskData);

// Update a task
// yeha update ma id isliya leat hai because hama usse params ma send krna hai na isliye .
export const updateTask = (id, taskData) =>
  api.put(`/tasks/${id}`, taskData);

// Delete a task
export const deleteTask = (id) => api.delete(`/tasks/${id}`);


// This is Very Important 
// GET TASKS BY PROJECT ID
export const getTasksByProject = (projectId) =>
  api.get(`/tasks/project/${projectId}`);