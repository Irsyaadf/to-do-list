// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto py-4 px-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} <span className="font-semibold">My To-Do App</span>.  
          Built with <span className="text-blue-500">React</span> & <span className="text-green-500">Supabase</span>.
        </p>
      </div>
    </footer>
  );
}
