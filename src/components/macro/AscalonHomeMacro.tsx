import React from 'react';
import type { HomePortalData } from '@/domain/schemas';
import { AdsterraSlot } from '@/components/micro/AnalyticsAndAds';
import { HomeHeader } from '@/components/medium/home/HomeHeader';
import { HomeTopCarousel } from '@/components/medium/home/HomeTopCarousel';
import { HomeInteractivePortal } from '@/components/medium/home/HomeInteractivePortal';
import { HomeSidebar } from '@/components/medium/home/HomeSidebar';
import { HomeFooter } from '@/components/medium/home/HomeFooter';

export function AscalonHomeMacro({ portalData }: { portalData: HomePortalData }) {
  return (
    <div id="top" className="min-h-screen bg-[#080b12] text-[#e2e8f0]">
      <HomeHeader />

      <main className="mx-auto max-w-[1150px] px-2 sm:px-0 py-3.5 sm:py-4 space-y-5">
        <h1 className="sr-only">
          Ascalon.fun — English Gacha &amp; Mobile Strategy Wikis, Tier Lists &amp; Release Calendar
        </h1>

        <HomeTopCarousel />

        <HomeInteractivePortal
          portalData={portalData}
          leaderboardAd={<AdsterraSlot variant="leaderboard" />}
          midbannerAd={<AdsterraSlot variant="midbanner" />}
          nativeAd={<AdsterraSlot variant="native" />}
          sidebar={
            <HomeSidebar
              topAdSlot={<AdsterraSlot variant="sidebar" />}
              adSlot={<AdsterraSlot variant="sidebar" />}
            />
          }
        />

        <AdsterraSlot variant="duo-box" />
      </main>

      {/* Ultrawide Desktop Sticky Skyscrapers (>=1500px, fills side margins with zero content overlap) */}
      <aside
        aria-label="Partner side rails"
        className="pointer-events-none fixed inset-x-0 top-24 z-30 hidden min-[1500px]:flex justify-between px-3"
      >
        <div className="pointer-events-auto w-[164px]">
          <AdsterraSlot variant="skyscraper" minViewportWidth={1500} />
        </div>
        <div className="pointer-events-auto w-[164px]">
          <AdsterraSlot variant="half-skyscraper" minViewportWidth={1500} />
        </div>
      </aside>

      <HomeFooter />
    </div>
  );
}
