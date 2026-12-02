"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = "",
  suffix = "",
  duration = 1.4,
  className = "",
}) => {
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const obj = { val: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
        },
      });
    }, numRef);

    return () => ctx.revert();
  }, [value, prefix, suffix, duration]);

  return (
    <span ref={numRef} className={className}>
      {prefix}0{suffix}
    </span>
  );
};
