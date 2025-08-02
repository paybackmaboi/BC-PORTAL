// src/services/api.js
import axios from 'axios';

// Adjust the base URL to match your backend server
const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add auth token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // Assuming token is stored in localStorage after login
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access, e.g., redirect to login
      console.warn('Unauthorized access - redirecting to login');
      localStorage.removeItem('token');
      window.location.href = '/login'; // Adjust path as needed
    }
    return Promise.reject(error);
  }
);

export default api;