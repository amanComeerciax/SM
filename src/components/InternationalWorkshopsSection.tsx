"use client";

import React from "react";
import { MapPin, Calendar, Sparkles, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FadeIn, TextReveal, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrapper";

export const InternationalWorkshopsSection: React.FC = () => {
  const { internationalTrainings } = PORTFOLIO_DATA;

  const flagMap: Record<string, string> = {
    "Netherlands": "🇳🇱",
    "Nepal": "🇳🇵",
    "Bangladesh": "🇧🇩",
    "India": "🇮🇳"
  };

  return (
    <section className="py-20 sm:py-24 bg-[#f8f5ef] border-b border-[#e5decb] relative overflow-hidden">
      
      {/* Decorative ambient warm circle */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-[#ebdcc7]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Warm Pill and Text Reveal */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
              <Sparkles size={13} className="text-[#d97706]" />
              <span>GLOBAL ENGAGEMENT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
              <TextReveal text="International Delegations" align="center" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Conducted expert surgical biomechanics and electrophysiology training worldwide.
            </p>
          </div>
        </FadeIn>

        {/* Horizontal Flowing Timeline Pathway with Staggered Entrance */}
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          
          {internationalTrainings.map((item, idx) => {
            const countryKey = Object.keys(flagMap).find(c => item.location.includes(c)) || "India";
            const flag = flagMap[countryKey] || "🌐";

            return (
              <StaggerItem key={item.title} className="h-full">
                <div
                  className="p-6 rounded-3xl bg-white border border-[#dfd5c5] hover:border-[#064e3b]/50 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden h-full"
                >
                  {/* Step indicator tag */}
                  <div className="absolute top-3 right-4 text-[10px] font-mono font-bold text-[#b45309]">
                    0{idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-3xl">{flag}</span>
                      <span className="text-[11px] font-bold text-[#064e3b] bg-[#d8ede3] px-2.5 py-0.5 rounded-full">
                        {item.date.split(" ")[item.date.split(" ").length - 1]}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#064e3b] mb-2">
                      <MapPin size={13} className="flex-shrink-0" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-[#064e3b] transition-colors mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-3">
                      {item.focus}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-400 truncate">
                    {item.organizer}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
};
