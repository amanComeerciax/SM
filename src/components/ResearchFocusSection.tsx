"use client";

import React from "react";
import { 
  Activity, 
  Brain, 
  Footprints, 
  Cpu, 
  HeartPulse, 
  Camera, 
  Tag, 
  ArrowRight,
  Layers
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const ResearchFocusSection: React.FC = () => {
  const { researchPillars } = PORTFOLIO_DATA;

  const iconMap: Record<string, React.ReactNode> = {
    Activity: <Activity className="text-cyan-400" size={24} />,
    Brain: <Brain className="text-teal-400" size={24} />,
    Footprints: <Footprints className="text-emerald-400" size={24} />,
    Cpu: <Cpu className="text-amber-400" size={24} />,
    HeartPulse: <HeartPulse className="text-rose-400" size={24} />,
    Camera: <Camera className="text-indigo-400" size={24} />,
  };

  return (
    <section id="research" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-950/80 border border-teal-800/60 text-teal-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Layers size={13} />
              Interdisciplinary Domains
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Research Focus & Specialized Expertise
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Addressing complex biomechanical impairments and clinical accessibility through clinical trials, bioengineering collaborations, and digital health software architectures.
            </p>
          </div>

          <a
            href="#publications"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
          >
            <span>View Related Publications</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 6 Research Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {researchPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="glass-panel p-6 sm:p-7 rounded-3xl flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300 border border-slate-800/90 relative overflow-hidden"
            >
              {/* Subtle accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-all" />

              <div>
                {/* Icon & Category Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700/80 group-hover:scale-110 group-hover:border-cyan-500/40 transition-all shadow-md">
                    {iconMap[pillar.icon] || <Activity className="text-cyan-400" size={24} />}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Core Focus
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-2.5">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {pillar.longDesc}
                </p>
              </div>

              {/* Research Tags */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5 mt-2">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-800/70 text-slate-300 border border-slate-700/50 group-hover:border-slate-600 transition-colors"
                  >
                    <Tag size={10} className="text-teal-400" />
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
