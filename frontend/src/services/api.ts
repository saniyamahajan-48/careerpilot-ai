
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface HealthResponse {
  status: string;
  service: string;
}

export interface DatabaseHealthResponse {
  status: string;
  database: string;
  connection: string;
}

export const checkBackendHealth = async () => {
  const response = await api.get<HealthResponse>(
    "/api/v1/health"
  );

  return response.data;
};

export const checkDatabaseHealth = async () => {
  const response = await api.get<DatabaseHealthResponse>(
    "/api/v1/health/db"
  );

  return response.data;
};

export default api;
