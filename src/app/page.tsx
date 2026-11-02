"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { SpecialtiesSection } from "@/components/SpecialtiesSection";
import { OverviewSection } from "@/components/OverviewSection";
import { SupervisionSection } from "@/components/SupervisionSection";
import { WorkShowcaseSection } from "@/components/WorkShowcaseSection";
import { LabCapabilitiesSection } from "@/components/LabCapabilitiesSection";
import { TestimonialSection } from "@/components/TestimonialSection";
import { InternationalWorkshopsSection } from "@/components/InternationalWorkshopsSection";
import { RecentArticlesSection } from "@/components/RecentArticlesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbf9f4] text-slate-900 overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Top Navbar */}
      <Navbar />

      {/* Hero Section (Matches Reference Image) */}
      <Hero />

      {/* Section 2: About Me (Circular photo + 27+ Years badge + 3 Stats) */}
      <AboutSection />

      {/* Section 3: My Specialties (6 White Cards + 1 Big Black Card) */}
      <SpecialtiesSection />

      {/* Section 4: All Over My Details Find Here (Summary + Accordion) */}
      <OverviewSection />

      {/* Section 5: Research Supervision (Mentorship & Doctoral Scholars) */}
      <SupervisionSection />

      {/* Section 6: My Recent Work (4 Visual Cards + Black Button) */}
      <WorkShowcaseSection />

      {/* Section 7: Clinical Lab Capabilities (TMS, TSA-II, Instrumented Insoles, EMG) */}
      <LabCapabilitiesSection />

      {/* Section 8: Trusted by Global Institutions (Testimonial with 5 Stars) */}
      <TestimonialSection />

      {/* Section 9: International Delegations (Netherlands, Nepal, Bangladesh, India) */}
      <InternationalWorkshopsSection />

      {/* Section 10: Recent Scholarly Articles (3 Editorial Cards + Search Modal for 33 Papers) */}
      <RecentArticlesSection />

      {/* Section 11: Let's Connect (Contact Info + Clean Form) */}
      <ContactSection />

      {/* Section 12: Solid Black Footer ('Let's Work Together') */}
      <Footer />
    </main>
  );
}
