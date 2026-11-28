"use client";
/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: The Navbar component renders the top navigation header for the IMR portal.
 * It provides an interactive Admin Login modal that calls Supabase signInAdmin and signOutAdmin.
 * It synchronizes the real Supabase authentication session across the application.
 * It outputs the brand header, CPRG 306 badge, and context-aware login/logout controls.
 */

import { useEffect, useState } from "react";
import { signInAdmin, signOutAdmin, getSession } from "@/lib/movies";

export default function Navbar() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Check Supabase session on load and listen for auth changes
  useEffect(() => {
    async function checkAuth() {
      const session = await getSession();
      setIsAdmin(!!session);
    }
    checkAuth();
    window.addEventListener("admin-change", checkAuth);
    return () => window.removeEventListener("admin-change", checkAuth);
  }, []);

  // Submit real login to Supabase
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInAdmin(email.trim(), password);
      setIsAdmin(true);
      setShowModal(false);
      setEmail("");
      setPassword("");
      window.dispatchEvent(new Event("admin-change"));
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Invalid email or password.");
      }
    } finally {
      setLoading(false);
    }
  }

  // Sign out of Supabase
  async function handleLogout() {
    try {
      await signOutAdmin();
      setIsAdmin(false);
      window.dispatchEvent(new Event("admin-change"));
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <div>
          <h1 className="text-lg font-bold text-slate-900">IMR Movie Portal</h1>
        </div>

        {/* Course badge */}
        <div>
          <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            CPRG 306 · Full Stack Web App
          </span>
        </div>

        {/* Login / Logout Button */}
        <div className="flex items-center gap-3">
          {isAdmin ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                Admin
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded transition"
              >
                Log Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setError("");
                setShowModal(true);
              }}
              className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-1.5 rounded transition"
            >
              Admin Login
            </button>
          )}
        </div>
      </div>

      {/* Supabase Admin Login Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-sm bg-white rounded-lg p-6 shadow-xl space-y-4 text-slate-900"
          >
            <h2 className="text-lg font-bold">Admin Sign In</h2>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded border border-red-200">
                {error}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="webdevtest@email.com"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </div>
          </form>
        </div>
      )}
    </header>
  );
}