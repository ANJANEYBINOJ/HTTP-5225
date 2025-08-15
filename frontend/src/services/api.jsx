import axios from "axios";

const api = axios.create({
  baseURL:"http://localhost:3000",
  headers: { "Content-Type": "application/json" },
  // if you need credentials/cookies: withCredentials: true,
});

export const getSkills   = () => api.get("/api/skills");
export const createSkill = (payload) => api.post("/api/skills", payload);
export const updateSkill = (id, payload) => api.put(`/api/skills/${id}`, payload);
export const deleteSkill = (id) => api.delete(`/api/skills/${id}`);

// Projects
export const getProjects   = () => api.get("/api/projects");
export const createProject = (payload) => api.post("/api/projects", payload);
export const updateProject = (id, payload) => api.put(`/api/projects/${id}`, payload);
export const deleteProject = (id) => api.delete(`/api/projects/${id}`);

export const submitContact = (payload) => api.post('/api/contact', payload);


export default api;
