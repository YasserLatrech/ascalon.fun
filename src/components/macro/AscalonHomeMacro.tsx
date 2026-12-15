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
          leaderboardAd={
            <div className="relative rounded-none border border-[#1a2234] bg-[#0b0f19]/60 min-h-[60px] md:min-h-[90px]">
              <AdsterraSlot variant="leaderboard" />
              <span
                aria-hidden="true"
                className="select-none pointer-events-none absolute bottom-1 right-1.5 text-[9px] font-medium uppercase tracking-widest text-[#2a364f]"
              >
                SPONSORED
              </span>
            </div>
          }
          midbannerAd={
            <div className="relative rounded-none border border-[#1a2234] bg-[#0b0f19]/60 min-h-[70px] sm:min-h-[90px]">
              <AdsterraSlot variant="midbanner" />
              <span
                aria-hidden="true"
                className="select-none pointer-events-none absolute bottom-1 right-1.5 text-[9px] font-medium uppercase tracking-widest text-[#2a364f]"
              >
                SPONSORED
              </span>
            </div>
          }
          nativeAd={
            <div className="relative rounded-none border border-[#1a2234] bg-[#0b0f19]/60 min-h-[110px]">
              <AdsterraSlot variant="native" />
              <span
                aria-hidden="true"
                className="select-none pointer-events-none absolute bottom-1 right-1.5 text-[9px] font-medium uppercase tracking-widest text-[#2a364f]"
              >
                SPONSORED
              </span>
            </div>
          }
          sidebar={
            <HomeSidebar
              adSlot={
                <div className="relative rounded-none border border-[#1a2234] bg-[#0b0f19]/60 min-h-[250px]">
                  <AdsterraSlot variant="duo-box" />
                  <span
                    aria-hidden="true"
                    className="select-none pointer-events-none absolute bottom-1 right-1.5 text-[9px] font-medium uppercase tracking-widest text-[#2a364f]"
                  >
                    SPONSORED
                  </span>
                </div>
              }
            />
          }
        />
      </main>

      {/* Ultrawide Desktop Sticky Skyscrapers (>=1640px, zero content overlap) */}
      <aside
        aria-label="Sponsored side rails"
        className="pointer-events-none fixed inset-x-0 top-24 z-30 hidden min-[1640px]:flex justify-between px-3"
      >
        <div className="pointer-events-auto w-[172px]">
          <AdsterraSlot variant="skyscraper" minViewportWidth={1640} />
        </div>
        <div className="pointer-events-auto w-[172px]">
          <AdsterraSlot variant="half-skyscraper" minViewportWidth={1640} />
        </div>
      </aside>

      <HomeFooter />
    </div>
  );
}
