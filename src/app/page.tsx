"use client";

import React from "react";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { AboutSection } from "@/components/AboutSection";
import { SpecialtiesGridSection } from "@/components/SpecialtiesGridSection";
import { ProcessSliderSection } from "@/components/ProcessSliderSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { JourneyDelegationsSection } from "@/components/JourneyDelegationsSection";
import { StoriesSliderSection } from "@/components/StoriesSliderSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#1b3459] overflow-x-hidden">
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <AboutSection />
      <SpecialtiesGridSection />
      <ProcessSliderSection />
      <ShowcaseSection />
      <JourneyDelegationsSection />
      <StoriesSliderSection />
      <ContactSection />
      <MarqueeStrip />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
