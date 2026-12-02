"use client";

import React, { useRef, useEffect } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

interface GsapButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "white" | "outline" | "ghost-circle";
  className?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

export const GsapButton: React.FC<GsapButtonProps> = ({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  ariaLabel,
  target,
  rel,
}) => {
  const btnRef = useRef<HTMLElement>(null);
  const flairRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = btnRef.current;
    const flair = flairRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      xTo(relX * 0.16);
      yTo(relY * 0.18);

      if (flair) {
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        gsap.to(flair, {
          left: `${px}%`,
          top: `${py}%`,
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    const onMouseEnter = () => {
      if (flair) {
        gsap.to(flair, { scale: 1, opacity: 1, duration: 0.35, ease: "power2.out" });
      }
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
      if (flair) {
        gsap.to(flair, { scale: 0, opacity: 0, duration: 0.35, ease: "power2.in" });
      }
    };

    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mouseleave", onMouseLeave);

    return () => {
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseenter", onMouseEnter);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  const baseStyles =
    "relative inline-flex items-center justify-center gap-2 overflow-hidden font-semibold transition-shadow duration-300 cursor-pointer select-none group";

  const variantStyles: Record<NonNullable<GsapButtonProps["variant"]>, string> = {
    primary:
      "bg-[#4c74a0] text-white rounded-xl px-6 py-3 text-xs sm:text-sm shadow-[0_8px_20px_rgba(31,54,92,0.2)] hover:shadow-[0_12px_28px_rgba(31,54,92,0.3)]",
    white:
      "bg-white text-[#1d3557] rounded-xl px-5 py-2.5 text-xs sm:text-sm shadow-[0_6px_18px_rgba(16,35,66,0.12)] hover:shadow-[0_10px_24px_rgba(16,35,66,0.2)]",
    outline:
      "bg-white/90 text-[#1d3557] border border-[#c6d6e8] rounded-xl px-5 py-2.5 text-xs sm:text-sm hover:border-[#4c74a0]",
    "ghost-circle":
      "w-10 h-10 rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:border-white",
  };

  const flairColor =
    variant === "primary"
      ? "bg-[#24426b]"
      : variant === "white"
      ? "bg-[#e7eff8]"
      : variant === "outline"
      ? "bg-[#edf3fa]"
      : "bg-white/25";

  const innerContent = (
    <>
      <span
        ref={flairRef}
        aria-hidden="true"
        className={`pointer-events-none absolute w-[220%] aspect-square rounded-full -translate-x-1/2 -translate-y-1/2 scale-0 opacity-0 ${flairColor}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {innerContent}
    </button>
  );
};
