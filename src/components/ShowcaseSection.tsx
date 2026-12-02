"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Search,
  X,
  Award,
  Users,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TextReveal } from "@/components/animations/TextReveal";
import { GsapButton } from "@/components/ui/GsapButton";
import { ensureGsapRegistered } from "@/lib/gsap";

type TabKey = "patents" | "publications" | "grants";

export const ShowcaseSection: React.FC = () => {
  const { patents, publications, grants, supervision } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<TabKey>("patents");
  const [patentStart, setPatentStart] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pubModalOpen, setPubModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  useEffect(() => {
    if (!panelRef.current) return;
    const { gsap } = ensureGsapRegistered();
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
    );
  }, [activeTab, patentStart]);

  const visiblePatents = [
    patents[patentStart % patents.length],
    patents[(patentStart + 1) % patents.length],
    patents[(patentStart + 2) % patents.length],
  ];

  const filteredPubs = publications.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.journal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section
      id="work"
      className="py-20 sm:py-24 bg-[#f5f8fc] border-y border-[#e3ebf5] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#4b739e]">
              Selected Innovations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1b3459] leading-[1.12]">
              <TextReveal
                italicPrefix="Patents &"
                text="Scholarly Works"
                italicClassName="font-normal text-[#254675]"
              />
            </h2>
          </div>

          {/* Clean Pill Tab Switcher */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#dce6f2] shadow-2xs">
            {[
              { id: "patents", label: "Patents (5)" },
              { id: "publications", label: "Publications (33+)" },
              { id: "grants", label: "Grants & Scholars" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as TabKey)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#4b739e] text-white shadow-sm"
                      : "text-[#4a6280] hover:text-[#1b3459] hover:bg-[#f2f6fb]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Panel */}
        <div ref={panelRef}>
          {activeTab === "patents" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {visiblePatents.map((pat) => {
                  const isGranted = pat.status === "Granted";
                  return (
                    <div
                      key={pat.id}
                      className={`rounded-3xl p-6 flex flex-col justify-between transition-all ${
                        isGranted
                          ? "bg-steel-card text-white shadow-[0_18px_40px_rgba(27,52,89,0.16)]"
                          : "bg-white text-[#1b3459] border border-[#dce6f2] hover:border-[#4b739e]/50 shadow-xs"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              isGranted
                                ? "bg-white text-[#1b3459]"
                                : "bg-[#edf3fa] text-[#355a85]"
                            }`}
                          >
                            <ShieldCheck size={12} />
                            <span>{pat.status}</span>
                          </span>
                          <span
                            className={`text-[11px] font-medium ${
                              isGranted ? "text-white/75" : "text-[#637a96]"
                            }`}
                          >
                            {pat.filingDate}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold leading-snug">
                          {pat.title}
                        </h3>

                        <p
                          className={`text-xs leading-relaxed line-clamp-3 ${
                            isGranted ? "text-white/85" : "text-[#516884]"
                          }`}
                        >
                          {pat.keyFeature}
                        </p>
                      </div>

                      <div
                        className={`pt-4 mt-5 border-t flex items-center justify-between text-xs ${
                          isGranted ? "border-white/15" : "border-[#e8eff7]"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-medium truncate max-w-[140px] ${
                            isGranted ? "text-white/75" : "text-[#637a96]"
                          }`}
                        >
                          {pat.category.split("&")[0]}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleCopy(pat.applicationNo, pat.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                            isGranted
                              ? "bg-white/15 hover:bg-white/25 text-white"
                              : "bg-[#f4f7fb] hover:bg-[#e5eef8] text-[#1b3459]"
                          }`}
                        >
                          {copiedId === pat.id ? (
                            <>
                              <Check size={12} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              <span>{pat.applicationNo}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slider Nav */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-[#556d8c]">
                  Showing {patentStart + 1}–{Math.min(patentStart + 3, patents.length)} of{" "}
                  {patents.length} IPR filings
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous patents"
                    onClick={() =>
                      setPatentStart((p) => (p === 0 ? patents.length - 1 : p - 1))
                    }
                    className="w-9 h-9 rounded-full border border-[#c8d8ea] bg-white text-[#1b3459] hover:border-[#4b739e] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next patents"
                    onClick={() => setPatentStart((p) => (p + 1) % patents.length)}
                    className="w-9 h-9 rounded-full border border-[#c8d8ea] bg-white text-[#1b3459] hover:border-[#4b739e] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "publications" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {publications.slice(0, 3).map((pub) => (
                  <div
                    key={pub.id}
                    className="rounded-3xl bg-white border border-[#dce6f2] p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#4b739e]/45 transition-all"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#edf3fa] text-[#355a85]">
                          {pub.category}
                        </span>
                        <span className="text-[#637a96] font-mono">{pub.year}</span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-[#1b3459] leading-snug line-clamp-3">
                        {pub.title}
                      </h3>

                      <p className="text-xs text-[#4b739e] italic line-clamp-1">
                        {pub.journal}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#e8eff7] flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            pub.citationApa ||
                              `${pub.authors} (${pub.year}). ${pub.title}.`,
                            pub.id
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#556d8c] hover:text-[#1b3459] cursor-pointer"
                      >
                        {copiedId === pub.id ? (
                          <>
                            <Check size={12} className="text-[#4b739e]" />
                            <span className="text-[#4b739e]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy APA</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://scholar.google.com/scholar?q=${encodeURIComponent(
                          pub.title
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#1b3459] hover:text-[#4b739e]"
                      >
                        <span>Read</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center pt-2">
                <GsapButton variant="primary" onClick={() => setPubModalOpen(true)}>
                  <span>Browse All Publications ({publications.length}+)</span>
                  <ArrowUpRight size={15} />
                </GsapButton>
              </div>
            </div>
          )}

          {activeTab === "grants" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Grants Cards (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                {grants.map((grant) => (
                  <div
                    key={grant.title}
                    className="rounded-3xl bg-steel-card text-white p-6 shadow-md space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 font-semibold">
                        <Award size={12} />
                        <span>{grant.year}</span>
                      </span>
                      <span className="text-lg font-bold">{grant.amount}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold leading-snug">
                      {grant.title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {grant.role} • {grant.agency}
                    </p>
                  </div>
                ))}
              </div>

              {/* Compact Scholar Mentorship Grid (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-[#dce6f2] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1b3459]">
                    <Users size={16} className="text-[#4b739e]" />
                    <span>Doctoral &amp; PG Research Supervision (12+ Scholars)</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#4b739e] bg-[#edf3fa] px-2.5 py-1 rounded-full">
                    Active Mentorship
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {supervision.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-[#f7fafe] border border-[#e3ecf6] space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-[#4b739e]">{item.domain}</span>
                        <span className="text-[#637a96]">{item.status}</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#1b3459] line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Searchable Modal for All Publications */}
      {pubModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10233e]/60 backdrop-blur-sm"
          onClick={() => setPubModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[85vh] shadow-2xl border border-[#dce6f2] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-[#e8eff7] flex items-center justify-between">
              <div>
                <h3 className="font-bold text-[#1b3459] text-lg">
                  Indexed Publications ({publications.length} Papers)
                </h3>
                <p className="text-xs text-[#556d8c]">
                  SCOPUS, Web of Science &amp; PubMed indexed clinical studies
                </p>
              </div>
              <button
                onClick={() => setPubModalOpen(false)}
                aria-label="Close publications modal"
                className="w-8 h-8 rounded-full bg-[#f1f5fa] hover:bg-[#e1eaf5] flex items-center justify-center text-[#1b3459] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 border-b border-[#e8eff7] bg-[#f7fafe]">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#637a96]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, journal, or topic..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#dce6f2] text-sm text-[#1b3459] focus:outline-none focus:border-[#4b739e]"
                />
              </div>
            </div>

            <div className="overflow-y-auto p-5 space-y-3">
              {filteredPubs.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-[#e3ecf6] bg-[#f9fbfe] hover:bg-white hover:border-[#4b739e]/40 transition-all"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                    <span className="text-[#355a85] bg-[#edf3fa] px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-[#637a96] font-mono">{item.year}</span>
                  </div>
                  <h4 className="font-bold text-[#1b3459] text-xs sm:text-sm leading-snug mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#556d8c] italic mb-2">{item.journal}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#e8eff7] text-xs">
                    <span className="text-[10px] font-medium text-[#637a96]">
                      {item.indexing.join(" • ")}
                    </span>
                    <a
                      href={`https://scholar.google.com/scholar?q=${encodeURIComponent(
                        item.title
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-[#4b739e] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Scholar</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
