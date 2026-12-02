
import { useEffect, useState } from "react";
import {
  checkBackendHealth,
  checkDatabaseHealth,
} from "../services/api";

type Status = "checking" | "connected" | "disconnected";

export default function BackendStatus() {
  const [backend, setBackend] =
    useState<Status>("checking");

  const [database, setDatabase] =
    useState<Status>("checking");

  useEffect(() => {
    const checkConnections = async () => {
      try {
        const response = await checkBackendHealth();

        setBackend(
          response.status === "healthy"
            ? "connected"
            : "disconnected"
        );
      } catch {
        setBackend("disconnected");
      }

      try {
        const response = await checkDatabaseHealth();

        setDatabase(
          response.connection === "successful"
            ? "connected"
            : "disconnected"
        );
      } catch {
        setDatabase("disconnected");
      }
    };

    void checkConnections();
  }, []);

  const getColor = (status: Status) => {
    if (status === "connected") return "bg-green-400";
    if (status === "disconnected") return "bg-red-400";
    return "bg-yellow-400";
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-300">
      <div className="flex items-center gap-2">
        <span
          className={`h-2.5 w-2.5 rounded-full ${getColor(backend)}`}
        />
        Backend: {backend}
      </div>

      <div className="flex items-center gap-2">
        <span
          className={`h-2.5 w-2.5 rounded-full ${getColor(database)}`}
        />
        Database: {database}
      </div>
    </div>
  );
}
