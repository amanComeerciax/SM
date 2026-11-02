"use client";

import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Specialities", href: "#specialities" },
    { name: "Overview", href: "#overview" },
    { name: "Mentorship", href: "#supervision" },
    { name: "Inventions", href: "#work" },
    { name: "Publications", href: "#publications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#fbf9f4]/95 backdrop-blur-md border-b border-[#ebdcc9] py-3.5 sm:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo - Serif 'SM' + 'Dr. Suresh Mani' */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="font-serif text-2xl font-bold tracking-tight text-[#064e3b]">
            SM
          </span>
          <span className="font-bold text-slate-900 tracking-tight text-lg sm:text-xl">
            Dr. Suresh Mani
          </span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs lg:text-[13px] font-semibold text-slate-700 hover:text-[#064e3b] transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Button: Dark Green Pill 'Let's Talk ↗' */}
        <div className="hidden sm:flex items-center">
          <a
            href="#contact"
            className="btn-pill-green text-xs py-2.5 px-6"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Hamburger with proper touch target (min 44px) */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2.5 rounded-xl text-slate-800 hover:bg-[#f4ebe0] transition-colors focus:outline-none cursor-pointer"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer (Warm champagne theme with smooth links) */}
      {mobileOpen && (
        <div className="md:hidden bg-[#fbf9f4] border-b border-[#ebdcc9] px-6 py-5 space-y-3 mt-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-bold text-slate-800 hover:text-[#064e3b] py-2 border-b border-[#ebdcc9]/40"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-pill-green text-xs w-full py-3 justify-center"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
