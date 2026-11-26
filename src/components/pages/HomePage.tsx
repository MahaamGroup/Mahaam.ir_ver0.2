import React from 'react';
import { HeroSection } from '../home/HeroSection';
import { PositioningSection } from '../home/PositioningSection';
import { OpportunityAreasSection } from '../home/OpportunityAreasSection';
import { AudienceSection } from '../home/AudienceSection';
import { ExperienceNetworkSection } from '../home/ExperienceNetworkSection';
import { ProgramsAndExperiencesHomeSection } from '../home/ProgramsAndExperiencesHomeSection';
import { WhyMahaamSection } from '../home/WhyMahaamSection';
import { ProblemSolutionSection } from '../home/ProblemSolutionSection';
import { ApproachSection } from '../home/ApproachSection';
import { JourneySection } from '../home/JourneySection';
import { InternationalServicesSection } from '../home/InternationalServicesSection';
import { CeoMessageSection } from '../home/CeoMessageSection';
import { CredibilityOverviewSection } from '../trust/CredibilityOverviewSection';
import { LeadMagnetSection } from '../home/LeadMagnetSection';
import { HomeFaqSection } from '../home/HomeFaqSection';
import { FinalCtaSection } from '../home/FinalCtaSection';
import { RevealSection } from '../ui/RevealSection';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-0 overflow-x-clip">
      {/* 1. Hero Section */}
      <HeroSection onNavigate={onNavigate} />

      {/* 2. Positioning Statement (Website 4.0) */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <PositioningSection onNavigate={onNavigate} />
      </RevealSection>

      {/* 3. Core Opportunity Areas (Website 4.0) */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <OpportunityAreasSection onNavigate={onNavigate} />
      </RevealSection>

      {/* 4. Audience Architecture */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <AudienceSection onNavigate={onNavigate} />
      </RevealSection>

      {/* 5. Experience & International Network Contrast Band (Website 4.0) */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <ExperienceNetworkSection onNavigate={onNavigate} />
      </RevealSection>

      {/* 6. Specialized Programs & Selected Experiences Preview (Website 4.0) */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <ProgramsAndExperiencesHomeSection onNavigate={onNavigate} />
      </RevealSection>

      {/* 7. Why Mahaam */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <WhyMahaamSection onNavigate={onNavigate} />
      </RevealSection>

      {/* Preserved Legacy Sections (Hidden by default in CMS v4, instantly unhideable from Admin CMS) */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <ProblemSolutionSection onNavigate={onNavigate} />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <ApproachSection onNavigate={onNavigate} />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <JourneySection onNavigate={onNavigate} />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <InternationalServicesSection onNavigate={onNavigate} />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <CeoMessageSection onNavigate={onNavigate} variant="ivory" context="home" />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <CredibilityOverviewSection onNavigate={onNavigate} />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <LeadMagnetSection />
      </RevealSection>

      <RevealSection direction="up" distance={28} duration={0.6}>
        <HomeFaqSection onNavigate={onNavigate} />
      </RevealSection>

      {/* Custom Admin-Added Dynamic Sections */}
      <DynamicCmsSectionsRenderer slug="home" onNavigate={onNavigate} />

      {/* 8. Final Conversion CTA */}
      <RevealSection direction="up" distance={28} duration={0.6}>
        <FinalCtaSection onNavigate={onNavigate} />
      </RevealSection>
    </div>
  );
};
