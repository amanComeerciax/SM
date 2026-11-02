"use client";

import React from "react";
import { 
  Activity, 
  Footprints, 
  Brain, 
  Cpu, 
  HeartHandshake, 
  Layers, 
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { FadeIn, TextReveal } from "@/components/animations/MotionWrapper";

export const SpecialtiesSection: React.FC = () => {
  return (
    <section id="specialities" className="py-20 sm:py-24 bg-[#f5efe4] border-b border-[#ebdcc9] relative overflow-hidden">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#fde8ca]/45 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#d8ede3]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Warm Pill */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
              <Sparkles size={13} className="text-[#d97706]" />
              <span>SPECIALIZED CLINICAL DOMAINS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
              <TextReveal text="Key Clinical Specialties" align="center" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Advancing clinical physical therapy through sensor biomechanics, cortical stimulation, and digital health.
            </p>
          </div>
        </FadeIn>

        {/* Dynamic Bento & Shelf Layout (Breaks the repetitive square-box grid!) */}
        <div className="space-y-6">
          
          {/* Top Row: Large Featured Card (8 cols) + Deep Green Card (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            
            {/* Spotlight 1: Telerehabilitation (Warm Champagne & Mint Horizontal Card) */}
            <div className="lg:col-span-8">
              <FadeIn direction="up" delay={0.2} className="h-full">
                <div className="p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fbf7f1] to-[#eef6f1] border-2 border-[#ebd8bf] shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row justify-between gap-6 relative overflow-hidden group h-full">
              <div className="space-y-3 max-w-md">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d8ede3] text-[#064e3b] text-[11px] font-bold">
                  <Activity size={13} />
                  <span>Flagship Innovation • telePTsys</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-[#064e3b] transition-colors leading-tight">
                  Telerehabilitation &amp; Digital Health Platforms
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pioneering remote clinical protocols, digital neck pain tele-assessment (i-SEA), and internet-based physiotherapy platforms validated across multi-center trials.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600">
                  <span className="px-3 py-1 rounded-full bg-white border border-[#ebdcc9] text-[#b45309] font-bold">Awarded 2017 (Malaysia)</span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#ebdcc9]">Published in SAGE JTT</span>
                </div>
              </div>

              <div className="flex sm:flex-col justify-between sm:items-end">
                <div className="w-14 h-14 rounded-2xl bg-[#064e3b] text-white flex items-center justify-center shadow-md">
                  <Activity size={26} />
                </div>
                <div className="w-9 h-9 rounded-full bg-white group-hover:bg-[#064e3b] group-hover:text-white flex items-center justify-center text-slate-400 transition-colors shadow-xs">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
            </FadeIn>
          </div>

          {/* Spotlight 2: Big Deep Green Feature Card with Gold Accent */}
          <div className="lg:col-span-4">
            <FadeIn direction="up" delay={0.3} className="h-full">
              <a
                href="#contact"
                className="bg-[#064e3b] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:bg-[#043b2c] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 group cursor-pointer relative overflow-hidden min-h-[220px] h-full"
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#d8ede3]/15 rounded-full blur-2xl group-hover:bg-[#d8ede3]/25 transition-colors" />

                <div className="flex justify-between items-center relative z-10">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    Let&apos;s Collaborate
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-[#064e3b] transition-all text-white">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="relative z-10 pt-4">
                  <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                    Have Any Clinical or Research Project?
                  </h3>
                  <p className="text-xs text-emerald-100/80 mt-2">
                    Open for multi-center research trials, grant collaborations, and doctoral mentorship.
                  </p>
                </div>
              </a>
            </FadeIn>
          </div>

        </div>

        {/* Bottom Row: Connected Fluid Domain Shelf with On-scroll FadeIn */}
        <FadeIn direction="up" delay={0.4}>
          <div className="p-2 sm:p-3 rounded-3xl bg-white/80 border border-[#ebdcc9] backdrop-blur-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ebdcc9]">
              
              {/* Domain 1: Gait Biomechanics */}
              <div className="p-4 sm:p-5 hover:bg-[#faf5ec] transition-colors rounded-2xl group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#d8ede3] text-[#064e3b] flex items-center justify-center font-bold">
                    <Footprints size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-[#b45309] uppercase tracking-wider bg-[#fef3c7] px-2 py-0.5 rounded-full">
                    Sensors
                  </span>
                </div>
                <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-[#064e3b] transition-colors">
                  Gait Biomechanics
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  Wearable instrumented insoles &amp; dynamic limb load symmetry biofeedback.
                </p>
              </div>

              {/* Domain 2: Cortical Plasticity */}
              <div className="p-4 sm:p-5 hover:bg-[#faf5ec] transition-colors rounded-2xl group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#fef3c7] text-[#b45309] flex items-center justify-center font-bold">
                    <Brain size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-[#064e3b] uppercase tracking-wider bg-[#d8ede3] px-2 py-0.5 rounded-full">
                    Neurology
                  </span>
                </div>
                <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-[#064e3b] transition-colors">
                  Cortical Plasticity (TMS)
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  Transcranial Magnetic Stimulation for neuropathic pain &amp; stroke motor recovery.
                </p>
              </div>

              {/* Domain 3: Assistive Robotics */}
              <div className="p-4 sm:p-5 hover:bg-[#faf5ec] transition-colors rounded-2xl group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#d8ede3] text-[#064e3b] flex items-center justify-center font-bold">
                    <Cpu size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-[#b45309] uppercase tracking-wider bg-[#fef3c7] px-2 py-0.5 rounded-full">
                    Devices
                  </span>
                </div>
                <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-[#064e3b] transition-colors">
                  Assistive Robotics
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  Parkinson&apos;s tremor control orthosis &amp; knee buckling prevention supports.
                </p>
              </div>

              {/* Domain 4: Community & Hand Rehab */}
              <div className="p-4 sm:p-5 hover:bg-[#faf5ec] transition-colors rounded-2xl group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#064e3b] text-white flex items-center justify-center font-bold">
                    <HeartHandshake size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-[#064e3b] uppercase tracking-wider bg-[#d8ede3] px-2 py-0.5 rounded-full">
                    Public Health
                  </span>
                </div>
                <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-[#064e3b] transition-colors">
                  Community &amp; Hand Rehab
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  WHO disability studies, leprosy reconstructive surgery &amp; tendon transfers.
                </p>
              </div>

            </div>
          </div>
        </FadeIn>

        </div>

      </div>
    </section>
  );
};
