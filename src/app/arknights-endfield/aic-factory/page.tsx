import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { AppMediaSpecTable } from '@/components/micro/AppMediaDataTable';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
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
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield AIC Factory"
            title="AIC Factory & Squad Combat"
            objectPositionClass="object-[50%_22%]"
          />

          <section className="space-y-2.5">
            <AppMediaH2 id="development-priority">AIC Industrial Development Priority</AppMediaH2>
            <AppMediaSpecTable
              headers={['Category', 'Priority', 'Unlock Focus']}
              rows={[
                [
                  'Raw Material Mining',
                  '★★★★★ (Highest)',
                  'Unlock automated Ore Mining Rigs early to prevent bottlenecks across all assembly lines.',
                ],
                [
                  'Power & Core Grid',
                  '★★★★★ (Highest)',
                  'Maintain surplus power relays and Originium Battery loops so production never browns out.',
                ],
                [
                  'Material Processing',
                  '★★★★☆ (High)',
                  'Smelters, Crushers, and Component Assemblers required to craft Gold Talos-II gear blueprints.',
                ],
                [
                  'Exploration Support',
                  '★★★★☆ (High)',
                  'Zipline relays and field terminals speeding up Valley IV survey traversal and supply drops.',
                ],
                [
                  'Logistics & Transport',
                  '★★★☆☆ (Medium)',
                  'Conveyor splitters and storage buffers once primary mining and smelting ratios stabilize.',
                ],
                [
                  'Combat Support',
                  '★★☆☆☆ (Low)',
                  'Automated defense turrets; invest after core resource and gear production lines are running.',
                ],
              ]}
            />
          </section>

          <section className="space-y-2.5">
            <AppMediaH2 id="expansion-flow">How to Expand Your AIC Factory</AppMediaH2>
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
              {[
                'Collect Basic Industry Points from Agreement Survey Devices across Talos-II.',
                'Unlock priority blueprints and processing recipes in the order listed above.',
                'Expand zone cores through main story progression to open additional factory power loops.',
              ].map((step, i) => (
                <div key={step} className="flex items-start gap-2.5 px-3 py-2.5 text-[13px] text-[#dbe7f7] leading-relaxed">
                  <span className="shrink-0 font-black text-yellow-300">{i + 1}.</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2.5">
            <AppMediaH2 id="talos-systems">Core Talos-II Systems</AppMediaH2>
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
              {ENDFIELD_SYSTEMS.map((sys) => (
                <div key={sys.id} className="px-3.5 py-3 space-y-1">
                  <h3 className="text-[13.5px] font-black text-white">{sys.title}</h3>
                  <p className="text-[12.5px] text-[#cbd5e1] leading-relaxed">{sys.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2">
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
