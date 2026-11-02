"use client";

import React from "react";
import { 
  Clock, 
  DollarSign, 
  BookMarked, 
  Lightbulb, 
  Users, 
  Globe2 
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const MetricsRibbon: React.FC = () => {
  const { metrics } = PORTFOLIO_DATA;

  const icons = [
    <Clock key="clock" className="text-teal-400" size={24} />,
    <DollarSign key="dollar" className="text-emerald-400" size={24} />,
    <BookMarked key="book" className="text-cyan-400" size={24} />,
    <Lightbulb key="bulb" className="text-amber-400" size={24} />,
    <Users key="users" className="text-indigo-400" size={24} />,
    <Globe2 key="globe" className="text-blue-400" size={24} />
  ];

  return (
    <section id="metrics" className="relative z-10 py-10 border-y border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {metrics.map((item, index) => (
            <div
              key={item.label}
              className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle top indicator line on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 group-hover:scale-110 transition-transform">
                  {icons[index % icons.length]}
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  {item.suffix}
                </span>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1 group-hover:text-cyan-400 transition-colors">
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-slate-300 mb-1">
                  {item.label}
                </div>
                <p className="text-[11px] text-slate-400 leading-tight">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
