"use client";

import React from "react";

const SPECIALTY_ITEMS = [
  "Telerehabilitation",
  "Neuro-Rehabilitation",
  "Gait Biomechanics",
  "Wearable Sensors",
  "Assistive Robotics",
  "Digital Photogrammetry",
];

export const MarqueeStrip: React.FC = () => {
  const repeated = [...SPECIALTY_ITEMS, ...SPECIALTY_ITEMS, ...SPECIALTY_ITEMS];

  return (
    <div className="bg-[#233c63] text-white py-3.5 border-y border-white/10 overflow-hidden select-none">
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-white/95 px-5 sm:px-7">
              {item}
            </span>
            <span className="text-white/45 text-xs" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
