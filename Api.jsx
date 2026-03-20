import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7200/api",
});

export const getStudentById = (id) => API.get(`/Students/${id}`);
export const getStudents = () => API.get("/Students");
export const addStudent = (data) => API.post("/Students", data);
export const updateStudent = (id, data) => API.put(`/Students/${id}`, data);
export const deleteStudent = (id) => API.delete(`/Students/${id}`);