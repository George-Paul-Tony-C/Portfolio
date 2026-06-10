import React from "react";

export default function Logo() {
  return (
    <div className="flex items-center space-x-2 group cursor-pointer">
      {/* SVG Geometric Node Logo */}
      <svg
        className="w-8 h-8 text-blue-500 transition-transform duration-500 group-hover:rotate-180"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
      
      {/* Text Mark */}
      <span className="font-bold tracking-wider text-sm md:text-base text-white font-mono">
        GPT<span className="text-blue-500">.C</span>
      </span>
    </div>
  );
}