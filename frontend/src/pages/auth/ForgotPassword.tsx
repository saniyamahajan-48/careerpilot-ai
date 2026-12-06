
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

import {
  GraduationCap,
  Mail,
  LockKeyhole,
  ArrowLeft,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import { FirebaseError } from "firebase/app";
import { resetPassword } from "../../services/authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const successMessage =
    "If an account exists with this email, a password reset link will be sent. Please check your inbox and spam folder.";

  const handleResetPassword = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      await resetPassword(email.trim());

      setSuccess(successMessage);
    } catch (err) {
      if (err instanceof FirebaseError) {
        switch (err.code) {
          case "auth/invalid-email":
            setError("Please enter a valid email address.");
            break;

          case "auth/user-not-found":
            setSuccess(successMessage);
            break;

          case "auth/too-many-requests":
            setError(
              "Too many requests. Please try again later."
            );
            break;

          case "auth/network-request-failed":
            setError(
              "Network error. Check your internet connection."
            );
            break;

          default:
            setError(
              "Unable to process your request. Please try again."
            );
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">

      <div className="w-full max-w-md">

        {/* Brand Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <GraduationCap
            size={36}
            className="text-indigo-400"
          />

          <span className="text-2xl font-bold">
            CareerPilot
            <span className="text-indigo-400"> AI</span>
          </span>
        </Link>

        {/* Password Reset Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/10">
            <LockKeyhole
              size={30}
              className="text-indigo-400"
            />
          </div>

          <h1 className="text-center text-2xl font-bold">
            Forgot password?
          </h1>

          <p className="mt-3 text-center text-sm leading-relaxed text-slate-400">
            Enter your registered email address and
            we'll send you a password reset link.
          </p>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400"
            >
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0"
              />

              <p>{success}</p>
            </div>
          )}

          <form
            onSubmit={handleResetPassword}
            className="mt-6 space-y-5"
          >

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-500"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSuccess("");
                    setError("");
                  }}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  required
                />
              </div>
            </div>

            {/* Reset Button */}
            <button
              type="submit"
              disabled={loading || Boolean(success)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                  Sending Reset Link...
                </>
              ) : success ? (
                "Request Submitted"
              ) : (
                "Send Reset Link"
              )}
            </button>

          </form>

          {/* Back to Login */}
          <Link
            to="/login"
            className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
          >
            <ArrowLeft size={16} />
            Back to login
          </Link>

        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Secure authentication powered by Firebase.
        </p>

      </div>
    </div>
  );
}
