"use client";

import React from "react";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40 group flex flex-col items-end gap-2">
      <span
        className="hidden sm:inline-block px-3 py-1.5 bg-[#111827] text-white font-bold text-xs rounded-lg shadow-lg translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"
        aria-hidden="true"
      >
        Tanya imammgkacademy.com di WhatsApp!
      </span>

      {/* Floating Button Green Sphere */}
      <a
        href="https://wa.me/6285797733331?text=Halo%20imammgkacademy.com%2C%20saya%20tertarik%20mengenai%20info%20kursus%20persiapan%20ujian%20JLPT%2FJFT%20online."
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg hover:shadow-2xl active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.019 14.12 1.002 11.99 1.002c-5.439 0-9.867 4.373-9.87 9.802-.001 1.955.513 3.864 1.49 5.567l-1.08 3.947 4.108-1.081z" />
        </svg>
      </a>
    </div>
  );
}
