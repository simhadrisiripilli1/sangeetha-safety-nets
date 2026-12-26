"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSequence } from "./HeroSequence";
import { HomeProtection } from "./HomeProtection";
import { PigeonProtection } from "./PigeonProtection";
import { ServicesShowcase } from "./ServicesShowcase";
import { WhyUs } from "./WhyUs";
import { ProjectGallery } from "./ProjectGallery";
import { AboutSection } from "./AboutSection";
import { GrandBrandReveal } from "./GrandBrandReveal";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  return (
    <>
      <Navbar />
      <main>
        <HeroSequence />
        <HomeProtection />
        <PigeonProtection />
        <ServicesShowcase onSelectEnquiry={setSelectedService} />
        <WhyUs />
        <ProjectGallery />
        <AboutSection />
        <GrandBrandReveal />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
