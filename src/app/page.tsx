import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { TechnologyEcosystem } from '@/components/TechnologyEcosystem';
import { WhyIcaSection } from '@/components/WhyIcaSection';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import { CredibilityAndClientsSection } from '@/components/CredibilityAndClientsSection';
import { AboutPreviewSection } from '@/components/AboutPreviewSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesShowcase />
      <TechnologyEcosystem />
      <WhyIcaSection />
      <IndustriesExplorer />
      <CredibilityAndClientsSection />
      <AboutPreviewSection />
      <FinalCtaSection />
    </>
  );
}
