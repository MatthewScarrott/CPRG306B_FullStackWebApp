"use client";
/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: The Navbar component renders the top navigation header for the IMR portal.
 * It provides an interactive toggle button for switching between guest view and Admin mode.
 * It outputs the brand header and an immediate Admin Login / Log Out action.
 */

interface NavbarProps {
  isAdmin: boolean;
  onToggleAdmin: () => void;
}

export default function Navbar({ isAdmin, onToggleAdmin }: NavbarProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <div>
          <h1 className="text-lg font-bold text-slate-900">IMR Movie Portal</h1>
        </div>
        
        <div>
          <p className="text-xs text-slate-500">CPRG 306 · Full Stack Web App</p>
        </div>

        {/* 1-Click Login / Logout Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleAdmin}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded transition ${
              isAdmin
                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isAdmin ? "Log Out (Admin Mode)" : "Admin Login"}
          </button>
        </div>
      </div>
    </header>
  );
}