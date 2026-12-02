"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Activity,
  Brain,
  Footprints,
  Cpu,
  HeartPulse,
  Camera,
} from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { GsapButton } from "@/components/ui/GsapButton";
import { ensureGsapRegistered } from "@/lib/gsap";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Posture & Digital Assessment",
    shortDesc:
      "Calibrated 2D/3D digital photogrammetry to quantify forward head posture and spinal kinematics.",
    tag: "Photogrammetry",
    icon: Camera,
  },
  {
    num: "02",
    title: "Telerehab Strategy",
    shortDesc:
      "Validated remote evaluation via telePTsys and i-SEA mobile frameworks for accessible care.",
    tag: "telePTsys • i-SEA",
    icon: Activity,
  },
  {
    num: "03",
    title: "Neuroplasticity & TMS",
    shortDesc:
      "Non-invasive cortical modulation (rTMS) and thermal sensory testing for chronic neuropathies.",
    tag: "Cortical Mapping",
    icon: Brain,
  },
  {
    num: "04",
    title: "Gait & Smart Sensors",
    shortDesc:
      "Instrumented insoles and knee-buckling arrest sensors delivering real-time gait biofeedback.",
    tag: "Wearable Sensors",
    icon: Footprints,
  },
  {
    num: "05",
    title: "Assistive Robotics",
    shortDesc:
      "Patented tremor suppression orthoses and fatigue-reducing artificial limb actuation systems.",
    tag: "Patented Devices",
    icon: Cpu,
  },
  {
    num: "06",
    title: "Community Recovery",
    shortDesc:
      "Inclusive school-based telephysiotherapy, reconstructive hand rehab, and post-cancer care.",
    tag: "Global Impact",
    icon: HeartPulse,
  },
];

export const ProcessSliderSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1));
  };

  // GSAP subtle entrance for active card change
  useEffect(() => {
    if (!cardRef.current) return;
    const { gsap } = ensureGsapRegistered();
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.4, x: 18, scale: 0.98 },
      { opacity: 1, x: 0, scale: 1, duration: 0.45, ease: "power3.out" }
    );
  }, [activeIndex]);

  // Visible 3 steps window for desktop stepper
  const visibleSteps = [
    PROCESS_STEPS[activeIndex],
    PROCESS_STEPS[(activeIndex + 1) % PROCESS_STEPS.length],
    PROCESS_STEPS[(activeIndex + 2) % PROCESS_STEPS.length],
  ];

  const activeStep = visibleSteps[0];
  const ActiveIcon = activeStep.icon;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-steel-gradient text-white relative overflow-hidden"
    >
      {/* Ambient soft glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Top Row: Heading + Circular Slider Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] max-w-xl">
            <TextReveal
              italicPrefix="A Clear, Step-by-Step"
              text="Research & Clinical Process"
              italicClassName="font-normal text-white"
            />
          </h2>

          <div className="flex items-center gap-3 shrink-0">
            <GsapButton
              variant="ghost-circle"
              onClick={handlePrev}
              ariaLabel="Previous process step"
            >
              <ChevronLeft size={18} />
            </GsapButton>
            <GsapButton
              variant="ghost-circle"
              onClick={handleNext}
              ariaLabel="Next process step"
            >
              <ChevronRight size={18} />
            </GsapButton>
          </div>
        </div>

        {/* Horizontal Numbered Connector Track */}
        <div className="relative mb-8">
          <div className="hidden md:block absolute top-4 left-0 right-0 h-[1px] bg-white/25" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Active Expanded Step Card (6 cols) */}
            <div className="md:col-span-6 relative">
              <div className="flex items-center gap-3 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveIndex(PROCESS_STEPS.indexOf(activeStep))}
                  className="relative z-10 w-8 h-8 rounded-full bg-white text-[#1b3459] text-xs font-bold flex items-center justify-center shadow-md cursor-pointer"
                >
                  {activeStep.num}
                </button>
                <span className="text-[11px] uppercase tracking-widest text-white/75 font-semibold">
                  Active Focus
                </span>
              </div>

              <div
                ref={cardRef}
                className="rounded-3xl bg-white/12 backdrop-blur-md border border-white/25 p-6 sm:p-7 shadow-[0_16px_40px_rgba(16,35,66,0.16)]"
              >
                <div className="flex items-start gap-5">
                  <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-2xl bg-white text-[#355a85] flex flex-col items-center justify-center shrink-0 shadow-sm">
                    <ActiveIcon size={24} />
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-1 text-[#5b80a8]">
                      Step {activeStep.num}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-white/95">
                      {activeStep.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {activeStep.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed">
                      {activeStep.shortDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Next 2 Upcoming Steps (3 cols each, matching reference) */}
            {visibleSteps.slice(1).map((step) => {
              const stepIdx = PROCESS_STEPS.findIndex((s) => s.num === step.num);
              const StepIcon = step.icon;

              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIndex(stepIdx)}
                  className="md:col-span-3 text-left group cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="relative z-10 w-8 h-8 rounded-full bg-white/15 border border-white/35 text-white text-xs font-bold flex items-center justify-center group-hover:bg-white group-hover:text-[#1b3459] transition-colors">
                      {step.num}
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl border border-white/15 bg-white/5 group-hover:bg-white/12 transition-all space-y-2.5">
                    <StepIcon size={18} className="text-white/80" />
                    <h4 className="text-base font-bold text-white leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-xs text-white/70 line-clamp-2 leading-relaxed">
                      {step.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Indicator Dots */}
        <div className="flex items-center justify-center md:justify-start gap-2 pt-2">
          {PROCESS_STEPS.map((step, idx) => (
            <button
              key={step.num}
              type="button"
              aria-label={`Go to step ${step.num}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? "w-8 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
