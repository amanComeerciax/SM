"use client";

import React, { useState } from "react";
import { Plus, Minus, CheckCircle2 } from "lucide-react";

export const OverviewSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const accordionItems = [
    {
      title: "Education & Qualifications",
      content: (
        <ul className="space-y-2.5 text-xs text-slate-600">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">PhD in Physiotherapy</strong> (2014–2017) — Universiti Kebangsaan Malaysia (UKM)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Master of Physiotherapy (MPT)</strong> (2006–2008) — Dr. M.G.R Medical University</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Bachelor of Physiotherapy (BPT)</strong> (1995–1999) — Dr. M.G.R Medical University</span>
          </li>
        </ul>
      )
    },
    {
      title: "Professional Leadership (27 Years)",
      content: (
        <ul className="space-y-2.5 text-xs text-slate-600">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Professor &amp; Deputy Dean</strong>, Lovely Professional University (2018 – Present)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Senior PT &amp; HOD</strong>, The Leprosy Mission Hospital Purulia (2008 – 2014)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Research &amp; Clinical Physiotherapist</strong>, TLMRRC &amp; VISWAS CP School (1999 – 2006)</span>
          </li>
        </ul>
      )
    },
    {
      title: "Patents & Intellectual Property (5 Patents)",
      content: (
        <ul className="space-y-2.5 text-xs text-slate-600">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-[#064e3b] bg-[#d8ede3] px-2 py-0.5 rounded font-bold">GRANTED:</strong> Self-Active Shoulder Mobilization Device (App: 202111056281)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Published:</strong> Knee Buckling Prevention Device (May 2024, App: 540220)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Published:</strong> Parkinson&apos;s Tremor Control Device (App: 202111053329)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Published:</strong> Exoskeleton Artificial Limb &amp; ML DDoS Detection</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">Copyrights:</strong> i-SEA Mobile App, telePTsys Platform, Photogrammetry Module</span>
          </li>
        </ul>
      )
    },
    {
      title: "Research Grants (₹8+ Crore)",
      content: (
        <ul className="space-y-2.5 text-xs text-slate-600">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">ERASMUS+ SPIRIT Project</strong> — ₹8 Crore (Principal Investigator, EU Consortium Scheme)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span><strong className="text-slate-900">LPU Seed Money Grant</strong> — ₹1 Lakh (Photogrammetry posture analysis)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#064e3b] mt-1.5 flex-shrink-0" />
            <span>Active grant formulation and reviewer for DST and ICMR initiatives.</span>
          </li>
        </ul>
      )
    }
  ];

  return (
    <section id="overview" className="py-20 sm:py-24 bg-[#fbf9f4] border-y border-[#ebdcc9] relative overflow-hidden">
      
      {/* Ambient background light */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#fde8ca]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Summary Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-[#d97706]" />
              <span>CAREER &amp; CREDENTIALS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              All over my details find here...
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              A comprehensive overview of Dr. Suresh Mani&apos;s academic degrees, clinical appointments, patent portfolio, and multi-crore international research grants.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#ebdcc9] shadow-2xs text-[#064e3b] text-xs font-bold">
                <CheckCircle2 size={15} className="text-[#064e3b]" />
                <span>33 SCOPUS/WoS Papers • 5 Patents • ₹8+ Cr Grants</span>
              </div>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7 space-y-3.5">
            {accordionItems.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? "border-[#c4b197] bg-white shadow-md -translate-y-0.5" 
                      : "border-[#ebdcc9] bg-[#f7f2e8]/80 hover:bg-white/90"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[52px] px-5 sm:px-6 py-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 pr-2">
                      {item.title}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "bg-[#064e3b] text-white rotate-180" : "bg-[#ebdcc9] text-slate-700"
                    }`}>
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-[#ebdcc9]/60 bg-gradient-to-b from-white to-[#faf6ef] animate-in fade-in duration-200">
                      {item.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
