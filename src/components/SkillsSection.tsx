"use client";

import React from "react";
import { 
  BarChart, 
  FileCheck, 
  Wrench, 
  Database, 
  Cpu, 
  CheckCircle,
  Sparkles
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const SkillsSection: React.FC = () => {
  const { skillsAndTools } = PORTFOLIO_DATA;

  const categories = [
    {
      title: "Biostatistics & Data Modeling",
      icon: <BarChart className="text-cyan-400" size={20} />,
      skills: skillsAndTools.statisticalAnalysis,
      desc: "Advanced statistical modeling, parametric/non-parametric tests, ROC analysis, and systematic meta-analysis."
    },
    {
      title: "Grant Formulation & Review",
      icon: <FileCheck className="text-emerald-400" size={20} />,
      skills: skillsAndTools.grantWriting,
      desc: "Consortium project budgeting, milestone structuring, and compliance with EU & Indian government funding agencies."
    },
    {
      title: "Specialized Laboratory & Research Tools",
      icon: <Cpu className="text-amber-400" size={20} />,
      skills: skillsAndTools.researchTools,
      desc: "Transcranial Magnetic Stimulation (TMS), Quantitative Sensory Testing (TSA-II), NCS, and 3D digital photogrammetry."
    },
    {
      title: "Health Informatics & Enterprise Systems",
      icon: <Database className="text-indigo-400" size={20} />,
      skills: skillsAndTools.systemsAndDatabases,
      desc: "Hospital Management Systems (HMS), electronic patient registries, and academic university enterprise ERP."
    }
  ];

  return (
    <section className="py-20 relative bg-slate-950/60 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-950/80 border border-teal-800/60 text-teal-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Wrench size={13} />
            Technical & Research Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Methodological Tools & Lab Capabilities
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Proficiencies across quantitative biostatistics, neural electrophysiology instrumentation, clinical trial data pipelines, and grant governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="p-3 rounded-2xl bg-slate-800 border border-slate-700/60 w-fit mb-4 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                  {cat.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {cat.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-medium px-2 py-1 rounded-md bg-slate-800/90 text-slate-200 border border-slate-700/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
