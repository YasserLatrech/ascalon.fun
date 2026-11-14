import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getSilverPalaceDataset } from '@/di/container';
import { buildPageMetadata, buildSilverPalaceHubJsonLd } from '@/application/seo.service';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { JsonLd } from '@/components/micro/JsonLd';

export const revalidate = 300;

const PAGE_TITLE = 'Silver Palace Combat Mechanics, Parry, QTE & Mind Lens Guide';
const PAGE_DESC =
  'Master Silver Palace battle systems: Yellow-Circle Parry vs Red-Circle Dodge, zero-cooldown 4-slot switching, Tactical Assault chains, Executions, Mind Lens deduction, and Silverium Pegasus traversal.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: '/silver-palace/combat-mechanics',
  ogImage: '/banners/silver-palace/combat_parry.webp',
  ogImageAlt: 'Silver Palace Combat Parry and Mind Lens Guide',
  type: 'article',
  keywords: [
    'Silver Palace combat guide',
    'Silver Palace parry mechanics',
    'Silver Palace Mind Lens',
    'Silver Palace Tactical Assault',
    'Silver Palace Pegasus mount',
  ],
});

export default function SilverPalaceCombatMechanicsPage() {
  const dataset = getSilverPalaceDataset();
  const { meta, mechanics, elements } = dataset;

  return (
    <>
      <JsonLd
        data={buildSilverPalaceHubJsonLd({
          title: PAGE_TITLE,
          description: PAGE_DESC,
          path: '/silver-palace/combat-mechanics',
          breadcrumbLabel: 'Combat & Mind Lens',
          image: meta.combatBannerUrl,
        })}
      />
      <SilverPalaceShell
        dataset={dataset}
        activeNav="combat"
        breadcrumbLabel="Combat & Mind Lens Guide"
      >
        <div className="space-y-5">
          {/* Header Banner */}
          <section className="overflow-hidden rounded-xl border border-amber-500/35 bg-[#111726]">
            <div className="aspect-[16/9] max-h-[300px] overflow-hidden bg-[#090d16] border-b border-[#252f44]">
              <img
                src={meta.combatBannerUrl}
                alt="Silver Palace Yellow-Circle Parry Combat"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-black">
                <span className="rounded bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 text-sky-300">
                  COMBAT &amp; INVESTIGATION SYSTEMS
                </span>
                <span className="rounded bg-amber-500/15 border border-amber-400/40 px-2 py-0.5 text-amber-300">
                  DICHOTOMY CBT VERIFIED
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white">
                Combat Mechanics, Parry Timing, Mind Lens &amp; Traversal Guide
              </h1>
              <p className="text-[13.5px] text-[#dbe7f7] leading-relaxed">
                Silver Palace separates itself from static turn-based gachas with responsive{' '}
                <strong className="text-white">zero-cooldown 4-unit tag swapping</strong>,
                color-coded parry/dodge telegraphs, cinematic Break Executions, and first-person{' '}
                <strong className="text-amber-300">Mind Lens detective investigations</strong>.
              </p>
            </div>
          </section>

          {/* Detailed System Cards */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-4">
            <AppMediaH2 id="core-systems" badge={`${mechanics.length} MECHANICS`}>
              Core Gameplay Loops &amp; Combat Controls
            </AppMediaH2>

            <div className="space-y-3.5">
              {mechanics.map((m) => (
                <div
                  key={m.slug}
                  className="rounded-lg border border-[#252f44] bg-[#0e131e] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-extrabold text-amber-300">
                      {m.category.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11.5px] font-bold text-[#93c5fd]">
                      {m.promptSignal}
                    </span>
                  </div>
                  <h2 className="text-[16px] font-black text-white">{m.title}</h2>
                  <p className="text-[13px] text-[#dbe7f7] leading-relaxed">{m.summary}</p>
                  <ul className="space-y-1.5 pt-1 border-t border-[#1e273a] text-[12.5px] text-[#c8d4e6]">
                    {m.tacticalNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span className="text-amber-400 font-black">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Elemental Resonance Reactions Quick Reference */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
            <AppMediaH2 id="resonance-reactions" badge="7 ATTRIBUTES">
              Reactor Attribute Resonance Cheat Sheet
            </AppMediaH2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {elements.map((el) => (
                <Link
                  key={el.key}
                  href={`/silver-palace/characters?element=${el.key}`}
                  className="rounded-lg border border-[#252f44] bg-[#0e131e] hover:border-amber-400/60 p-3 space-y-1 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: el.accentHex }}
                    />
                    <span className="text-[14px] font-black text-white">{el.key}</span>
                    <span className="text-[12px] font-bold text-amber-300">
                      · {el.resonanceReaction}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#c8d4e6]">{el.effectSummary}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </SilverPalaceShell>
    </>
  );
}
