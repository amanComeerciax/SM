"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

interface TextRevealProps {
  italicPrefix?: string;
  text: string;
  className?: string;
  italicClassName?: string;
  delay?: number;
  triggerOnMount?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  italicPrefix,
  text,
  className = "",
  italicClassName = "",
  delay = 0,
  triggerOnMount = false,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".gsap-word");
      if (!words.length) return;

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.055,
        delay,
        ease: "power3.out",
      };

      if (!triggerOnMount) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: "top 86%",
          once: true,
        };
      }

      gsap.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        animConfig
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay, triggerOnMount, text, italicPrefix]);

  const prefixWords = italicPrefix ? italicPrefix.split(" ") : [];
  const mainWords = text.split(" ");

  return (
    <span ref={containerRef} className={`inline ${className}`}>
      {prefixWords.map((word, idx) => (
        <span key={`p-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]">
          <span
            className={`gsap-word inline-block font-serif italic font-medium ${italicClassName}`}
          >
            {word}
          </span>
        </span>
      ))}
      {mainWords.map((word, idx) => (
        <span key={`m-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.06em] last:mr-0">
          <span className="gsap-word inline-block">{word}</span>
        </span>
      ))}
    </span>
  );
};
