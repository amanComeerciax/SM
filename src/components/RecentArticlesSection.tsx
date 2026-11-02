"use client";

import React, { useState } from "react";
import { ArrowUpRight, Copy, Check, Search, X, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FadeIn, TextReveal } from "@/components/animations/MotionWrapper";

export const RecentArticlesSection: React.FC = () => {
  const { publications } = PORTFOLIO_DATA;
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [allModalOpen, setAllModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const topArticles = publications.slice(0, 3);

  const handleCopyCitation = (citation: string, id: string) => {
    navigator.clipboard.writeText(citation);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredAll = publications.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.journal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="publications" className="py-20 sm:py-24 bg-[#fbf9f4] border-b border-[#ebdcc9] relative overflow-hidden">
      
      {/* Ambient background light */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#fde8ca]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Warm Pill and Text Reveal */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#d97706]" />
              <span>PEER-REVIEWED SCHOLARSHIP</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
              <TextReveal text="Recent Scholarly Articles" align="center" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Selected peer-reviewed research from over 33 SCOPUS and Web of Science indexed papers.
            </p>
          </div>
        </FadeIn>

        {/* Editorial Layout: 1 Featured Lead Paper (7 cols) + 2 Slender Secondary Papers (5 cols) - Breaks the 3 identical boxes! */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Featured Lead Article (7 cols) */}
          {topArticles[0] && (
            <div className="lg:col-span-7">
              <FadeIn direction="up" delay={0.15} className="h-full">
                <div className="p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-white via-[#fbf7f1] to-[#eef6f0] border-2 border-[#d4be9b] shadow-md flex flex-col justify-between group h-full">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fef3c7] text-[#92400e] text-[11px] font-extrabold border border-[#fde68a]">
                        <span>HIGH-IMPACT LEAD PAPER</span>
                      </span>
                      <span className="text-xs font-bold text-slate-400 font-mono">
                    {topArticles[0].year}
                  </span>
                </div>

                <div className="text-[11px] font-bold text-[#064e3b] uppercase tracking-wider bg-[#d8ede3] px-2.5 py-0.5 rounded-md inline-block">
                  {topArticles[0].category}
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-[#064e3b] transition-colors leading-tight">
                  {topArticles[0].title}
                </h3>

                <p className="text-xs text-[#b45309] font-bold italic">
                  {topArticles[0].journal}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  {topArticles[0].abstract}
                </p>
              </div>

              {/* Lead Article Footer */}
              <div className="pt-5 border-t border-[#ebdcc9] mt-6 flex items-center justify-between text-xs">
                <button
                  onClick={() => handleCopyCitation(topArticles[0].citationApa || `${topArticles[0].authors} (${topArticles[0].year}). ${topArticles[0].title}. ${topArticles[0].journal}.`, topArticles[0].id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#d5c6b0] hover:border-[#064e3b] font-semibold text-slate-700 transition-colors cursor-pointer text-xs"
                >
                  {copiedId === topArticles[0].id ? (
                    <>
                      <Check size={13} className="text-[#064e3b]" />
                      <span className="text-[#064e3b] font-bold">Citation Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy APA Citation</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://scholar.google.com/scholar?q=${encodeURIComponent(topArticles[0].title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-[#064e3b] hover:underline flex items-center gap-1 text-xs"
                >
                  <span>Read Paper</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            </FadeIn>
          </div>
          )}

          {/* Right Column: 2 Stacked Horizontal Cards (5 cols) */}
          <div className="lg:col-span-5">
            <FadeIn direction="up" delay={0.25} className="h-full flex flex-col justify-between gap-6">
              {topArticles.slice(1, 3).map((pub) => {
                const isCopied = copiedId === pub.id;

                return (
                  <div
                    key={pub.id}
                    className="p-5 sm:p-7 rounded-3xl bg-white border border-[#ebdcc9] hover:border-[#064e3b]/50 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between flex-1 group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-wider">
                        <span className="text-[#064e3b] font-semibold bg-[#d8ede3] px-2 py-0.5 rounded">
                          {pub.category}
                        </span>
                        <span>{pub.year}</span>
                      </div>

                      <h4 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-[#064e3b] transition-colors mb-1.5 leading-snug line-clamp-2">
                        {pub.title}
                      </h4>

                      <p className="text-xs text-slate-500 italic mb-2 line-clamp-1">
                        {pub.journal}
                      </p>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {pub.abstract}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                      <button
                        onClick={() => handleCopyCitation(pub.citationApa || `${pub.authors} (${pub.year}). ${pub.title}. ${pub.journal}.`, pub.id)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-[#064e3b] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check size={12} className="text-[#064e3b]" />
                            <span className="text-[#064e3b] font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy APA</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://scholar.google.com/scholar?q=${encodeURIComponent(pub.title)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-[#064e3b] hover:underline flex items-center gap-1 text-xs"
                      >
                        <span>Read</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </FadeIn>
          </div>

        </div>

        {/* Action Buttons */}
        <FadeIn direction="up" delay={0.35}>
          <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-semibold">
            <button
              onClick={() => setAllModalOpen(true)}
              className="btn-pill-green text-xs py-3 px-8 cursor-pointer"
            >
              <span>Explore All 33 Publications</span>
              <ArrowRight size={15} />
            </button>
            <a
              href={PORTFOLIO_DATA.personal.socialLinks.googleScholar}
              target="_blank"
              rel="noreferrer"
              className="btn-pill-outline text-xs py-2.5 px-6"
            >
              Google Scholar Profile ↗
            </a>
          </div>
        </FadeIn>

      </div>

      {/* Interactive Modal for All 33 Publications (Mobile optimized) */}
      {allModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[85vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                  All Publications ({publications.length} Papers)
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  SCOPUS &amp; Web of Science indexed clinical research papers
                </p>
              </div>
              <button
                onClick={() => setAllModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Search Bar (Input text-base to prevent iOS Safari auto zoom) */}
            <div className="p-3 sm:p-4 border-b border-slate-100 bg-[#fafafa]">
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by paper title, journal, or topic..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-base sm:text-sm focus:outline-none focus:border-[#064e3b]"
                />
              </div>
            </div>

            {/* Scrollable list of publications */}
            <div className="overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
              {filteredAll.map((item) => (
                <div key={item.id} className="p-3.5 sm:p-4 rounded-xl border border-slate-100 bg-[#fafafa] hover:bg-white hover:border-[#064e3b]/30 transition-all">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 mb-1">
                    <span className="text-[#064e3b] bg-[#d8ede3] px-2 py-0.2 rounded font-semibold">{item.category}</span>
                    <span>{item.year}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-1 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 italic mb-2">
                    {item.journal}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs">
                    <span className="text-[10px] font-semibold text-slate-400">
                      {item.indexing.join(", ")}
                    </span>
                    <a
                      href={`https://scholar.google.com/scholar?q=${encodeURIComponent(item.title)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-[#064e3b] hover:underline flex items-center gap-1"
                    >
                      <span>Scholar Link</span>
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
