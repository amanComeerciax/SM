"use client";

import React, { useState } from "react";
import { 
  Briefcase, 
  GraduationCap, 
  Globe2, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Award,
  ChevronRight,
  BookOpen
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const ExperienceEducationSection: React.FC = () => {
  const { experiences, education, internationalTrainings } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<"experience" | "education" | "trainings">("experience");

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Briefcase size={13} />
            Career & Academic Trajectory
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            27 Years of Clinical, Research & Academic Excellence
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            A continuous journey of leadership—advancing from grassroots rehabilitative care to international doctoral research and university deanship.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center gap-2 mb-12 pb-4 border-b border-slate-800">
          <button
            onClick={() => setActiveTab("experience")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === "experience"
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            <Briefcase size={16} />
            <span>Professional Experience (1999 – Present)</span>
          </button>

          <button
            onClick={() => setActiveTab("education")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === "education"
                ? "bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            <GraduationCap size={16} />
            <span>Academic Qualifications (PhD, MPT, BPT)</span>
          </button>

          <button
            onClick={() => setActiveTab("trainings")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === "trainings"
                ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            <Globe2 size={16} />
            <span>International Workshops & Delegations</span>
          </button>
        </div>

        {/* TAB 1: Professional Experience Timeline */}
        {activeTab === "experience" && (
          <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
            {experiences.map((exp, index) => {
              const isCurrent = exp.period.includes("Present");

              return (
                <div key={exp.role + exp.period} className="relative group">
                  {/* Timeline Node Dot */}
                  <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    isCurrent
                      ? "bg-cyan-500 border-cyan-300 shadow-lg shadow-cyan-500/50 scale-125"
                      : "bg-slate-900 border-slate-600 group-hover:border-cyan-400 transition-colors"
                  }`} />

                  {/* Card Content */}
                  <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800/90 group-hover:border-cyan-500/40 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                          {exp.type}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                            Current Position
                          </span>
                        )}
                      </div>

                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                        <Calendar size={13} className="text-slate-500" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>

                    <h4 className="text-sm font-semibold text-slate-400 mb-3">
                      {exp.organization}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Highlights bullet points */}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                        {exp.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                            <CheckCircle2 size={13} className="text-teal-400 flex-shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: Academic Qualifications */}
        {activeTab === "education" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <div
                key={edu.degree}
                className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800 hover:border-teal-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                      Degree
                    </span>
                    <span className="text-xs font-bold text-slate-400 bg-slate-800/80 px-2.5 py-0.5 rounded-full">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors mb-1">
                    {edu.degree}
                  </h3>

                  <h4 className="text-xs font-semibold text-slate-400 mb-3">
                    {edu.institution}
                  </h4>

                  <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block mb-0.5">
                      Specialization / Focus:
                    </span>
                    <p className="text-xs text-slate-200 font-medium">
                      {edu.field}
                    </p>
                  </div>

                  {edu.details && (
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-between">
                  <span>Status: Completed</span>
                  <span className="text-teal-400 font-semibold">Degree Awarded</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: International Workshops & Delegations */}
        {activeTab === "trainings" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internationalTrainings.map((training, index) => (
              <div
                key={training.title}
                className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60 uppercase">
                      International Delegation
                    </span>
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                      <Calendar size={12} className="text-slate-500" />
                      {training.date}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors mb-2 leading-snug">
                    {training.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-medium mb-3">
                    <MapPin size={13} className="text-cyan-400 flex-shrink-0" />
                    <span>{training.location}</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Organizer: <strong className="text-slate-300">{training.organizer}</strong>
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300">
                  <strong className="text-amber-400 font-semibold block mb-0.5">
                    Clinical Skill Acquired:
                  </strong>
                  {training.focus}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
