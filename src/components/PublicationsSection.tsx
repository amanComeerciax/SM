"use client";

import React, { useState, useMemo } from "react";
import { 
  BookOpen, 
  Search, 
  Filter, 
  Copy, 
  Check, 
  ExternalLink, 
  Award, 
  Calendar,
  Layers,
  Sparkles,
  BarChart3
} from "lucide-react";
import { PORTFOLIO_DATA, Publication } from "@/data/portfolio-data";

export const PublicationsSection: React.FC = () => {
  const { publications } = PORTFOLIO_DATA;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    "All",
    "Telerehabilitation",
    "Biomechanics & Gait",
    "Neuro-Rehabilitation",
    "Clinical Physiotherapy",
    "Assistive Tech"
  ];

  const years = ["All", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2014", "2008"];

  const annualStats = [
    { year: "2025", count: 7 },
    { year: "2024", count: 2 },
    { year: "2023", count: 1 },
    { year: "2022", count: 6 },
    { year: "2021", count: 2 },
    { year: "2020", count: 3 },
    { year: "2019", count: 2 },
    { year: "2018", count: 1 },
    { year: "2017", count: 2 },
    { year: "2016", count: 3 },
    { year: "2015", count: 3 },
    { year: "2014", count: 1 },
    { year: "2008", count: 1 }
  ];

  const handleCopyCitation = (citation: string, id: string) => {
    navigator.clipboard.writeText(citation);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const filteredPublications = useMemo(() => {
    return publications.filter((pub) => {
      const matchesSearch =
        pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.journal.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || pub.category === selectedCategory;

      const matchesYear =
        selectedYear === "All" || pub.year.toString() === selectedYear;

      return matchesSearch && matchesCategory && matchesYear;
    });
  }, [publications, searchQuery, selectedCategory, selectedYear]);

  return (
    <section id="publications" className="py-24 relative bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
              <BookOpen size={13} />
              Scholarly Footprint
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              33+ SCOPUS & Web of Science Indexed Publications
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Peer-reviewed evidence published in premier medical and biomedical journals including the <em>Journal of Telemedicine and Telecare (SAGE)</em>, <em>European Journal of Physiotherapy</em>, and <em>Disability and Rehabilitation</em>.
            </p>
          </div>

          {/* Quick External Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://scholar.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700/80 transition-all"
            >
              <span>Google Scholar</span>
              <ExternalLink size={13} className="text-cyan-400" />
            </a>
            <a
              href="https://www.researchgate.net"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700/80 transition-all"
            >
              <span>ResearchGate</span>
              <ExternalLink size={13} className="text-teal-400" />
            </a>
          </div>
        </div>

        {/* Annual Publication Distribution Strip */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 mb-10 overflow-x-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            <BarChart3 size={15} className="text-cyan-400" />
            <span>Chronological Scopus Publication Distribution (33 Papers):</span>
          </div>
          <div className="flex items-center gap-2 min-w-max">
            {annualStats.map((item) => (
              <button
                key={item.year}
                onClick={() => setSelectedYear(selectedYear === item.year ? "All" : item.year)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  selectedYear === item.year
                    ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                    : "bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/60"
                }`}
              >
                <span>{item.year}:</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  selectedYear === item.year ? "bg-slate-950 text-cyan-300" : "bg-cyan-950 text-cyan-400"
                }`}>
                  {item.count}
                </span>
              </button>
            ))}
            {selectedYear !== "All" && (
              <button
                onClick={() => setSelectedYear("All")}
                className="text-xs text-cyan-400 hover:underline ml-2"
              >
                Reset Year
              </button>
            )}
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
          
          {/* Search Input */}
          <div className="lg:col-span-5 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, keyword, journal..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-cyan-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Buttons */}
          <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-md shadow-cyan-500/20"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        {/* Results Count */}
        <div className="text-xs text-slate-400 mb-6 flex items-center justify-between">
          <span>
            Showing <strong className="text-cyan-400">{filteredPublications.length}</strong> indexed publications
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
            {selectedYear !== "All" && ` (${selectedYear})`}
          </span>
          {(searchQuery || selectedCategory !== "All" || selectedYear !== "All") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedYear("All");
              }}
              className="text-xs text-cyan-400 hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Publications Cards Grid */}
        <div className="space-y-4">
          {filteredPublications.map((pub) => {
            const isCopied = copiedId === pub.id;

            return (
              <div
                key={pub.id}
                className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Indexing Badges */}
                    {pub.indexing.map((idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60"
                      >
                        {idx}
                      </span>
                    ))}
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
                      {pub.category}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-amber-400 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-800/60 self-start">
                    {pub.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 leading-snug">
                  {pub.title}
                </h3>

                {/* Authors with highlighted Dr. Suresh Mani */}
                <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                  {pub.authors.split("Mani S").map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="text-cyan-300 font-bold bg-cyan-950/60 px-1 py-0.2 rounded">
                          Mani S
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>

                {/* Journal & DOI */}
                <div className="text-xs text-teal-400 font-medium italic mb-3">
                  {pub.journal}
                  {pub.doi && (
                    <span className="text-slate-500 not-italic ml-2 font-mono text-[11px]">
                      DOI: {pub.doi}
                    </span>
                  )}
                </div>

                {/* Abstract Preview */}
                {pub.abstract && (
                  <p className="text-xs text-slate-400 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 mb-4">
                    {pub.abstract}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/70 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyCitation(pub.citationApa || `${pub.authors} (${pub.year}). ${pub.title}. ${pub.journal}.`, pub.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-all font-medium text-[11px]"
                      title="Copy APA formatted citation"
                    >
                      {isCopied ? (
                        <>
                          <Check size={13} className="text-teal-400" />
                          <span className="text-teal-400 font-bold">Citation Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} className="text-slate-400" />
                          <span>Copy APA Citation</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`https://scholar.google.com/scholar?q=${encodeURIComponent(pub.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium text-[11px]"
                  >
                    <span>View on Google Scholar</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

              </div>
            );
          })}

          {filteredPublications.length === 0 && (
            <div className="p-12 text-center rounded-2xl bg-slate-900/60 border border-slate-800">
              <BookOpen size={36} className="mx-auto text-slate-600 mb-3" />
              <h4 className="text-base font-bold text-slate-300 mb-1">
                No matching publications found
              </h4>
              <p className="text-xs text-slate-500 mb-4">
                Try searching for a different keyword, author, or resetting your filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSelectedYear("All");
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
