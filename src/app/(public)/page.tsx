import React from 'react';
import { HeroSection } from './_components/HeroSection';
import { TrustStatsBanner } from './_components/TrustStatsBanner';
import { PopularStoresSection } from './_components/PopularStoresSection';
import { TrendingNotesSection } from './_components/TrendingNotesSection';
import { BrowseUniversityAndLevel } from './_components/BrowseUniversityAndLevel';

export default function LandingPage() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustStatsBanner />
      <PopularStoresSection />
      <TrendingNotesSection />
      <BrowseUniversityAndLevel />
    </div>
  );
}
