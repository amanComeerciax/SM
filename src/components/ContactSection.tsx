"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TextReveal } from "@/components/animations/TextReveal";
import { GsapButton } from "@/components/ui/GsapButton";

export const ContactSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#f5f8fc] border-t border-[#e3ebf5] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#4b739e]">
                Academic &amp; Clinical Inquiries
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1b3459] leading-[1.12]">
                <TextReveal
                  italicPrefix="Let's"
                  text="Work Together"
                  italicClassName="font-normal text-[#254675]"
                />
              </h2>
              <p className="text-xs sm:text-sm text-[#4e6582] leading-relaxed max-w-sm">
                Available for research collaborations, keynote lectures, and
                doctoral mentorship.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${personal.primaryEmail}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#dce6f2] hover:border-[#4b739e] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#edf3fa] text-[#355a85] flex items-center justify-center shrink-0">
                  <Mail size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#637a96]">
                    Email
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#1b3459] truncate">
                    {personal.primaryEmail}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${personal.phone}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#dce6f2] hover:border-[#4b739e] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#edf3fa] text-[#355a85] flex items-center justify-center shrink-0">
                  <Phone size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#637a96]">
                    Phone
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#1b3459]">
                    {personal.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#dce6f2]">
                <div className="w-10 h-10 rounded-xl bg-[#edf3fa] text-[#355a85] flex items-center justify-center shrink-0">
                  <MapPin size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#637a96]">
                    Office
                  </div>
                  <div className="text-xs font-medium text-[#3b577c]">
                    School of Allied Medical Sciences, LPU, Punjab
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Minimal Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white border border-[#dce6f2] p-6 sm:p-9 shadow-[0_14px_40px_rgba(27,52,89,0.06)]">
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#edf3fa] text-[#355a85] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#1b3459]">
                    Message Ready
                  </h3>
                  <p className="text-xs text-[#556d8c]">
                    Thank you, {form.name}. Click below to send via your mail
                    client.
                  </p>
                  <div className="pt-2">
                    <GsapButton
                      variant="primary"
                      href={`mailto:${personal.primaryEmail}?subject=${encodeURIComponent(
                        form.subject || "Academic Collaboration"
                      )}&body=${encodeURIComponent(form.message)}`}
                    >
                      <span>Open Mail Client</span>
                      <Mail size={14} />
                    </GsapButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4a6280] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Dr. John Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f7fafe] border border-[#dce6f2] text-sm text-[#1b3459] focus:outline-none focus:border-[#4b739e]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4a6280] mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="colleague@university.edu"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f7fafe] border border-[#dce6f2] text-sm text-[#1b3459] focus:outline-none focus:border-[#4b739e]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4a6280] mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      placeholder="Research Grant / Keynote / PhD Mentorship"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f7fafe] border border-[#dce6f2] text-sm text-[#1b3459] focus:outline-none focus:border-[#4b739e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4a6280] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Share a brief note..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f7fafe] border border-[#dce6f2] text-sm text-[#1b3459] focus:outline-none focus:border-[#4b739e] resize-none"
                    />
                  </div>

                  <div className="pt-1">
                    <GsapButton type="submit" variant="primary">
                      <span>Send Message</span>
                      <Send size={14} />
                    </GsapButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
