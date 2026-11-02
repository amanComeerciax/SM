"use client";

import React, { useState } from "react";
import { 
  Zap, 
  Thermometer, 
  Footprints, 
  Activity, 
  Camera, 
  BarChart3,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { FadeIn, TextReveal, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrapper";
import { motion, AnimatePresence } from "framer-motion";

export const LabCapabilitiesSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const tools = [
    {
      title: "Transcranial Magnetic Stimulation (TMS)",
      category: "Neurostimulation & Cortical Mapping",
      desc: "Cortical neuroplasticity mapping and high-precision non-invasive neuromodulation targeting the primary motor cortex (M1) for refractory leprosy neuropathic pain and post-stroke motor learning.",
      features: [
        "Single & repetitive pulse (rTMS) protocols",
        "Somatosensory evoked potential tracking",
        "Clinical trials in chronic neuritis"
      ],
      icon: Zap
    },
    {
      title: "Thermal Sensory Analyzer (TSA-II)",
      category: "Quantitative Sensory Testing",
      desc: "Computer-assisted thermal threshold analysis determining warm and cold sensation detection limits to identify early small fiber neuropathies before gross motor impairment emerges.",
      features: [
        "A-delta & C-fiber impairment detection",
        "Objective warm/cold sensory thresholds",
        "Trained in Nepal & Bangladesh international workshops"
      ],
      icon: Thermometer
    },
    {
      title: "Sensor-Instrumented Insoles",
      category: "Wearable Biomechanics",
      desc: "Dynamic real-time ground reaction force analysis and closed-loop biofeedback insoles measuring vertical foot pressure distribution and limb load symmetry.",
      features: [
        "Limb load asymmetry elimination in knee arthroplasty",
        "Closed-loop auditory/tactile feedback",
        "Published in Sensors & Actuators in Biomedical Eng."
      ],
      icon: Footprints
    },
    {
      title: "Electromyography & NCS (EMG/NCV)",
      category: "Electrophysiology",
      desc: "Evoked muscle potential (CMAP) and sensory nerve action potential (SNAP) latency measurement across peripheral nerve trunks for neuropathy grading.",
      features: [
        "Nerve conduction velocity quantifications",
        "Pre & post-surgical neurolysis assessment",
        "Standardized leprosy neuropathy protocols"
      ],
      icon: Activity
    },
    {
      title: "Digital Photogrammetry Systems",
      category: "Posture & Spine Kinematics",
      desc: "Objective 2D and 3D postural alignment and craniovertebral angle quantification benchmarking digital screen coordinates against clinical radiography.",
      features: [
        "Forward head posture measurement in collegiate cohorts",
        "Sub-millimeter landmark tracking algorithms",
        "Registered software module copyright (2019)"
      ],
      icon: Camera
    },
    {
      title: "Advanced Biostatistics & Modeling",
      category: "Data Science & Clinical Trials",
      desc: "Multi-center clinical trial statistical modeling using SPSS, Epi Info, and StatCal for parametric multivariate comparisons and systematic meta-analysis.",
      features: [
        "Receiver operating characteristic (ROC) curves",
        "Inter-rater intraclass correlation (ICC) modeling",
        "Large-scale epidemiological public health datasets"
      ],
      icon: BarChart3
    }
  ];

  const activeTool = tools[activeIdx];
  const ActiveIcon = activeTool.icon;

  return (
    <section className="py-20 sm:py-24 bg-[#fbf9f4] border-y border-[#ebdcc9] relative overflow-hidden">
      
      {/* Decorative ambient warm light */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#fde8ca]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Warm Pill and Text Reveal */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
              <Sparkles size={13} className="text-[#d97706]" />
              <span>LABORATORY &amp; ADVANCED INSTRUMENTATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
              <TextReveal text="Clinical Lab Capabilities" align="center" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Specialized electrophysiology, neural stimulation, and wearable biomechanics equipment.
            </p>
          </div>
        </FadeIn>

        {/* Interactive Showcase Split (Mobile responsive tabs + rich detail view) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Interactive Selector (Scrollable pill row on mobile, stacked on desktop) */}
          <div className="lg:col-span-5">
            <StaggerContainer staggerDelay={0.08} className="flex lg:flex-col overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 gap-2.5 no-scrollbar">
              {tools.map((item, idx) => {
                const isSelected = activeIdx === idx;
                const ToolIcon = item.icon;

                return (
                  <StaggerItem key={item.title}>
                    <button
                      onClick={() => setActiveIdx(idx)}
                      className={`w-auto min-w-[240px] lg:min-w-0 lg:w-full p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-200 flex items-center justify-between border cursor-pointer flex-shrink-0 ${
                        isSelected
                          ? "bg-[#064e3b] text-white border-[#064e3b] shadow-md -translate-y-0.5"
                          : "bg-white hover:bg-[#faf5ec] text-slate-800 border-[#ebdcc9]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 pr-2">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isSelected ? "bg-white/20 text-white" : "bg-[#d8ede3] text-[#064e3b]"
                        }`}>
                          <ToolIcon size={20} className={isSelected ? "text-white" : "text-[#064e3b]"} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold truncate">
                            {item.title}
                          </div>
                          <div className={`text-[10px] uppercase font-semibold tracking-wider ${
                            isSelected ? "text-emerald-200" : "text-slate-400"
                          }`}>
                            {item.category}
                          </div>
                        </div>
                      </div>

                      <ChevronRight size={16} className={`flex-shrink-0 transition-transform hidden sm:block ${
                        isSelected ? "text-white translate-x-1" : "text-slate-400"
                      }`} />
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

          {/* Right Column: Detailed Showcase Card with Warm Background and smooth AnimatePresence */}
          <div className="lg:col-span-7">
            <FadeIn direction="left" delay={0.2}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fbf7f1] to-[#eef6f0] border-2 border-[#d4be9b] shadow-md"
                >
                  <div className="space-y-5">
                    
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#064e3b] text-white flex items-center justify-center shadow-md">
                        <ActiveIcon size={26} className="text-white" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#d8ede3] text-[#064e3b]">
                        {activeTool.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight mb-2">
                        {activeTool.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {activeTool.desc}
                      </p>
                    </div>

                    {/* Verified Features checklist */}
                    <div className="pt-4 border-t border-[#ebdcc9] space-y-2.5">
                      <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        Key Methodological Applications:
                      </div>
                      {activeTool.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <CheckCircle2 size={15} className="text-[#064e3b] mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>
            </FadeIn>
          </div>

        </div>

      </div>
    </section>
  );
};
