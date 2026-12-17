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
import { EndfieldShell } from '@/components/EndfieldShell';
import { ENDFIELD_GAME, ENDFIELD_SYSTEMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield AIC Factory & 4-Operator Combat Guide',
  description:
    'Talos-II AIC Factory automation guide: power grids, conveyor logistics, gear crafting, 4-operator squad reaction combat, and Headhunting banner basics.',
  path: '/arknights-endfield/aic-factory',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield AIC Factory Guide',
  type: 'article',
  keywords: [
    'Arknights Endfield AIC Factory',
    'Endfield factory layout',
    'Endfield combat guide',
    'Endfield Talos-II',
  ],
});

export default function EndfieldAicFactoryPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield AIC Factory Automation & Tactical Combat Guide',
        url: `${SITE_URL}/arknights-endfield/aic-factory`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'AIC Factory', path: '/arknights-endfield/aic-factory' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="aic-factory" breadcrumbLabel="AIC Factory">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield AIC Factory"
            eyebrow="Talos-II Systems"
            eyebrowClass="text-yellow-300"
            title="AIC Factory & Squad Combat"
            objectPositionClass="object-[50%_22%]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {ENDFIELD_SYSTEMS.map((sys, idx) => (
              <section
                key={sys.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1.5"
              >
                <div className="text-[10px] font-black uppercase text-yellow-300">
                  0{idx + 1} · System
                </div>
                <h2 className="text-sm font-black text-white">{sys.title}</h2>
                <p className="text-xs text-[#cbd5e1] leading-relaxed">{sys.summary}</p>
              </section>
            ))}
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">
              Talos-II Industrial Priorities &amp; Combat Loop Alignment
            </h2>
            <p className="geo-summary text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              Stabilizing AIC Factory output early revolves around keeping your Valley IV power
              grid above peak machine draw, automating basic ore-to-component conveyor lines, and
              unlocking craftable Talos-II gear sets before pushing high-difficulty boss nodes.
            </p>
            <p className="text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              In combat encounters, pair real-time four-operator combo triggers and elemental
              inflictions with properly geared Striker, Caster, and Supporter roles so your factory
              equipment upgrades translate directly into faster stagger windows and boss clears.
              Reviewing blueprint layouts regularly as new Talos-II zones open ensures zero
              raw-material bottlenecks across ammunition, healing items, and upgraded weapon parts.
            </p>
          </section>
        </div>
      </EndfieldShell>
    </>
  );
}
