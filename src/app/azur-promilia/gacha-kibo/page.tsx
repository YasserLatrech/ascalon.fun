import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  AZUR_PROMILIA_GACHA_SPECS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_SYSTEMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Gacha System (No 50/50) & Kibo Companion Guide',
  description:
    'Complete Azur Promilia Observations gacha guide: 90-pull Destiny & 80-pull Bond hard pity with zero 50/50, open-world Starlink Kibo capture, Homestead farming & Sigil combat.',
  path: '/azur-promilia/gacha-kibo',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Gacha and Kibo Guide',
  type: 'article',
  keywords: [
    'Azur Promilia gacha',
    'Azur Promilia no 50/50',
    'Azur Promilia Kibo',
    'Azur Promilia Homestead',
  ],
});

export default function AzurPromiliaGachaKiboPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia Observations Gacha (No 50/50) & Kibo Systems Guide',
        url: `${SITE_URL}/azur-promilia/gacha-kibo`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Gacha & Kibo', path: '/azur-promilia/gacha-kibo' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="gacha-kibo" breadcrumbLabel="Gacha & Kibo">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={AZUR_PROMILIA_GAME.bannerUrl}
            bannerAlt="Azur Promilia Gacha & Kibo"
            eyebrow={AZUR_PROMILIA_GACHA_SPECS.systemName}
            eyebrowClass="text-emerald-300"
            title="No-50/50 Gacha & Kibo Systems"
            objectPositionClass="object-[48%_18%]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1">
              <div className="text-[10px] font-black uppercase text-emerald-300">90-Pull Hard Pity</div>
              <div className="text-sm font-black text-white">Character Banner</div>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                {AZUR_PROMILIA_GACHA_SPECS.characterBanner}
              </p>
            </div>
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1">
              <div className="text-[10px] font-black uppercase text-emerald-300">80-Pull Hard Pity</div>
              <div className="text-sm font-black text-white">Anima Banner</div>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                {AZUR_PROMILIA_GACHA_SPECS.animaBanner}
              </p>
            </div>
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1">
              <div className="text-[10px] font-black uppercase text-emerald-300">Selector Milestones</div>
              <div className="text-sm font-black text-white">Standard &amp; Beginner</div>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                {AZUR_PROMILIA_GACHA_SPECS.standardBanner}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {AZUR_PROMILIA_SYSTEMS.map((sys, idx) => (
              <section
                key={sys.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1.5"
              >
                <div className="text-[10px] font-black uppercase text-emerald-300">
                  0{idx + 1} · Loop
                </div>
                <h2 className="text-sm font-black text-white">{sys.title}</h2>
                <p className="text-xs text-[#cbd5e1] leading-relaxed">{sys.summary}</p>
              </section>
            ))}
          </div>
        </div>
      </AzurPromiliaShell>
    </>
  );
}
