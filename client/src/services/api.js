import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/readme",
    headers: {
        "Content-Type": "application/json",
    },
});

export const generateReadme = (data) => API.post("/generate", data);

export const getAllReadmes = () => API.get("/");

export const getReadmeById = (id) => API.get(`/${ id }`);

export const updateReadme = (id, data) => API.put(`/${ id }`, data);

export const deleteReadme = (id) => API.delete(`/${ id }`);

export default API;

