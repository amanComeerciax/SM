"use client";

import React, { useEffect, useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ensureGsapRegistered } from "@/lib/gsap";

export const WhatsAppFloat: React.FC = () => {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const { phone, name } = PORTFOLIO_DATA.personal;
  const digits = phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hello ${name}, I visited your portfolio and would like to connect.`
  );
  const whatsappUrl = `https://wa.me/${digits}?text=${message}`;

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 0.7, opacity: 0, y: 20 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.6,
          ease: "back.out(1.6)",
        }
      );
    }, btnRef);

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      xTo((e.clientX - rect.left - rect.width / 2) * 0.2);
      yTo((e.clientY - rect.top - rect.height / 2) * 0.2);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <a
      ref={btnRef}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white p-3.5 sm:px-4 sm:py-3 shadow-[0_12px_30px_rgba(22,163,74,0.35)] hover:shadow-[0_16px_36px_rgba(22,163,74,0.48)] transition-colors border border-white/30"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M16.002 3.2C8.944 3.2 3.2 8.942 3.2 16c0 2.256.59 4.46 1.71 6.404L3.092 29.04l6.814-1.787A12.744 12.744 0 0 0 16.002 28.8C23.058 28.8 28.8 23.058 28.8 16c0-7.058-5.742-12.8-12.798-12.8Zm7.49 18.086c-.315.888-1.842 1.696-2.55 1.797-.652.094-1.478.133-2.386-.156-.552-.176-1.26-.41-2.164-.8-3.808-1.644-6.294-5.48-6.484-5.734-.19-.254-1.546-2.058-1.546-3.926 0-1.868.98-2.788 1.326-3.168.348-.38.76-.474 1.012-.474.254 0 .506.002.728.014.234.012.548-.088.858.654.316.76 1.076 2.626 1.17 2.816.094.19.158.412.032.666-.126.254-.19.412-.38.634-.19.222-.4.494-.57.664-.19.19-.388.396-.166.776.222.38.986 1.628 2.118 2.636 1.454 1.298 2.68 1.7 3.06 1.89.38.19.602.158.824-.096.222-.254.95-1.108 1.204-1.488.254-.38.506-.316.854-.19.348.126 2.214 1.044 2.594 1.234.38.19.634.286.728.444.094.158.094.918-.222 1.806Z" />
      </svg>
      <span className="hidden sm:inline-block text-xs font-bold tracking-wide pr-1">
        WhatsApp
      </span>
    </a>
  );
};
