
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";

import { getAuthenticatedUser } from "../services/api";

import type {
  AuthenticatedUserResponse,
} from "../services/api";

export default function VerifiedUser() {
  const { currentUser } = useAuth();

  const [user, setUser] =
    useState<AuthenticatedUserResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchVerifiedUser = async () => {
      setLoading(true);
      setError("");
      setUser(null);

      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        const data = await getAuthenticatedUser();

        if (active) {
          setUser(data);
        }
      } catch {
        if (active) {
          setError(
            "Unable to verify your identity with the backend."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchVerifiedUser();

    return () => {
      active = false;
    };
  }, [currentUser]);

  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-5 text-slate-300">
        <LoaderCircle
          className="animate-spin text-indigo-400"
          size={22}
        />

        <p>Verifying your identity with the backend...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5">
        <div className="flex items-center gap-3 text-red-400">
          <ShieldAlert size={24} />

          <h3 className="font-semibold">
            Backend Verification Failed
          </h3>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          {error || "No authenticated user found."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6">
      <div className="flex items-center gap-3">
        <ShieldCheck
          size={28}
          className="text-emerald-400"
        />

        <div>
          <h3 className="text-lg font-semibold text-emerald-400">
            Backend Authentication Successful
          </h3>

          <p className="text-sm text-slate-400">
            Your Firebase identity has been verified by FastAPI.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-400">
            Full Name
          </p>

          <p className="font-medium text-white">
            {user.name || "Not provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">
            Email Address
          </p>

          <p className="break-all font-medium text-white">
            {user.email || "Not provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">
            Email Verification
          </p>

          <p
            className={
              user.email_verified
                ? "text-emerald-400"
                : "text-yellow-400"
            }
          >
            {user.email_verified
              ? "Verified"
              : "Not Verified"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">
            API Authentication
          </p>

          <p className="font-medium text-emerald-400">
            Authorized
          </p>
        </div>
      </div>
    </div>
  );
}
