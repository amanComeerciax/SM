"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "light",
  showSubtitle = true,
  className = "",
}) => {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      {/* Custom Bespoke SM Kinetic Monogram Mark */}
      <div
        className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "bg-white/14 border border-white/30 shadow-[0_6px_18px_rgba(16,35,66,0.18)] backdrop-blur-sm"
            : "bg-gradient-to-br from-[#1b3459] to-[#4b739e] border border-[#355a85]/20 shadow-md"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="w-6 h-6 sm:w-7 sm:h-7"
          aria-hidden="true"
        >
          {/* Flowing S-curve (Movement & Spine) */}
          <path
            d="M8.5 27.5C8.5 22.5 12.2 20 14.8 20C17.4 20 17.4 14.5 14.2 13.2C11.6 12.2 9.4 14.2 9.4 16.5"
            stroke={isLight ? "#e6f0fb" : "#cfe0f4"}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Crisp M Monogram (Mani) */}
          <path
            d="M16.8 28.5V15.2L22.5 22.5L28.2 15.2V28.5"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Neuro-rehab Pulse Spark */}
          <circle cx="30.2" cy="10.8" r="2.1" fill="#ffffff" />
          {/* Subtle Baseline Horizon */}
          <path
            d="M9 32H31"
            stroke={isLight ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.4)"}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif italic text-xl sm:text-[1.45rem] font-semibold tracking-tight ${
            isLight ? "text-white" : "text-[#1b3459]"
          }`}
        >
          Dr. Suresh Mani
        </span>
        {showSubtitle && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.18em] mt-0.5 ${
              isLight ? "text-white/75" : "text-[#4b739e]"
            }`}
          >
            PT • PhD • LPU
          </span>
        )}
      </div>
    </div>
  );
};
