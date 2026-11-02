"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Mail, 
  ArrowRight, 
  GraduationCap, 
  Globe, 
  Building2, 
  HeartHandshake, 
  Trophy 
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const Hero: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className="relative pt-6 sm:pt-10 pb-16 sm:pb-20 overflow-hidden bg-[#fbf9f4]">
      
      {/* Decorative ambient gradients (warm amber + forest green + sage) */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#fef3c7]/50 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-32 right-10 w-80 h-80 bg-[#d8ede3]/45 rounded-full blur-3xl pointer-events-none -z-0" />
      
      {/* Organic dark green curve in bottom corner */}
      <div 
        className="absolute -bottom-20 -right-20 w-88 h-88 rounded-full bg-[#064e3b]/90 pointer-events-none z-0 hidden lg:block"
        style={{
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%"
        }}
      />
      <div 
        className="absolute -bottom-10 -right-10 w-64 h-64 rounded-full bg-[#043b2c]/40 pointer-events-none z-0 hidden lg:block"
        style={{
          borderRadius: "45% 55% 50% 50% / 55% 45% 55% 45%"
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Details */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4 sm:space-y-5"
          >
            
            {/* Top Pill Badge with Amber Border & Emerald Live Dot */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/95 border border-[#e6d7c3] shadow-xs text-xs font-semibold text-slate-800">
                <span className="w-2 h-2 rounded-full bg-emerald-600 live-dot flex-shrink-0"></span>
                <span className="text-[11px] sm:text-xs">Available for Academic Collaboration &amp; Keynotes</span>
              </div>
            </motion.div>

            {/* Intro Dash with Green & Gold Accent */}
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-2 pt-0.5"
            >
              <span className="w-6 h-[2px] bg-[#064e3b]"></span>
              <span className="w-2 h-[2px] bg-[#d97706]"></span>
              <span className="text-xs font-extrabold tracking-widest text-[#064e3b] uppercase">
                HELLO, I&apos;M
              </span>
            </motion.div>

            {/* Main Name Heading with Smooth Slide-in */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.08]"
            >
              Dr. Suresh Mani
            </motion.h1>

            {/* Sub-headline & Location with Green + Warm Ochre */}
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="space-y-1"
            >
              <h2 className="text-lg sm:text-2xl font-bold text-[#064e3b] tracking-tight">
                Professor, Researcher &amp; Physiotherapy Leader
              </h2>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#d97706]" />
                <span>Deputy Dean, School of Allied Medical Sciences, LPU</span>
              </div>
            </motion.div>

            {/* Short Description */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed"
            >
              Advancing evidence-based physiotherapy through digital health platforms, wearable biomechanics sensors, and international research collaborations.
            </motion.p>

            {/* Action Buttons (Full width on mobile, inline on tablet+) */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
            >
              <a
                href="#contact"
                className="btn-pill-green text-xs sm:text-sm py-3 px-6 text-center justify-center transition-transform hover:scale-105"
              >
                <span>Contact Me</span>
                <Mail size={15} />
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#faf6ee] text-slate-800 border border-[#ebdcc9] text-xs sm:text-sm font-semibold shadow-xs transition-all hover:border-[#064e3b] hover:-translate-y-0.5"
              >
                <span>Explore Inventions</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>

            {/* Connect Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2 text-xs"
            >
              <span className="text-slate-500 font-semibold text-xs">Connect:</span>
              
              {/* ResearchGate Badge */}
              <a
                href={personal.socialLinks.researchGate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#ebdcc9] shadow-xs hover:border-[#064e3b] text-slate-700 font-semibold transition-all hover:-translate-y-0.5 hover:shadow-sm"
              >
                <span className="font-bold text-[#00cc99] text-xs">R<sup className="text-[9px]">G</sup></span>
                <span className="text-[11px] sm:text-xs">ResearchGate</span>
              </a>

              {/* Google Scholar Badge */}
              <a
                href={personal.socialLinks.googleScholar}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#ebdcc9] shadow-xs hover:border-[#064e3b] text-slate-700 font-semibold transition-all hover:-translate-y-0.5 hover:shadow-sm"
              >
                <GraduationCap size={15} className="text-[#064e3b]" />
                <span className="text-[11px] sm:text-xs">Scholar</span>
              </a>

              {/* LinkedIn Badge */}
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#ebdcc9] shadow-xs hover:border-[#064e3b] text-slate-700 font-semibold transition-all hover:-translate-y-0.5 hover:shadow-sm"
              >
                <span className="w-4 h-4 rounded bg-[#0a66c2] text-white flex items-center justify-center font-bold text-[10px]">
                  in
                </span>
                <span className="text-[11px] sm:text-xs">LinkedIn</span>
              </a>
            </motion.div>

          </motion.div>

          {/* Right Column: Visual Photo Card with Warm Gold + Tilted Mint Background & Animated Award Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end relative pt-2 sm:pt-4 pb-2"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] aspect-[4/4.7]">
              
              {/* Layer 1: Warm Champagne Sand Shape */}
              <div 
                className="absolute inset-0 bg-[#ebdcc9] rounded-[2.5rem] transform -rotate-3 scale-95"
              />

              {/* Layer 2: Tilted Pastel Mint Shape Behind */}
              <div 
                className="absolute inset-0 bg-[#d8ede3] rounded-[2.5rem] transform rotate-3 translate-x-1.5 translate-y-1.5"
              />

              {/* Main Photo Card */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative w-full h-full rounded-[2.2rem] overflow-hidden shadow-xl border-4 border-white bg-slate-100 group"
              >
                <Image
                  src={personal.photoUrl}
                  alt="Dr. Suresh Mani - Professor & Physiotherapy Leader"
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 420px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {/* Floating Award Badge with Gentle Continuous Levitation Animation */}
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-2 right-2 sm:-top-3 sm:-right-3 bg-gradient-to-br from-white via-white to-[#fef8ee] rounded-2xl shadow-lg border border-[#ebd8be] p-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2 z-20"
              >
                <div className="text-amber-500 flex-shrink-0">
                  <Trophy size={20} className="fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-900 leading-tight">telePTsys Award</div>
                  <div className="text-[9px] sm:text-[10px] text-[#b45309] font-bold">Malaysia • 2017</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>

        {/* Institutional Partner Strip: Animated On-Scroll Fluid Ribbon */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 sm:mt-16 p-3 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#f4ece0]/70 border border-[#e5d6c2] backdrop-blur-xs"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-center">
            
            {/* LPU */}
            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 rounded-xl bg-white/80 border border-white/60 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-[#064e3b]/10 text-[#064e3b] flex items-center justify-center flex-shrink-0">
                <Building2 size={18} />
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-800 leading-snug truncate">
                Lovely Professional<br />University
              </div>
            </div>

            {/* Erasmus+ */}
            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 rounded-xl bg-white/80 border border-white/60 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-[#b45309]/10 text-[#b45309] flex items-center justify-center flex-shrink-0">
                <Globe size={18} />
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-800 leading-snug truncate">
                Erasmus+ SPIRIT<br />EU Project (₹8 Cr)
              </div>
            </div>

            {/* UKM */}
            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 rounded-xl bg-white/80 border border-white/60 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-[#064e3b]/10 text-[#064e3b] flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} />
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-800 leading-snug truncate">
                Univ. Kebangsaan<br />Malaysia (UKM)
              </div>
            </div>

            {/* TLM */}
            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 rounded-xl bg-white/80 border border-white/60 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-[#064e3b]/10 text-[#064e3b] flex items-center justify-center flex-shrink-0">
                <HeartHandshake size={18} />
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-800 leading-snug truncate">
                The Leprosy<br />Mission Trust
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
