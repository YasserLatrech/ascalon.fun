import React from 'react';
import type { HomePortalData } from '@/domain/schemas';
import { HOME_PORTAL_FAQS } from '@/application/seo.service';
import { AdsterraSlot } from '@/components/micro/AnalyticsAndAds';
import { FaqAccordion } from '@/components/micro/FaqAccordion';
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
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
          <h1 className="text-[14px] sm:text-[16px] font-black tracking-tight text-white">
            Ascalon.fun — Gacha &amp; Strategy Wiki Portal
          </h1>
          <span className="text-[11px] font-semibold text-[#9fb3d1]">
            16 Live English Strategy Wikis · Tier Lists, Release Calendar &amp; Promo Codes
          </span>
        </div>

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

        <FaqAccordion items={HOME_PORTAL_FAQS} />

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
