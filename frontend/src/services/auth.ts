import axios from "axios";

import { API_BASE_URL } from "../uitls/config";

axios.defaults.baseURL = API_BASE_URL;

export const register = async (name: string, email: string, password: string) => {
    // Implement your registration logic here, e.g., make an API call
    console.log("Registering with", name, email, password);
    try {
      const response = await axios.post("/auth/register", { name, email, password });
      console.log('response > ', response);
      return response.data;
    } catch (error) {
      console.error("Registration failed", error);
      throw error;
    }
};

export const login = async (email: string, password: string) => {
  // Implement your login logic here, e.g., make an API call
  console.log("Logging in with", email, password);
  try {
    const response = await axios.post("/auth/login", { email, password });
    console.log('response > ', response);
    return response.data;
  } catch (error) {
    // console.error("Login failed", error);
    throw error;
  }
};

export const logout = async () => {
  // Implement your logout logic here, e.g., make an API call
  console.log("Logging out");
  try {
    const response = await axios.post("/auth/logout");
    console.log('response > ', response);
    return response.data;
  } catch (error) {
    console.error("Logout failed", error);
    throw error;
  }
};