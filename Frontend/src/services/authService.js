import api from "./api";

// User login
export const loginUser = async (loginData) => {
  const response = await api.post("/auth/login", loginData);
  return response.data;
};

// User registration
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

// Admin registration
export const registerAdmin = async (adminData) => {
  const response = await api.post("/auth/register-admin", adminData);
  return response.data;
};
