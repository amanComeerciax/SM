"use client";

import React, { useState } from "react";
import { Users, GraduationCap, CheckCircle2, Clock, ArrowUpRight, Sparkles, BookOpen } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FadeIn, TextReveal } from "@/components/animations/MotionWrapper";

export const SupervisionSection: React.FC = () => {
  const { supervision } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<"all" | "completed" | "ongoing">("all");
  const [activeScholarIdx, setActiveScholarIdx] = useState(0);

  const filtered = supervision.filter((item) => {
    if (filter === "completed") return item.status === "Completed";
    if (filter === "ongoing") return item.status === "Ongoing";
    return true;
  });

  const spotlightScholar = filtered[activeScholarIdx] || filtered[0] || supervision[0];

  return (
    <section id="supervision" className="py-20 sm:py-24 bg-[#fbf8f2] border-y border-[#ebdcc9] relative overflow-hidden">
      
      {/* Ambient warm champagne glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#fde8ca]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#d8ede3]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Warm Pill and Filter Tabs */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
                <Sparkles size={13} className="text-[#d97706]" />
                <span>MENTORSHIP &amp; RESEARCH LEADERSHIP</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                <TextReveal text="Research Supervision" align="left" />
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
                Guiding 12+ postgraduate and doctoral research scholars across biomechanics, mHealth, and neuro-rehabilitation.
              </p>
            </div>

            {/* Clean Warm Filter Pills (Mobile friendly wrapping) */}
            <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => { setFilter("all"); setActiveScholarIdx(0); }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === "all"
                  ? "bg-[#064e3b] text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-[#faf5ec] border border-[#ebdcc9]"
              }`}
            >
              All (11+)
            </button>
            <button
              onClick={() => { setFilter("ongoing"); setActiveScholarIdx(0); }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === "ongoing"
                  ? "bg-[#b45309] text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-[#faf5ec] border border-[#ebdcc9]"
              }`}
            >
              Active PhD
            </button>
            <button
              onClick={() => { setFilter("completed"); setActiveScholarIdx(0); }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === "completed"
                  ? "bg-[#064e3b] text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-[#faf5ec] border border-[#ebdcc9]"
              }`}
            >
              Completed Theses
            </button>
          </div>
        </div>
        </FadeIn>

        {/* Asymmetrical Master-Detail Split: NO repetitive identical boxes! */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 cols): Doctoral Research Spotlight Feature Card */}
          <div className="lg:col-span-5">
            <FadeIn direction="up" delay={0.2} className="h-full">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fbf7f1] to-[#eef6f0] border-2 border-[#ebd8bf] shadow-md relative overflow-hidden">
                
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                    spotlightScholar.status === "Completed"
                      ? "bg-[#d8ede3] text-[#064e3b]"
                      : "bg-[#fef3c7] text-[#92400e] border border-[#fde68a]"
                  }`}>
                    {spotlightScholar.status === "Completed" ? (
                      <>
                        <CheckCircle2 size={13} />
                        <span>Thesis Successfully Defended</span>
                      </>
                    ) : (
                      <>
                        <Clock size={13} className="text-[#d97706]" />
                        <span>Active Doctoral Research</span>
                      </>
                    )}
                  </span>

                  <span className="text-xs font-bold text-slate-400 font-mono">
                    {spotlightScholar.role}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                    {spotlightScholar.domain}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                    {spotlightScholar.title}
                  </h3>

                  {spotlightScholar.description && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      {spotlightScholar.description}
                    </p>
                  )}
                </div>

                {/* Bottom Highlights & Mentor Badge */}
                <div className="mt-6 pt-5 border-t border-[#ebdcc9] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#064e3b] text-white flex items-center justify-center font-bold text-xs">
                      SM
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 leading-tight">Dr. Suresh Mani</div>
                      <div className="text-[10px] text-slate-500">Principal Supervisor</div>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold text-[#064e3b] bg-[#d8ede3] px-2.5 py-1 rounded-full">
                    LPU Doctoral School
                  </span>
                </div>

              </div>
            </FadeIn>
          </div>

          {/* Right Column (7 cols): Connected Interactive Timeline List (Breaks the box grid!) */}
          <div className="lg:col-span-7">
            <FadeIn direction="up" delay={0.3}>
              <div className="divide-y divide-[#ebdcc9] bg-white/70 backdrop-blur-xs rounded-3xl border border-[#ebdcc9] p-4 sm:p-6 shadow-2xs">
                {filtered.slice(0, 5).map((item, idx) => {
                  const isSelected = item.id === spotlightScholar.id;
                  const isCompleted = item.status === "Completed";

                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveScholarIdx(idx)}
                      className={`py-4 sm:py-5 px-3 sm:px-4 rounded-2xl transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isSelected
                          ? "bg-[#f5ece0]/80 border-l-4 border-[#064e3b] pl-4"
                          : "hover:bg-[#faf5ec]"
                      }`}
                    >
                      <div className="space-y-1 sm:max-w-md">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-slate-400">
                            0{idx + 1}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#064e3b] bg-[#d8ede3] px-2 py-0.5 rounded">
                            {item.domain}
                          </span>
                          {isCompleted ? (
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-full inline-flex items-center gap-1">
                              <CheckCircle2 size={10} /> Completed
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.2 rounded-full inline-flex items-center gap-1">
                              <Clock size={10} /> Active PhD
                            </span>
                          )}
                        </div>

                        <h4 className={`text-xs sm:text-sm font-bold leading-snug transition-colors ${
                          isSelected ? "text-[#064e3b] font-extrabold" : "text-slate-800"
                        }`}>
                          {item.title}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2 sm:self-center flex-shrink-0">
                        <span className="text-[11px] font-semibold text-slate-500">
                          {item.role}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className={`transition-transform ${
                            isSelected ? "text-[#064e3b] translate-x-0.5 -translate-y-0.5" : "text-slate-400"
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>

        </div>

      </div>
    </section>
  );
};
