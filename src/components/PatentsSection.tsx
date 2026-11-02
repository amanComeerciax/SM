"use client";

import React, { useState } from "react";
import { 
  Lightbulb, 
  ShieldCheck, 
  FileCheck2, 
  Copy, 
  Check, 
  ExternalLink, 
  Calendar, 
  Users, 
  Layers, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  Code
} from "lucide-react";
import { PORTFOLIO_DATA, Patent } from "@/data/portfolio-data";

export const PatentsSection: React.FC = () => {
  const { patents, copyrights } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<"all" | "granted" | "published" | "copyrights">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedPatentId, setExpandedPatentId] = useState<string | null>(null);

  const handleCopyAppNo = (appNo: string, id: string) => {
    navigator.clipboard.writeText(appNo);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const toggleExpand = (id: string) => {
    setExpandedPatentId(expandedPatentId === id ? null : id);
  };

  const filteredPatents = patents.filter((pat) => {
    if (filter === "granted") return pat.status === "Granted";
    if (filter === "published") return pat.status === "Published";
    return true;
  });

  const showPatents = filter !== "copyrights";
  const showCopyrights = filter === "all" || filter === "copyrights";

  return (
    <section id="patents" className="py-24 relative overflow-hidden">
      {/* Decorative Aurora */}
      <div className="aurora-bg-secondary -top-20 left-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-950/80 border border-amber-800/60 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={13} />
            Intellectual Property Rights
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Patents & Healthcare Technology Innovations
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Protecting novel biomedical devices, assistive robotics, and digital health algorithms developed through translational engineering and clinical rehabilitation research.
          </p>
        </div>

        {/* Filter Tabs & Stats Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800">
          
          {/* Tab Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === "all"
                  ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                  : "bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"
              }`}
            >
              All IP Portfolio (8)
            </button>
            <button
              onClick={() => setFilter("granted")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === "granted"
                  ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                  : "bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"
              }`}
            >
              Granted Patent (1)
            </button>
            <button
              onClick={() => setFilter("published")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === "published"
                  ? "bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20"
                  : "bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"
              }`}
            >
              Published Patents (4)
            </button>
            <button
              onClick={() => setFilter("copyrights")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === "copyrights"
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
                  : "bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"
              }`}
            >
              Software Copyrights (3)
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              1 Patent Granted
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              4 Published
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              3 Copyrights
            </span>
          </div>

        </div>

        {/* Patents Grid */}
        {showPatents && (
          <div className="space-y-6 mb-16">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Lightbulb size={16} className="text-amber-400" />
              <span>Patented Inventions & Biomedical Technologies</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPatents.map((patent) => {
                const isGranted = patent.status === "Granted";
                const isExpanded = expandedPatentId === patent.id;
                const isCopied = copiedId === patent.id;

                return (
                  <div
                    key={patent.id}
                    className={`glass-panel p-6 sm:p-7 rounded-3xl flex flex-col justify-between border transition-all duration-300 group ${
                      isGranted
                        ? "border-amber-500/40 bg-gradient-to-br from-amber-950/20 via-slate-900/90 to-slate-900/90 shadow-xl shadow-amber-950/20"
                        : "border-slate-800 hover:border-cyan-500/40"
                    }`}
                  >
                    <div>
                      {/* Top Badges & Status */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                          {patent.category}
                        </span>

                        {isGranted ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-bold shadow-sm">
                            <ShieldCheck size={14} className="text-amber-400" />
                            <span>PATENT GRANTED</span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-semibold">
                            <FileCheck2 size={13} />
                            <span>PUBLISHED</span>
                          </div>
                        )}
                      </div>

                      {/* Title */}
                      <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-3 leading-snug">
                        {patent.title}
                      </h4>

                      {/* Key Feature Highlight */}
                      <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 mb-4 text-xs text-slate-200">
                        <strong className="text-cyan-400 font-semibold block mb-0.5">
                          Innovation Highlight:
                        </strong>
                        {patent.keyFeature}
                      </div>

                      {/* Expandable Clinical Abstract */}
                      {isExpanded ? (
                        <div className="text-xs text-slate-300 leading-relaxed mb-4 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 animate-in fade-in duration-200">
                          <strong className="text-slate-400 block mb-1 uppercase tracking-wider text-[10px]">
                            Full Clinical Abstract:
                          </strong>
                          {patent.abstract}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
                          {patent.abstract}
                        </p>
                      )}

                      <button
                        onClick={() => toggleExpand(patent.id)}
                        className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 mb-5 focus:outline-none"
                      >
                        <span>{isExpanded ? "Show Less" : "Read Full Abstract"}</span>
                        {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      </button>
                    </div>

                    {/* Bottom Metadata & Copy Application No */}
                    <div className="pt-4 border-t border-slate-800/80 space-y-3">
                      <div className="flex flex-wrap items-center justify-between text-xs gap-2">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Calendar size={13} className="text-slate-500" />
                          <span>Filing: <strong className="text-slate-200">{patent.filingDate}</strong></span>
                        </div>

                        {/* Copy Application No Button */}
                        <button
                          onClick={() => handleCopyAppNo(patent.applicationNo, patent.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/70 transition-all text-[11px] font-mono"
                          title="Copy Application Number"
                        >
                          {isCopied ? (
                            <>
                              <Check size={12} className="text-teal-400" />
                              <span className="text-teal-400 font-sans">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} className="text-slate-400" />
                              <span>App: {patent.applicationNo}</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Inventors */}
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <Users size={12} className="text-slate-500 flex-shrink-0" />
                        <span className="truncate">
                          Inventors:{" "}
                          <strong className="text-slate-200">
                            {patent.inventors.join(", ")}
                          </strong>
                        </span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Software Copyrights Section */}
        {showCopyrights && (
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 mb-6">
              <Code size={16} className="text-indigo-400" />
              <span>Registered Software Copyrights in Digital Health</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {copyrights.map((cr) => (
                <div
                  key={cr.id}
                  className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-indigo-950/80 text-indigo-300 border border-indigo-800/60">
                        {cr.type}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {cr.year}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                      {cr.title}
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {cr.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-500 text-[11px]">Registration No:</span>
                    <span className="font-mono text-xs font-semibold text-cyan-400 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
                      {cr.regNo}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
