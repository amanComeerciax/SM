"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const Footer: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-steel-gradient text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-block" aria-label="Dr. Suresh Mani Home">
              <BrandLogo variant="light" />
            </a>
            <p className="text-xs text-white/80 leading-relaxed max-w-xs">
              Advancing evidence-based physiotherapy, telerehabilitation, and
              assistive biomechanics through research and clinical mentorship.
            </p>
            <div className="flex items-center gap-3 text-xs font-medium text-white/85 pt-1">
              <a
                href={personal.socialLinks.researchGate}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white underline-offset-4 hover:underline"
              >
                ResearchGate
              </a>
              <span className="text-white/40">•</span>
              <a
                href={personal.socialLinks.googleScholar}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white underline-offset-4 hover:underline"
              >
                Scholar
              </a>
              <span className="text-white/40">•</span>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Professor
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Patents &amp; Works
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-white transition-colors">
                  Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Research Focus */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Research Focus
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>Telerehabilitation (telePTsys)</li>
              <li>Cortical Plasticity &amp; TMS</li>
              <li>Gait &amp; Wearable Sensors</li>
              <li>Assistive Robotics</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <div className="space-y-2 text-xs text-white/80 leading-relaxed">
              <p>Lovely Professional University, Phagwara, Punjab 144411</p>
              <p>
                <a href={`tel:${personal.phone}`} className="hover:text-white">
                  {personal.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${personal.primaryEmail}`}
                  className="hover:text-white"
                >
                  {personal.primaryEmail}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/70">
          <p>
            © 2026 Dr. Suresh Mani. All rights reserved. School of Allied Medical
            Sciences, LPU.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
