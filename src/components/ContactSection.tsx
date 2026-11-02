"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FadeIn, TextReveal, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrapper";

export const ContactSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#f5efe4] border-t border-[#ebdcc9] relative overflow-hidden">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#fde8ca]/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#d8ede3]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn direction="up" delay={0.1}>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] uppercase tracking-widest mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#d97706]" />
                  <span>DIRECT INQUIRIES &amp; COLLABORATION</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                  <TextReveal text="Let's connect" align="left" />
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mt-3">
                Open to collaborative clinical research, international keynote invitations, and doctoral student mentorship.
              </p>
            </FadeIn>

            {/* Clean contact list with warm & mint containers */}
            <StaggerContainer staggerDelay={0.08} className="space-y-3.5 pt-1">
              <StaggerItem>
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/80 border border-[#ebdcc9]">
                  <div className="w-10 h-10 rounded-xl bg-[#d8ede3] flex items-center justify-center text-[#064e3b] flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email</div>
                    <a href={`mailto:${personal.primaryEmail}`} className="text-xs sm:text-sm font-bold text-slate-900 hover:text-[#064e3b] transition-colors truncate block">
                      {personal.primaryEmail}
                    </a>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/80 border border-[#ebdcc9]">
                  <div className="w-10 h-10 rounded-xl bg-[#d8ede3] flex items-center justify-center text-[#064e3b] flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Phone</div>
                    <a href={`tel:${personal.phone}`} className="text-xs sm:text-sm font-bold text-slate-900 hover:text-[#064e3b] transition-colors">
                      {personal.phone}
                    </a>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/80 border border-[#ebdcc9]">
                  <div className="w-10 h-10 rounded-xl bg-[#d8ede3] flex items-center justify-center text-[#064e3b] flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Office</div>
                    <p className="text-xs text-slate-700 font-medium">
                      School of Allied Medical Sciences, LPU, Punjab, India
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Connect badges */}
            <FadeIn direction="up" delay={0.25}>
              <div className="pt-2 text-xs font-semibold text-slate-500">
                <div className="text-slate-500 mb-2 font-bold uppercase tracking-wider text-[10px]">Academic Profiles:</div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={personal.socialLinks.researchGate}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#ebdcc9] hover:border-[#064e3b] text-slate-700 text-xs transition-colors shadow-2xs"
                  >
                    ResearchGate
                  </a>
                  <a
                    href={personal.socialLinks.googleScholar}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#ebdcc9] hover:border-[#064e3b] text-slate-700 text-xs transition-colors shadow-2xs"
                  >
                    Google Scholar
                  </a>
                  <a
                    href={personal.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#ebdcc9] hover:border-[#064e3b] text-slate-700 text-xs transition-colors shadow-2xs"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Clean Form with Warm Card Container and FadeIn */}
          <div className="lg:col-span-7">
            <FadeIn direction="up" delay={0.2}>
              <div className="p-6 sm:p-9 rounded-3xl bg-white border-2 border-[#ebdcc9] shadow-md">
            {submitted ? (
              <div className="p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#d8ede3] text-[#064e3b] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Message Prepared!</h3>
                <p className="text-xs text-slate-600">
                  Thank you, {form.name}. We will get back to you shortly.
                </p>
                <div className="pt-2">
                  <a
                    href={`mailto:${personal.primaryEmail}?subject=${encodeURIComponent(form.subject || "Collaboration")}&body=${encodeURIComponent(form.message)}`}
                    className="btn-pill-green text-xs py-2.5 px-6 inline-flex"
                  >
                    <span>Open Mail Client</span>
                    <Mail size={14} />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Dr. John"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#faf6ee]/70 border border-[#ebdcc9] text-slate-900 text-base sm:text-sm focus:outline-none focus:border-[#064e3b] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="colleague@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#faf6ee]/70 border border-[#ebdcc9] text-slate-900 text-base sm:text-sm focus:outline-none focus:border-[#064e3b] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#faf6ee]/70 border border-[#ebdcc9] text-slate-900 text-base sm:text-sm focus:outline-none focus:border-[#064e3b] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Research / Consultation / Lecture"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#faf6ee]/70 border border-[#ebdcc9] text-slate-900 text-base sm:text-sm focus:outline-none focus:border-[#064e3b] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write a brief message..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#faf6ee]/70 border border-[#ebdcc9] text-slate-900 text-base sm:text-sm focus:outline-none focus:border-[#064e3b] transition-colors resize-none"
                  />
                </div>

                <div>
                  <button type="submit" className="btn-pill-green text-xs sm:text-sm py-3 px-8 w-full sm:w-auto justify-center cursor-pointer">
                    <span>Send Message</span>
                    <Send size={14} />
                  </button>
                </div>
              </form>
            )}
              </div>
            </FadeIn>
          </div>

        </div>

      </div>
    </section>
  );
};
