import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { JsonLd } from '@/components/micro/JsonLd';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_REROLL_ENTRIES,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Reroll Tier List & Best Starting Banner',
  description:
    'Azur Promilia V1.0 reroll guide synced with AppMedia: SS Tushan Xiaoyu + Maple stopping line, Peach Blossom Pact limited banner priority & no-50/50 starter picks.',
  path: '/azur-promilia/reroll',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Reroll Tier List',
  type: 'article',
  keywords: [
    'Azur Promilia reroll tier list',
    'Azur Promilia Tushan Xiaoyu reroll',
    'Azur Promilia best starting banner',
  ],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-emerald-400 text-slate-950' },
];

const ELEMENT_TAG_STYLE: Record<string, string> = {
  Wind: 'bg-emerald-400/90 text-slate-950 border border-emerald-100/40',
  Fire: 'bg-orange-500/85 text-white border border-orange-200/40',
  Water: 'bg-sky-400/90 text-slate-950 border border-sky-100/40',
  Thunder: 'bg-violet-500/85 text-white border border-violet-200/40',
  Wood: 'bg-lime-400/90 text-slate-950 border border-lime-100/40',
  Ice: 'bg-cyan-300/90 text-slate-950 border border-cyan-100/40',
  Light: 'bg-yellow-300/90 text-slate-950 border border-yellow-100/40',
  Dark: 'bg-purple-600/90 text-white border border-purple-300/40',
  Earth: 'bg-amber-500/90 text-slate-950 border border-amber-200/40',
  None: 'bg-slate-200/90 text-slate-950 border border-white/40',
};

export default function AzurPromiliaRerollPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));

  const items: VisualBoardItem[] = [];
  for (const entry of AZUR_PROMILIA_REROLL_ENTRIES) {
    const ch = charMap.get(entry.slug);
    if (!ch) continue;
    items.push({
      slug: ch.slug,
      name: ch.name,
      group: entry.tier,
      tag: ch.element,
      tagClass: ELEMENT_TAG_STYLE[ch.element],
      shortRole: `${ch.tier} Meta · ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      summary: `${entry.note} ${ch.summary}`,
      detailHref: `/azur-promilia/characters/${ch.slug}`,
      meta: [
        { label: 'Reroll Tier', value: entry.tier },
        { label: 'Meta Tier', value: ch.tier },
        { label: 'Element', value: ch.secondaryElement ? `${ch.element} / ${ch.secondaryElement}` : ch.element },
        { label: 'Role', value: ch.role },
      ],
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia V1.0 Reroll Tier List & Stopping Line',
        url: `${SITE_URL}/azur-promilia/reroll`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Reroll Guide', path: '/azur-promilia/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="reroll" breadcrumbLabel="Reroll Guide">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={AZUR_PROMILIA_GAME.bannerUrl}
            bannerAlt="Azur Promilia Reroll Guide"
            eyebrow="AppMedia Sync · V1.0 Launch"
            eyebrowClass="text-emerald-300"
            title="Reroll Tier List & Best Banner"
            badge="Stop on Tushan Xiaoyu"
            badgeClass="bg-emerald-400 text-slate-950"
            metaNote="Zero 50/50 on Limited Banners"
            objectPositionClass="object-[48%_18%]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <section className="rounded-xl border border-emerald-500/35 bg-[#111726] p-3.5 space-y-1.5">
              <h2 className="text-sm font-black text-white">Ideal Stopping Line</h2>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                Any single desired 5★ is a valid start, with <strong className="text-emerald-300">Tushan Xiaoyu</strong> (SS) as the #1 target. Players rerolling aggressively for Tushan Xiaoyu should also look to pair <strong className="text-white">Maple</strong> on her rate-up banner for seamless Wind/SP synergy.
              </p>
            </section>
            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1.5">
              <h2 className="text-sm font-black text-white">Which Banner to Pull?</h2>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                Spend Limited Destiny Observations on <strong className="text-emerald-300">Peach Blossom Pact (Tushan Xiaoyu)</strong> — 90-pull guarantee with NO 50/50 — or save Starlight Traces if targeting upcoming <strong className="text-white">Minamoto Chiyo</strong>.
              </p>
            </section>
          </div>

          <VisualTierBoard
            groups={REROLL_GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Search starter..."
          />
        </div>
      </AzurPromiliaShell>
    </>
  );
}
