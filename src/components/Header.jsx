import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, signOut } = useAuth();

  return (
    <header className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Brand */}
        <h1 className="text-2xl font-extrabold text-white tracking-wide">
          ✅ My<span className="text-yellow-300">Tasks</span>
        </h1>

        {/* User info */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white font-bold">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-gray-100">Welcome back,</p>
            <p className="text-white font-semibold truncate max-w-[200px]">
              {user?.email}
            </p>
          </div>
          <button
            onClick={signOut}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm shadow-md"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
