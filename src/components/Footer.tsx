"use client";

import React from "react";
import { ArrowUp, Mail, Phone, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const Footer: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#03211a] text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Banner: 'Let's Work Together' */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-emerald-900/60 items-center">
          
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Let&apos;s Work<br />Together
            </h2>
            <div className="flex items-center gap-4 text-xs font-semibold text-emerald-200/70 pt-1">
              <a href={personal.socialLinks.researchGate} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">ResearchGate</a>
              <span>•</span>
              <a href={personal.socialLinks.googleScholar} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Scholar</a>
              <span>•</span>
              <a href={personal.socialLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>

          {/* Two Outlined Contact Cards with deep emerald background */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <a
              href={`mailto:${personal.primaryEmail}`}
              className="p-5 rounded-2xl border border-emerald-800/40 bg-emerald-950/40 hover:bg-emerald-900/40 transition-all flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-900/80 flex items-center justify-center text-emerald-300 flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-emerald-300/80">Official Email</div>
                <div className="text-xs sm:text-sm font-bold text-white truncate">{personal.primaryEmail}</div>
              </div>
            </a>

            <a
              href={`tel:${personal.phone}`}
              className="p-5 rounded-2xl border border-emerald-800/40 bg-emerald-950/40 hover:bg-emerald-900/40 transition-all flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-900/80 flex items-center justify-center text-emerald-300 flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-emerald-300/80">Direct Phone</div>
                <div className="text-xs sm:text-sm font-bold text-white truncate">{personal.phone}</div>
              </div>
            </a>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/60">
          <p>© 2026 Dr. Suresh Mani. All rights reserved. LPU School of Allied Medical Sciences.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-emerald-200/80 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
};
