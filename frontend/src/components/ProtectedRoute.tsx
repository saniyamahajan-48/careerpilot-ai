
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const { currentUser, loading } = useAuth();

  // Wait until Firebase checks the session
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
        <LoaderCircle
          size={40}
          className="animate-spin text-indigo-400"
        />

        <p className="text-sm text-slate-400">
          Checking authentication...
        </p>
      </div>
    );
  }

  // Redirect unauthenticated users
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users
  return <>{children}</>;
}

export default ProtectedRoute;
