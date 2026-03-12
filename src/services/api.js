import axios from "axios";

const API_BASE = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE,
});

// Attach JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// AUTH
export const login = (data) => api.post("/auth/login", data);

// CARS
export const getCars = () => api.get("/cars");
export const getCar = (id) => api.get(`/cars/${id}`);
export const addCar = (car) => api.post("/cars", car);
export const updateCar = (id, car) => api.put(`/cars/${id}`, car);
export const deleteCar = (id) => api.delete(`/cars/${id}`);

export default api;
