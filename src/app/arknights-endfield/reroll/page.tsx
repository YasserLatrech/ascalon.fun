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
import { EndfieldShell } from '@/components/EndfieldShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import {
  ENDFIELD_BANNERS,
  ENDFIELD_GAME,
  ENDFIELD_OPERATORS,
  ENDFIELD_REROLL_ENTRIES,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Reroll Tier List & Live ver1.7 Banners',
  description:
    'Arknights: Endfield reroll guide synced with AppMedia: SS Tier-0 Minho & Su targets, ver1.7 Kay-chan & Gilberta Special Scout ratings, weapon requests & stopping line.',
  path: '/arknights-endfield/reroll',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Reroll Tier List',
  type: 'article',
  keywords: [
    'Arknights Endfield reroll tier list',
    'Endfield Minho Su reroll',
    'Endfield Kay-chan Gilberta banner',
  ],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-sky-400 text-slate-950' },
];

const ELEMENT_TAG_STYLE: Record<string, string> = {
  Heat: 'bg-orange-500/85 text-white border border-orange-300/40',
  Nature: 'bg-emerald-500/85 text-slate-950 border border-emerald-200/40',
  Cryo: 'bg-cyan-400/90 text-slate-950 border border-cyan-100/40',
  Electric: 'bg-yellow-400/90 text-slate-950 border border-yellow-100/40',
  Physical: 'bg-stone-300/90 text-slate-950 border border-white/40',
};

export default function EndfieldRerollPage() {
  const operatorBySlug = new Map(ENDFIELD_OPERATORS.map((op) => [op.slug, op]));

  const items: VisualBoardItem[] = [];
  for (const entry of ENDFIELD_REROLL_ENTRIES) {
    const op = operatorBySlug.get(entry.slug);
    if (!op) continue;
    items.push({
      slug: op.slug,
      name: op.name,
      group: entry.tier,
      tag: op.element,
      tagClass: ELEMENT_TAG_STYLE[op.element],
      shortRole: `${op.tier} Meta · ${op.className}`,
      portraitUrl: op.portraitUrl,
      summary: `${entry.note} ${op.summary}`,
      detailHref: `/arknights-endfield/operators/${op.slug}`,
      meta: [
        { label: 'Reroll Tier', value: entry.tier },
        { label: 'Tier Rank', value: op.tier },
        { label: 'Element', value: op.element },
        { label: 'Weapon', value: op.weapon },
      ],
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Reroll Tier List & Live ver1.7 Banner Priority',
        url: `${SITE_URL}/arknights-endfield/reroll`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Reroll Guide', path: '/arknights-endfield/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="reroll" breadcrumbLabel="Reroll Guide">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield Reroll Guide"
            eyebrow="AppMedia Sync · ver1.7"
            eyebrowClass="text-yellow-300"
            title="Reroll Tier List & Live Banners"
            badge="Stop on Minho or Su"
            badgeClass="bg-yellow-400 text-slate-950"
            metaNote="Tap operator for reroll notes"
            objectPositionClass="object-[50%_22%]"
          />

          <section className="rounded-xl border border-yellow-500/35 bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">Reroll Stopping Line (AppMedia Meta)</h2>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Target <strong className="text-yellow-300">Minho</strong> (SS Electric Vanguard — omni-damage Special Shock + Arts Intensity buffer) or <strong className="text-yellow-300">Su</strong> (SS Cryo Supporter — adaptive Slot-1 affinity &amp; CD cut) from early Headhunting pulls. Note: AppMedia rates standard story rerolls as optional because tutorial rerolling takes significant time; consider rerolling only if chasing an opening 6★ carry on active Special Scouts.
            </p>
          </section>

          <VisualTierBoard
            groups={REROLL_GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Filter reroll target..."
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">
                Active ver1.7 Operator &amp; Weapon Banners ({ENDFIELD_BANNERS.length})
              </h2>
              <span className="text-[11px] font-semibold text-[#9fb3d1]">{ENDFIELD_GAME.updatedAt}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {ENDFIELD_BANNERS.map((banner) => {
                const unit = banner.featuredSlug ? operatorBySlug.get(banner.featuredSlug) : undefined;
                return (
                  <div
                    key={banner.id}
                    className="flex items-start gap-3 rounded-lg border border-[#222d44] bg-[#0b111e] p-3"
                  >
                    {unit && (
                      <img
                        src={unit.portraitUrl}
                        alt={unit.name}
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-14 shrink-0 rounded-lg border border-yellow-400/50 object-cover object-top bg-[#101829]"
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-xs font-black text-white">{banner.title}</span>
                        <span className="rounded bg-yellow-400/20 px-1.5 py-0.5 text-[10px] font-black text-yellow-300">
                          {banner.kind} · {banner.rating}
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-sky-300">{banner.featuredLabel}</div>
                      <div className="text-[10.5px] font-semibold text-[#9fb3d1]">{banner.period}</div>
                      <p className="text-[11px] text-[#cbd5e1] leading-relaxed">{banner.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </EndfieldShell>
    </>
  );
}
