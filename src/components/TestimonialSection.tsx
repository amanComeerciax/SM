"use client";

import React from "react";
import Image from "next/image";
import { Star, Trophy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FadeIn, TextReveal } from "@/components/animations/MotionWrapper";
import { motion } from "framer-motion";

export const TestimonialSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className="py-20 sm:py-24 bg-[#f5efe4] border-b border-[#ebdcc9] relative overflow-hidden">
      
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#fde8ca]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Warm Pill and Text Reveal */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#d97706]" />
              <span>GLOBAL PEER RECOGNITION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              <TextReveal text="Trusted by Global Institutions" align="center" />
            </h2>
          </div>
        </FadeIn>

        {/* Big Horizontal Testimonial Card with Warm Gold + Mint framing & Scroll FadeIn */}
        <FadeIn direction="up" delay={0.2} distance={32}>
          <div className="max-w-4xl mx-auto overflow-hidden p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-white via-[#fbf7f1] to-[#eef6f0] border-2 border-[#d4be9b] shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
            
            {/* Left Photo with Layered Gold + Mint Backplates */}
            <div className="sm:col-span-5 flex justify-center">
              <div className="relative w-44 h-44 sm:w-56 sm:h-56">
                
                {/* Tilted warm sand shape behind */}
                <div className="absolute inset-0 bg-[#ebdcc9] rounded-2xl transform -rotate-3 scale-95" />

                {/* Tilted mint shape behind */}
                <div className="absolute inset-0 bg-[#d8ede3] rounded-2xl transform rotate-3 translate-x-1.5 translate-y-1.5" />

                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-md bg-slate-100 border-2 border-white">
                  <Image
                    src={personal.photoUrl}
                    alt="Dr. Suresh Mani"
                    fill
                    sizes="250px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-[#064e3b]/95 text-white rounded-xl p-2 text-center text-[10px] font-semibold backdrop-blur-sm flex items-center justify-center gap-1.5 shadow-md">
                    <Trophy size={13} className="text-amber-400" />
                    <span>telePTsys Award (2017)</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Quote Content */}
            <div className="sm:col-span-7 space-y-4">
              
              {/* Star Rating & Gold Tag */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-slate-900">4.9/5</span>
                <span className="text-xs text-[#b45309] font-bold">• International Recognition</span>
              </div>

              {/* Quote text */}
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed italic font-medium">
                &ldquo;telePTsys and Dr. Mani&apos;s telerehabilitation protocols have revolutionized remote physiotherapy accessibility, validating internet-based physical therapy assessments for patients worldwide.&rdquo;
              </p>

              {/* Author / Entity */}
              <div className="pt-3 border-t border-[#ebdcc9]">
                <div className="font-extrabold text-[#064e3b] text-sm sm:text-base">
                  Most Impactful eHealth Innovation Award
                </div>
                <div className="text-xs text-slate-600 font-medium mt-0.5">
                  Conferred in Malaysia (2017) • Universiti Kebangsaan Malaysia &amp; eHealth Summit
                </div>
              </div>

            </div>

          </div>
        </div>
        </FadeIn>

      </div>
    </section>
  );
};
