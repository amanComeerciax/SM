"use client";

import React, { useEffect, useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TextReveal } from "@/components/animations/TextReveal";
import { ensureGsapRegistered } from "@/lib/gsap";

const FLAG_MAP: Record<string, string> = {
  Netherlands: "🇳🇱",
  Nepal: "🇳🇵",
  Bangladesh: "🇧🇩",
  India: "🇮🇳",
};

export const JourneyDelegationsSection: React.FC = () => {
  const { experiences, internationalTrainings } = PORTFOLIO_DATA;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-item",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      className="py-20 sm:py-24 bg-white border-t border-[#e8eff7] relative overflow-hidden"
    >
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Academic & Clinical Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#4b739e]">
                Career Trajectory
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1b3459] leading-[1.12]">
                <TextReveal
                  italicPrefix="27+ Years"
                  text="Academic & Clinical Journey"
                  italicClassName="font-normal text-[#254675]"
                />
              </h2>
            </div>

            <div className="space-y-3.5">
              {experiences.slice(0, 4).map((exp) => (
                <div
                  key={`${exp.role}-${exp.period}`}
                  className="journey-item p-4 sm:p-5 rounded-2xl bg-[#f7fafe] border border-[#dce6f2] hover:border-[#4b739e]/50 transition-all flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-[#edf3fa] text-[#355a85] flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase size={16} />
                    </span>
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-[#1b3459] leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-[#516884]">{exp.organization}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#4b739e] bg-white border border-[#dce6f2] px-2.5 py-1 rounded-full shrink-0">
                    {exp.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Global Clinical Delegations */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#4b739e]">
                Global Workshops
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1b3459] leading-[1.12]">
                <TextReveal
                  italicPrefix="International"
                  text="Clinical Delegations"
                  italicClassName="font-normal text-[#254675]"
                />
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {internationalTrainings.map((item, idx) => {
                const countryKey =
                  Object.keys(FLAG_MAP).find((c) => item.location.includes(c)) ||
                  "India";
                const flag = FLAG_MAP[countryKey] || "🌐";

                return (
                  <div
                    key={item.title}
                    className="journey-item rounded-2xl bg-steel-card text-white p-5 flex flex-col justify-between gap-4 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl" aria-hidden="true">
                        {flag}
                      </span>
                      <span className="text-[10px] font-mono text-white/70">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-white/80 line-clamp-2">
                        {item.focus}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[10px] text-white/75">
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin size={11} />
                        {countryKey}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Calendar size={11} />
                        {item.date.split(" ").slice(-1)[0]}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
