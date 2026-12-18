import React from 'react';
import { HeroSection } from './_components/HeroSection';
import { TrustStatsBanner } from './_components/TrustStatsBanner';
import { PopularStoresSection } from './_components/PopularStoresSection';
import { TrendingNotesSection } from './_components/TrendingNotesSection';
import { BrowseUniversityAndLevel } from './_components/BrowseUniversityAndLevel';
import { LandingFaqSection } from './_components/LandingFaqSection';
import { FloatingContactChatbot } from '@/components/shared/FloatingContactChatbot';
import { PromoOfferPopup } from './_components/PromoOfferPopup';

export default function LandingPage() {
  return (
    <div className="flex flex-col w-full relative">
      <HeroSection />
      <TrustStatsBanner />
      <PopularStoresSection />
      <PopularStoresSection
        title="Top Selling Student Stores"
        subtitle="Creators with the highest verified note sales across Bangladesh"
        sort="sales"
        viewAllHref="/stores?sort=sales"
        bgClassName="bg-[#F8FAFC]"
      />
      <PopularStoresSection
        title="Highest Rated Student Stores"
        subtitle="Top-reviewed student hubs trusted by peers"
        sort="rating"
        viewAllHref="/stores?sort=rating"
        bgClassName="bg-white"
      />
      <TrendingNotesSection />
      <BrowseUniversityAndLevel />
      <LandingFaqSection />
      <FloatingContactChatbot />
      <PromoOfferPopup />
    </div>
  );
}
