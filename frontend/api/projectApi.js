import api from "./axios.js";

// export const getProjects = () => api.get("/projects");

export const getProjects = (workspaceId) =>
  api.get("/projects", {
    params: { workspaceId },
  });

export const createProject = (projectData) =>
  api.post("/projects", projectData);

export const deleteProject = (id) => {
  return api.delete(`/projects/${id}`)    // iski help se Url ma id chlai jayegi jisse ham backend se req.params kr ke la saktha hai .
}

export const updateProject = (id, projectData) => {
  return api.put(`/projects/${id}`, projectData)
}