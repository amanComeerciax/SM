"use client";

import React, { useState } from "react";
import { ArrowUpRight, ShieldCheck, ArrowRight, Copy, Check, Sparkles } from "lucide-react";
import { FadeIn, TextReveal } from "@/components/animations/MotionWrapper";

export const WorkShowcaseSection: React.FC = () => {
  const [copiedApp, setCopiedApp] = useState<string | null>(null);

  const handleCopy = (appNo: string) => {
    navigator.clipboard.writeText(appNo);
    setCopiedApp(appNo);
    setTimeout(() => setCopiedApp(null), 2000);
  };

  const otherPatents = [
    {
      title: "Sensor Based Device for Knee Buckling Prevention",
      appNo: "540220",
      filing: "May 2024",
      status: "Published",
      category: "Rehabilitation & Orthopedics",
      desc: "Wearable lightweight smart sensor cuff continuously monitoring knee kinematics to prevent sudden eccentric collapse while walking."
    },
    {
      title: "Hand Tremor Control Device for Parkinson's Disease",
      appNo: "202111053329",
      filing: "Nov 2021",
      status: "Published",
      category: "Neurological Medical Device",
      desc: "Wearable orthosis engineered to attenuate involuntary tremors during functional coordination exercises and daily activities."
    },
    {
      title: "Smart Insole for Limb Load Asymmetry Biofeedback",
      appNo: "Sensors & Actuators Tech",
      filing: "2024 Research",
      status: "Clinical Tech",
      desc: "Closed-loop instrumented insole measuring vertical ground reaction force symmetry and eliminating compensatory gait overloading."
    }
  ];

  return (
    <section id="work" className="py-20 sm:py-24 bg-[#f9f6f0] border-y border-[#e8e2d5] relative overflow-hidden">
      
      {/* Decorative ambient gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-96 bg-[#f2e7d5]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
              <Sparkles size={13} className="text-[#d97706]" />
              <span>PATENTS &amp; IPR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
              <TextReveal text="My Inventions & Research" align="center" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Intellectual property in biomedical hardware, wearable sensor robotics, and telerehabilitation.
            </p>
          </div>
        </FadeIn>

        {/* Feature Spotlight 1: GRANTED PATENT HERO CARD with On-scroll entrance */}
        <FadeIn direction="up" delay={0.2}>
          <div className="mb-8 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fbf7f1] to-[#eef6f1] border-2 border-[#d4be9b] shadow-lg relative overflow-hidden group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fef3c7] text-[#92400e] text-[11px] sm:text-xs font-extrabold border border-[#fde68a]">
                  <ShieldCheck size={14} className="text-[#d97706]" />
                  <span>OFFICIALLY GRANTED PATENT</span>
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Govt of India • Filing: Dec 2021
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-tight group-hover:text-[#064e3b] transition-colors">
                A Self-Active Movement with Mobilization Device
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                Therapeutic rehabilitation device enabling patients with adhesive capsulitis (frozen shoulder) and joint stiffness to safely perform controlled, multi-planar self-mobilization with continuous range-of-motion monitoring.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs">
                <span className="text-slate-500 font-semibold text-[11px] sm:text-xs">Category: AI &amp; Mobilization</span>
                <button
                  onClick={() => handleCopy("202111056281")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#d5c6b0] hover:border-[#064e3b] font-mono text-[11px] font-bold text-slate-800 transition-colors cursor-pointer"
                >
                  {copiedApp === "202111056281" ? (
                    <>
                      <Check size={12} className="text-[#064e3b]" />
                      <span className="text-[#064e3b]">Copied App No!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>App: 202111056281</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Badge Column: Compact on mobile, prominent on desktop */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="p-4 sm:p-6 rounded-2xl bg-white border border-[#e5d8c3] shadow-xs text-center w-full sm:w-auto min-w-0 sm:min-w-[200px] flex sm:flex-col items-center justify-center gap-3 sm:gap-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#d8ede3] text-[#064e3b] flex items-center justify-center font-bold text-base sm:text-lg sm:mx-auto sm:mb-2 flex-shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div className="text-left sm:text-center">
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900">Patent Granted</div>
                  <div className="text-[10px] sm:text-xs text-slate-500">Dr. Suresh Mani</div>
                </div>
              </div>
            </div>

          </div>
        </div>
        </FadeIn>

        {/* 3 Horizontal Slender Patent Strips with On-Scroll FadeIn */}
        <FadeIn direction="up" delay={0.3}>
          <div className="space-y-4">
            {otherPatents.map((item) => (
              <div
                key={item.title}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-[#e4dccd] hover:border-[#064e3b]/40 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#d8ede3] text-[#064e3b]">
                      {item.status}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {item.category} • {item.filing}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#064e3b] transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0 self-end md:self-center">
                  <button
                    onClick={() => handleCopy(item.appNo)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#fafafa] border border-slate-200 hover:border-[#064e3b] font-mono text-[11px] font-bold text-slate-700 transition-colors cursor-pointer"
                  >
                    {copiedApp === item.appNo ? (
                      <>
                        <Check size={12} className="text-[#064e3b]" />
                        <span className="text-[#064e3b]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>{item.appNo}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Bottom Button */}
        <FadeIn direction="up" delay={0.4}>
          <div className="mt-12 text-center">
            <a href="#publications" className="btn-pill-green text-xs sm:text-sm py-3 px-8">
              <span>View All Publications (33+)</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
