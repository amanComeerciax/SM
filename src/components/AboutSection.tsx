"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FadeIn, TextReveal } from "@/components/animations/MotionWrapper";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";

export const AboutSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 sm:py-24 bg-[#f9f6f0] border-y border-[#e8e2d5] relative overflow-hidden">
      
      {/* Decorative ambient warm background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f3ebd9]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d8ede3]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Circular Photo with Layered Shapes */}
          <div className="lg:col-span-5 flex justify-center">
            <FadeIn direction="right" delay={0.1}>
              <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                
                {/* Tilted Warm Gold & Mint Shapes Behind */}
                <div className="absolute inset-0 bg-[#e6dcce] rounded-[3rem] transform -rotate-6 scale-95" />
                <div className="absolute inset-0 bg-[#d8ede3] rounded-[3rem] transform rotate-3 translate-x-2 translate-y-2" />

                {/* Circular Avatar Frame */}
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden border-4 border-white shadow-xl relative bg-slate-100 group">
                  <Image
                    src={personal.photoUrl}
                    alt="Dr. Suresh Mani"
                    fill
                    sizes="(max-width: 768px) 260px, 320px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Floating Badge with Gold Accent */}
                <div className="absolute -bottom-3 -right-2 sm:bottom-3 sm:right-0 bg-white rounded-2xl shadow-xl p-3 sm:px-4 sm:py-3 border border-[#ebd9c0] flex items-center gap-3 float-animation z-10">
                  <div className="w-10 h-10 rounded-full bg-[#064e3b] text-white flex items-center justify-center font-bold text-xs shadow-md shadow-[#064e3b]/25">
                    <ArrowUpRight size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 leading-none">27+ Years</div>
                    <div className="text-[11px] text-[#b45309] font-bold mt-0.5">Clinical Leadership</div>
                  </div>
                </div>

              </div>
            </FadeIn>
          </div>

          {/* Right Text & Flowing Fluid Layout */}
          <div className="lg:col-span-7 space-y-6">
            
            <FadeIn direction="up" delay={0.15}>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
                <Sparkles size={13} className="text-[#d97706]" />
                <span>WHO AM I</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                <TextReveal text="About Dr. Suresh Mani" align="left" />
              </h2>
            </FadeIn>

            <FadeIn direction="up" delay={0.25}>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Professor, Researcher, and Deputy Dean at Lovely Professional University. Over 27 years of clinical mastery, academic leadership, and pioneering research in telerehabilitation, gait biomechanics, wearable sensors, and neuroplasticity.
              </p>
            </FadeIn>

            {/* Seamless Connected Fluid Metric Ribbon with Animated Counters */}
            <FadeIn direction="up" delay={0.35}>
              <div className="p-1 sm:p-1.5 rounded-2xl sm:rounded-full bg-white border border-[#e4dcce] shadow-xs max-w-xl">
                <div className="grid grid-cols-3 divide-x divide-slate-100 text-center">
                  <div className="py-2.5 sm:py-3 px-2">
                    <div className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                      <AnimatedCounter value={27} suffix="+" />
                    </div>
                    <div className="text-[10px] sm:text-xs font-semibold text-slate-500">Years Experience</div>
                  </div>
                  <div className="py-2.5 sm:py-3 px-2">
                    <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#064e3b] tracking-tight">
                      <AnimatedCounter value={33} suffix="+" />
                    </div>
                    <div className="text-[10px] sm:text-xs font-semibold text-slate-500">Scopus / WoS</div>
                  </div>
                  <div className="py-2.5 sm:py-3 px-2">
                    <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#b45309] tracking-tight">
                      <AnimatedCounter value={8} prefix="₹" suffix="+ Cr" />
                    </div>
                    <div className="text-[10px] sm:text-xs font-semibold text-slate-500">Grants Won</div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Warm Champagne Quote Callout Strip */}
            <FadeIn direction="up" delay={0.45}>
              <div className="p-4 sm:p-5 rounded-2xl bg-[#faf5ec] border-l-4 border-[#064e3b] border-y border-r border-[#eddcc7] max-w-xl">
                <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed font-medium">
                  &ldquo;Bridging 27+ years of bedside physiotherapy with sensor engineering and telerehabilitation to restore human dignity and physical independence.&rdquo;
                </p>
              </div>
            </FadeIn>

            {/* Green Pill Button matching Hero */}
            <FadeIn direction="up" delay={0.55}>
              <a
                href="#contact"
                className="btn-pill-green text-xs sm:text-sm py-3 px-8"
              >
                <span>Get In Touch</span>
                <Mail size={15} />
              </a>
            </FadeIn>

          </div>

        </div>

      </div>
    </section>
  );
};
