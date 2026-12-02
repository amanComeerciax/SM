"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Award, Globe, ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { ensureGsapRegistered } from "@/lib/gsap";

const STORIES = [
  {
    id: "teleptsys",
    quote:
      "telePTsys and Dr. Mani's telerehabilitation protocols transformed remote musculoskeletal assessment, validating internet-based physiotherapy accuracy worldwide.",
    title: "Most Impactful eHealth Award",
    subtitle: "Conferred in Malaysia (2017) • UKM",
    location: "Kuala Lumpur, Malaysia",
    tag: "eHealth Innovation",
  },
  {
    id: "erasmus",
    quote:
      "Leading the LPU node for the ₹8 Crore European Union ERASMUS+ SPIRIT Consortium, uniting Asian and European universities for non-communicable disease prevention.",
    title: "ERASMUS+ SPIRIT Consortium",
    subtitle: "Principal Investigator • ₹8 Cr EU Grant",
    location: "European Union & India",
    tag: "International Grant",
  },
  {
    id: "netherlands",
    quote:
      "Advanced surgical kinematics, tendon transfer protocols, and biomechanical splinting shared across international clinical delegations in Europe and South Asia.",
    title: "Hand Across Borders Delegation",
    subtitle: "Upper Limb Biomechanics • Netherlands",
    location: "Netherlands, Nepal & Bangladesh",
    tag: "Clinical Workshop",
  },
  {
    id: "lpu",
    quote:
      "Mentoring 12+ doctoral and postgraduate researchers in wearable gait sensors, rTMS cortical plasticity, and patented assistive devices at LPU.",
    title: "School of Allied Medical Sciences",
    subtitle: "Professor & Deputy Dean • LPU",
    location: "Punjab, India",
    tag: "Academic Leadership",
  },
];

export const StoriesSliderSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const quoteCardRef = useRef<HTMLDivElement>(null);

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % STORIES.length);
  const handlePrev = () =>
    setActiveIdx((prev) => (prev === 0 ? STORIES.length - 1 : prev - 1));

  useEffect(() => {
    if (!quoteCardRef.current) return;
    const { gsap } = ensureGsapRegistered();
    gsap.fromTo(
      quoteCardRef.current,
      { opacity: 0.35, y: 14, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }
    );
  }, [activeIdx]);

  const activeStory = STORIES[activeIdx];
  const nextStories = [
    STORIES[(activeIdx + 1) % STORIES.length],
    STORIES[(activeIdx + 2) % STORIES.length],
  ];

  return (
    <section id="stories" className="py-20 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Reference Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#1b3459] leading-[1.12]">
            <TextReveal
              italicPrefix="Stories"
              text="of Growth and Achievement"
              italicClassName="font-normal text-[#254675]"
            />
          </h2>
        </div>

        {/* Asymmetric Reference Layout: Main Steel-Blue Quote Card + 2 Preview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Quote Card (7 cols) */}
          <div className="lg:col-span-7">
            <div
              ref={quoteCardRef}
              className="h-full rounded-[2rem] bg-steel-card text-white p-7 sm:p-10 shadow-[0_20px_50px_rgba(27,52,89,0.14)] flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
                  <Award size={13} />
                  <span>{activeStory.tag}</span>
                </span>
                <p className="text-base sm:text-xl font-medium leading-relaxed text-white/95">
                  &ldquo;{activeStory.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-white/15">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/40 shrink-0 bg-gradient-to-b from-[#7ca1c8] to-[#3a5f89]">
                  <Image
                    src="/assets/dr-suresh-mani-cutout.png"
                    alt={activeStory.title}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-bold leading-tight">
                    {activeStory.title}
                  </div>
                  <div className="text-xs text-white/75 mt-0.5">
                    {activeStory.subtitle}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Preview Cards + Circular Navigation (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-2 gap-4 flex-1">
              {nextStories.map((story) => {
                const targetIdx = STORIES.findIndex((s) => s.id === story.id);
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setActiveIdx(targetIdx)}
                    className="group relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#668eb8] to-[#3b5d86] text-white p-5 text-left flex flex-col justify-between min-h-[210px] shadow-md hover:shadow-xl transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15">
                        {story.tag}
                      </span>
                      <Globe size={15} className="text-white/70" />
                    </div>

                    <p className="text-[11px] text-white/80 leading-relaxed line-clamp-3 my-auto">
                      &ldquo;{story.quote}&rdquo;
                    </p>

                    <div className="flex items-end justify-between gap-2 pt-2 border-t border-white/15">
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                          {story.title}
                        </div>
                        <div className="text-[10px] text-white/75 mt-0.5 truncate">
                          {story.location}
                        </div>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#1b3459] transition-colors">
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Navigation Controls */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                {STORIES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Select story ${idx + 1}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIdx
                        ? "w-7 bg-[#4b739e]"
                        : "w-2 bg-[#c8d8ea] hover:bg-[#8faecc]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous story"
                  className="w-10 h-10 rounded-full border border-[#c8d8ea] text-[#1b3459] hover:border-[#4b739e] hover:bg-[#f2f6fb] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next story"
                  className="w-10 h-10 rounded-full border border-[#c8d8ea] text-[#1b3459] hover:border-[#4b739e] hover:bg-[#f2f6fb] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
