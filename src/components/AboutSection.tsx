"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X, Zap, Thermometer, Footprints, Activity, GraduationCap, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TextReveal } from "@/components/animations/TextReveal";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { GsapButton } from "@/components/ui/GsapButton";
import { ensureGsapRegistered } from "@/lib/gsap";

const LAB_HIGHLIGHTS = [
  {
    title: "Transcranial Magnetic Stimulation (TMS)",
    tag: "Cortical Plasticity",
    desc: "Non-invasive motor cortex (M1) neuromodulation for chronic neuropathic pain and post-stroke recovery.",
    icon: Zap,
  },
  {
    title: "Thermal Sensory Analyzer (TSA-II)",
    tag: "Quantitative Sensory Testing",
    desc: "Computer-assisted warm/cold threshold testing for early detection of small-fiber neuropathy.",
    icon: Thermometer,
  },
  {
    title: "Sensor-Instrumented Insoles",
    tag: "Wearable Biomechanics",
    desc: "Closed-loop biofeedback measuring ground reaction forces and limb load symmetry during gait.",
    icon: Footprints,
  },
  {
    title: "Electromyography & NCS (EMG/NCV)",
    tag: "Electrophysiology",
    desc: "Evoked CMAP and SNAP latency profiling across peripheral nerve trunks for neuropathy grading.",
    icon: Activity,
  },
];

export const AboutSection: React.FC = () => {
  const { personal, education } = PORTFOLIO_DATA;
  const [labModalOpen, setLabModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Signature Steel-Blue Card with Stats */}
          <div className="lg:col-span-6 about-reveal">
            <div className="rounded-[2rem] bg-steel-card p-6 sm:p-8 text-white shadow-[0_20px_50px_rgba(27,52,89,0.16)] space-y-8">
              {/* Top Inside Card: Photo + Short Summary + White CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                <div className="sm:col-span-5">
                  <div className="relative aspect-[4/4.3] w-full max-w-[210px] mx-auto sm:mx-0 rounded-2xl overflow-hidden border border-white/25 shadow-lg bg-gradient-to-b from-[#7ca1c8] to-[#3f648e]">
                    <Image
                      src="/assets/dr-suresh-mani-cutout.png"
                      alt={personal.name}
                      fill
                      sizes="210px"
                      className="object-cover object-top scale-105"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-4">
                  <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed font-normal">
                    With 27+ years of clinical and academic leadership, I advance
                    patient recovery through telerehabilitation, sensor
                    biomechanics, and neuroplasticity.
                  </p>
                  <GsapButton variant="white" href="#contact" className="!text-xs !px-5 !py-2.5">
                    <span>Request Collaboration</span>
                  </GsapButton>
                </div>
              </div>

              {/* Bottom Inside Card: 4 Animated Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-5 border-t border-white/15">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight">
                    <AnimatedCounter value={27} suffix="+" />
                  </div>
                  <div className="text-[11px] text-white/75 mt-1 leading-tight">
                    Years Experience
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight">
                    <AnimatedCounter value={33} suffix="+" />
                  </div>
                  <div className="text-[11px] text-white/75 mt-1 leading-tight">
                    Indexed Papers
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight">
                    <AnimatedCounter value={8} prefix="₹" suffix="Cr+" />
                  </div>
                  <div className="text-[11px] text-white/75 mt-1 leading-tight">
                    Grants Secured
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight">
                    <AnimatedCounter value={8} suffix="+" />
                  </div>
                  <div className="text-[11px] text-white/75 mt-1 leading-tight">
                    Patents &amp; IPRs
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Heading + Interactive Lab Preview */}
          <div className="lg:col-span-6 space-y-6 about-reveal">
            <div className="space-y-2.5">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1b3459] leading-[1.12]">
                <TextReveal
                  italicPrefix="About"
                  text="the Professor"
                  italicClassName="font-normal text-[#254675]"
                />
              </h2>
              <p className="text-xs sm:text-sm text-[#4e6582] max-w-md leading-relaxed">
                Deputy Dean &amp; Head of Physiotherapy at LPU, mentoring 12+
                doctoral scholars and leading international clinical research.
              </p>
            </div>

            {/* Interactive Lab & Credentials Card */}
            <button
              type="button"
              onClick={() => setLabModalOpen(true)}
              className="group relative w-full max-w-md rounded-2xl overflow-hidden border border-[#d6e2f0] bg-gradient-to-br from-[#eef4fb] via-[#f8fbff] to-[#e4edf8] p-5 sm:p-6 text-left shadow-sm hover:shadow-md hover:border-[#4b739e]/50 transition-all cursor-pointer block"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#4b739e]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4b739e]" />
                    Clinical Lab &amp; Credentials
                  </span>
                  <div className="text-sm sm:text-base font-bold text-[#1b3459]">
                    TMS, TSA-II, Smart Insoles &amp; EMG
                  </div>
                  <p className="text-[11px] text-[#556d8c]">
                    Explore neurophysiology equipment &amp; UKM PhD credentials
                  </p>
                </div>

                <span className="w-11 h-11 rounded-full bg-[#4b739e] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 group-hover:bg-[#1b3459] transition-all">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-[#d6e2f0] flex items-center gap-3 text-[11px] font-medium text-[#3b577c]">
                <span>PhD (UKM)</span>
                <span className="text-[#9cb4cf]">•</span>
                <span>MPT / BPT</span>
                <span className="text-[#9cb4cf]">•</span>
                <span>ERASMUS+ PI</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Modal: Clinical Lab Capabilities & Education */}
      {labModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10233e]/60 backdrop-blur-sm"
          onClick={() => setLabModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#dce6f2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e8eff7]">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1b3459]">
                  <span className="font-serif italic font-normal mr-1.5">Clinical</span>
                  Lab &amp; Academic Profile
                </h3>
                <p className="text-xs text-[#556d8c] mt-0.5">
                  Core diagnostic technologies &amp; academic degrees
                </p>
              </div>
              <button
                onClick={() => setLabModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#f1f5fa] hover:bg-[#e1eaf5] flex items-center justify-center text-[#1b3459] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-5">
              {LAB_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#f6f9fd] border border-[#e0eaf5] space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-[#4b739e]">
                      <Icon size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[#1b3459] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#556d8c] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#e8eff7] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4b739e]">
                <GraduationCap size={15} />
                <span>Academic Degrees</span>
              </div>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex items-start gap-2.5 text-xs text-[#3b577c]"
                  >
                    <CheckCircle2 size={14} className="text-[#4b739e] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold text-[#1b3459]">{edu.degree}</span>{" "}
                      ({edu.period}) — {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
