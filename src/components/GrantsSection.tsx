"use client";

import React from "react";
import { 
  DollarSign, 
  Globe2, 
  Award, 
  CheckCircle2, 
  Building, 
  Calendar, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const GrantsSection: React.FC = () => {
  const { grants } = PORTFOLIO_DATA;

  return (
    <section id="grants" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <DollarSign size={13} />
            Research Funding & Endowments
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            ₹8+ Crore in Competitive Research Grants Secured
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Leading international and institutional funded consortiums in digital physical therapy, sports sciences, and non-communicable disease prevention.
          </p>
        </div>

        {/* Highlighted Landmark Grant Card: ERASMUS+ SPIRIT */}
        <div className="mb-10 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-950/30 via-slate-900/90 to-slate-900/90 border border-emerald-500/40 shadow-2xl relative overflow-hidden group">
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-all" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  LANDMARK INTERNATIONAL GRANT
                </span>
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <Calendar size={13} className="text-slate-500" />
                  2020 – 2024
                </span>
                <span className="text-xs font-bold text-amber-400 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-800/60">
                  Granted
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-emerald-300 transition-colors leading-tight">
                ERASMUS+ SPIRIT Consortium Project
              </h3>

              <div className="text-sm font-semibold text-emerald-400">
                Funding Agency: European Commission (ERASMUS+ Capacity Building in Higher Education)
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                As <strong className="text-white">Principal Investigator (LPU Node)</strong>, Dr. Suresh Mani coordinated with leading European and Asian universities across Spain, Portugal, Cyprus, India, Indonesia, and Sri Lanka to establish accredited academic curricula and specialized sports and health innovation laboratories.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                  <span>Multinational Consortium Governance</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                  <span>Curriculum & Lab Modernization</span>
                </div>
              </div>
            </div>

            {/* Grant Value Pillar */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-950/70 border border-emerald-500/30 text-center shadow-lg">
              <span className="text-xs uppercase font-bold tracking-widest text-emerald-400 mb-1">
                Total Consortium Grant
              </span>
              <div className="text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight">
                ₹8+ Crore
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                Principal Investigator (LPU)
              </span>
              <p className="text-[11px] text-slate-400 mt-3">
                European Commission Grant Scheme
              </p>
            </div>

          </div>
        </div>

        {/* Secondary Grants & Institutional Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* LPU Seed Grant */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                  Institutional Research Grant
                </span>
                <span className="text-xs font-bold text-slate-400">2019</span>
              </div>

              <h4 className="text-lg font-bold text-white mb-2">
                LPU Seed Money Research Grant
              </h4>

              <div className="text-xs font-semibold text-emerald-400 mb-2">
                Amount: ₹1,00,000 | Role: Principal Investigator
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Funding the initial clinical instrumentation and sensor calibration for digital photogrammetry posture assessment in asymptomatic collegiate subjects.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
              <span>Agency: LPU Research Division</span>
              <span className="text-emerald-400 font-semibold">Granted</span>
            </div>
          </div>

          {/* National Grant Writing Experience */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                  Grant Writing & Reviewer
                </span>
                <span className="text-xs font-bold text-cyan-400">Consortiums</span>
              </div>

              <h4 className="text-lg font-bold text-white mb-2">
                National & International Proposal Submissions
              </h4>

              <div className="text-xs font-semibold text-cyan-400 mb-2">
                DST • ICMR • European Commission • LPU Funds
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Extensive proposal formulation in biomedical devices, non-invasive cortical brain stimulation, and wearable sensors for elderly fall prevention and neurological rehabilitation.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
              <span>Active Principal Investigator</span>
              <span className="text-cyan-400 font-semibold">Multiple Submissions</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
