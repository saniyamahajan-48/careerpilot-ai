
import axios from "axios";
import { auth } from "../config/firebase";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000",

  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
  },
});

// Firebase Authentication Interceptor

api.interceptors.request.use(
  async (config) => {
    const currentUser = auth.currentUser;

    if (currentUser) {
      const token = await currentUser.getIdToken();

      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// Backend Health Response

export interface HealthResponse {
  status: string;
  service: string;
}

// Database Health Response

export interface DatabaseHealthResponse {
  status: string;
  database: string;
  connection: string;
}

// Authenticated User Response

export interface AuthenticatedUserResponse {
  uid: string;
  email: string | null;
  name: string | null;
  email_verified: boolean;
}

// Backend Health Check

export const checkBackendHealth =
  async (): Promise<HealthResponse> => {
    const response = await api.get<HealthResponse>(
      "/api/v1/health"
    );

    return response.data;
  };

// Database Health Check

export const checkDatabaseHealth =
  async (): Promise<DatabaseHealthResponse> => {
    const response = await api.get<DatabaseHealthResponse>(
      "/api/v1/health/db"
    );

    return response.data;
  };

// Get Authenticated User

export const getAuthenticatedUser =
  async (): Promise<AuthenticatedUserResponse> => {
    const response =
      await api.get<AuthenticatedUserResponse>(
        "/api/v1/auth/me"
      );

    return response.data;
  };

export default api;
