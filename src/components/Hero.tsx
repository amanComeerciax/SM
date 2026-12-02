"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TextReveal } from "@/components/animations/TextReveal";
import { GsapButton } from "@/components/ui/GsapButton";
import { ensureGsapRegistered } from "@/lib/gsap";

export const Hero: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    const portrait = portraitRef.current;
    if (!root) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-fade",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          delay: 0.25,
          ease: "power3.out",
        }
      );

      if (portrait) {
        gsap.fromTo(
          portrait,
          { y: 36, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            delay: 0.2,
            ease: "power3.out",
          }
        );

        gsap.to(portrait, {
          scale: 1.03,
          transformOrigin: "bottom center",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-steel-gradient pt-24 sm:pt-28 pb-0 overflow-hidden"
    >
      {/* Soft ambient highlights */}
      <div className="pointer-events-none absolute -top-20 right-1/4 w-[420px] h-[420px] rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#24426b]/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 pb-8 sm:pb-12">
        {/* Relative wrapper so portrait sits flush at bottom edge like reference */}
        <div className="relative">
          {/* Signature Frosted White-to-Transparent Inner Hero Card */}
          <div className="relative rounded-[1.85rem] sm:rounded-[2.25rem] hero-frosted-panel border border-white/40 shadow-[0_24px_60px_rgba(19,40,70,0.16)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[410px] sm:min-h-[460px]">
              {/* Left Typography Column */}
              <div className="lg:col-span-7 px-6 sm:px-12 lg:px-14 py-10 sm:py-14 space-y-5 relative z-20">
                <div className="hero-fade inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4b739e]/10 border border-[#4b739e]/20 text-[11px] font-semibold text-[#1b3459]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4b739e]" />
                  <span>Professor &amp; Deputy Dean • LPU</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#1a345a] leading-[1.08]">
                  <TextReveal
                    italicPrefix="Trusted"
                    text="Rehabilitation Counsel With Proven Expertise"
                    italicClassName="font-normal text-[#1d3962]"
                    triggerOnMount
                  />
                </h1>

                <p className="hero-fade text-xs sm:text-sm text-[#435a78] max-w-md leading-relaxed">
                  With 27+ years of clinical and academic leadership, advancing
                  telerehabilitation, gait sensors, and neuroplasticity.
                </p>

                <div className="hero-fade flex flex-wrap items-center gap-4 pt-1">
                  <GsapButton variant="primary" href="#contact">
                    <span>Schedule a Consultation</span>
                  </GsapButton>

                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1b3459] hover:text-[#4b739e] transition-colors group"
                  >
                    <span>View Patents &amp; Research</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>

              {/* Mobile Portrait (visible on < lg) */}
              <div className="lg:hidden flex justify-center pt-2 px-6">
                <div className="relative w-[260px] sm:w-[320px] aspect-square">
                  <Image
                    src="/assets/dr-suresh-mani-cutout.png"
                    alt={`${personal.name} - Professor & Rehabilitation Scientist`}
                    fill
                    priority
                    sizes="320px"
                    className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(19,40,70,0.28)]"
                  />
                </div>
              </div>
            </div>

            {/* Desktop Cutout Portrait anchored flush inside the upper frosted box */}
            <div
              ref={portraitRef}
              className="hidden lg:block absolute right-2 xl:right-6 bottom-0 w-[410px] xl:w-[450px] h-[420px] xl:h-[455px] pointer-events-none z-10"
            >
              <Image
                src="/assets/dr-suresh-mani-cutout.png"
                alt={`${personal.name} - Professor & Rehabilitation Scientist`}
                fill
                priority
                sizes="450px"
                className="object-contain object-bottom drop-shadow-[0_20px_32px_rgba(16,35,66,0.24)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
