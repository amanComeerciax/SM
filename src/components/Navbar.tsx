"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { GsapButton } from "@/components/ui/GsapButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Specialties", href: "#specialities" },
  { name: "Process", href: "#process" },
  { name: "Work", href: "#work" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#436993]/92 backdrop-blur-md shadow-[0_8px_30px_rgba(18,38,68,0.18)] py-3 border-b border-white/15"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" aria-label="Dr. Suresh Mani Home">
          <BrandLogo variant="light" />
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActive(link.name)}
                className={`relative flex items-center gap-1.5 text-xs lg:text-[13px] font-medium transition-colors py-1 ${
                  isActive ? "text-white font-semibold" : "text-white/80 hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
                )}
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right White CTA Button */}
        <div className="hidden sm:flex items-center">
          <GsapButton variant="white" href="#contact" className="!px-5 !py-2.5 !rounded-xl">
            <span>Let&apos;s Talk</span>
          </GsapButton>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-xl text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-3 rounded-2xl bg-[#24426b]/95 backdrop-blur-lg border border-white/15 p-5 space-y-2 shadow-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setActive(link.name);
                setMobileOpen(false);
              }}
              className="flex items-center justify-between text-sm font-medium text-white/90 hover:text-white py-2.5 border-b border-white/10 last:border-b-0"
            >
              <span>{link.name}</span>
              <ArrowUpRight size={14} className="text-white/60" />
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 rounded-xl bg-white text-[#1b3459] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
