"use client";

import React, { useEffect, useRef } from "react";
import {
  Activity,
  Brain,
  Footprints,
  Cpu,
  HeartPulse,
  Camera,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TextReveal } from "@/components/animations/TextReveal";
import { ensureGsapRegistered } from "@/lib/gsap";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  Activity,
  Brain,
  Footprints,
  Cpu,
  HeartPulse,
  Camera,
};

export const SpecialtiesGridSection: React.FC = () => {
  const { researchPillars } = PORTFOLIO_DATA;
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".specialty-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="specialities"
      className="py-20 sm:py-24 bg-[#f5f8fc] border-t border-[#e3ebf5] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#4b739e]">
              Core Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1b3459] leading-[1.12]">
              <TextReveal
                italicPrefix="Clinical"
                text="Research Specialties"
                italicClassName="font-normal text-[#254675]"
              />
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4e6582] max-w-sm leading-relaxed">
            Six interdisciplinary pillars uniting digital health, cortical
            neuroplasticity, and wearable biomechanics.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {researchPillars.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Activity;
            const isLead = idx === 0;

            return (
              <div
                key={pillar.title}
                className={`specialty-card rounded-3xl p-6 flex flex-col justify-between transition-all ${
                  isLead
                    ? "bg-steel-card text-white shadow-[0_18px_40px_rgba(27,52,89,0.14)]"
                    : "bg-white text-[#1b3459] border border-[#dce6f2] hover:border-[#4b739e]/50 shadow-xs hover:shadow-md"
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isLead
                          ? "bg-white/15 text-white"
                          : "bg-[#edf3fa] text-[#355a85]"
                      }`}
                    >
                      <Icon size={19} />
                    </span>
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        isLead ? "text-white/60" : "text-[#8ba3bf]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold leading-snug">
                    {pillar.title}
                  </h3>

                  <p
                    className={`text-xs leading-relaxed line-clamp-3 ${
                      isLead ? "text-white/85" : "text-[#516884]"
                    }`}
                  >
                    {pillar.shortDesc}
                  </p>
                </div>

                <div
                  className={`pt-4 mt-5 border-t flex flex-wrap gap-1.5 ${
                    isLead ? "border-white/15" : "border-[#e8eff7]"
                  }`}
                >
                  {pillar.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                        isLead
                          ? "bg-white/15 text-white"
                          : "bg-[#f2f6fb] text-[#355a85]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
