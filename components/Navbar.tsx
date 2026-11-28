"use client";
/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: The Navbar component renders the top navigation header for the IMR portal.
 * It provides an interactive toggle button for switching between guest view and Admin mode.
 * It synchronizes the admin status across the application via browser storage events.
 * It outputs the brand header and an immediate Admin Login / Log Out action button.
 */

import { useEffect, useState } from "react";

export default function Navbar() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const syncAdmin = () => {
      setIsAdmin(localStorage.getItem("imr_admin") === "true");
    };
    syncAdmin();
    window.addEventListener("admin-change", syncAdmin);
    return () => window.removeEventListener("admin-change", syncAdmin);
  }, []);

  function handleToggle() {
    const next = !isAdmin;
    setIsAdmin(next);
    localStorage.setItem("imr_admin", String(next));
    window.dispatchEvent(new Event("admin-change"));
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <div>
          <h1 className="text-lg font-bold text-slate-900">IMR Movie Portal</h1>
        </div>

        <div>
        <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            CPRG 306 · Full Stack Web App
        </span>
        </div>

        {/* 1-Click Login / Logout Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded transition ${
              isAdmin
                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isAdmin ? "Log Out" : "Admin Login"}
          </button>
        </div>
      </div>
    </header>
  );
}