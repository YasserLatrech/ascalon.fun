import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import {
  GachaGuideView,
  type GachaRerollDetailRow,
} from '@/components/macro/GachaGuideView';
import { type VisualBoardGroup, type VisualBoardItem } from '@/components/macro/VisualTierBoard';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  ENDFIELD_BANNERS,
  ENDFIELD_GAME,
  ENDFIELD_OPERATORS,
  ENDFIELD_REROLL_ENTRIES,
} from '@/di/container';
import { buildStandardTierGroups } from '@/domain/tier-ranks';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Gacha Schedule, Reroll Tier List & ver1.7 Banners',
  description:
    'Arknights: Endfield gacha & reroll guide: active ver1.7 Phase 2 Special Scout (Rossi), Weapon Requests (Jade Scroll, Crimson Fang), 120-pull guarantee, and SS Minho/Su reroll targets.',
  path: '/arknights-endfield/reroll',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Gacha and Reroll Guide',
  type: 'article',
  keywords: [
    'Arknights Endfield gacha',
    'Arknights Endfield reroll tier list',
    'Endfield Minho Su reroll',
    'Endfield Rossi Jade Scroll banner',
  ],
});

const WEAPON_BANNER_ICON: Record<string, string> = {
  'jade-scroll-weapon': '/banners/equipment/endfield/jade-inside.webp',
  'crimson-fang-weapon': '/banners/equipment/endfield/wolfscar.webp',
  'moonlight-reflection-weapon': '/banners/equipment/endfield/tougetsu.webp',
  'sweet-deal-weapon': '/banners/equipment/endfield/sweet-deal.webp',
  'mission-accomplished-weapon': '/banners/equipment/endfield/mission-accomplished.webp',
};

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = buildStandardTierGroups(['SS', 'S', 'A']);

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
  const detailRows: GachaRerollDetailRow[] = [];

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
    });
    detailRows.push({
      slug: op.slug,
      name: op.name,
      tier: entry.tier,
      role: `${op.tier} Meta · ${op.element} ${op.className}`,
      portraitUrl: op.portraitUrl,
      href: `/arknights-endfield/operators/${op.slug}`,
      note: entry.note,
    });
  }

  const gachaBanners = ENDFIELD_BANNERS.map((banner) => {
    const unit = banner.featuredSlug ? operatorBySlug.get(banner.featuredSlug) : undefined;
    const weaponIcon = banner.kind === 'Weapon' ? WEAPON_BANNER_ICON[banner.id] : undefined;
    return {
      id: banner.id,
      title: banner.title,
      href: unit ? `/arknights-endfield/operators/${unit.slug}` : '/arknights-endfield/weapons-gear',
      bannerUrl: banner.bannerUrl,
      rating: banner.rating,
      badge: banner.kind,
      period: banner.period,
      featuredName: banner.featuredLabel,
      featuredHref: unit ? `/arknights-endfield/operators/${unit.slug}` : '/arknights-endfield/weapons-gear',
      featuredIconUrl: weaponIcon || unit?.portraitUrl,
      note: banner.note,
    };
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Gacha Schedule, Reroll Tier List & ver1.7 Banner Priority',
        url: `${SITE_URL}/arknights-endfield/reroll`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Gacha & Reroll Guide', path: '/arknights-endfield/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="reroll" breadcrumbLabel="Gacha & Reroll">
        <GachaGuideView
          title="Gacha Schedule, Special Scouts & Reroll Priority List"
          updatedAt={ENDFIELD_GAME.updatedAt}
          eyecatchUrl={ENDFIELD_GAME.bannerUrl}
          eyecatchAlt="Arknights: Endfield ver1.7 Gacha Schedule"
          eyecatchObjectPosition="object-[50%_22%]"
          intro="Complete guide covering Arknights: Endfield's active ver1.7 Phase 2 Special Scout (Rossi), top Weapon Requests (Jade Scroll, Crimson Fang & Moonlight Reflection), 80/120 pity rules, and SS Tier-0 Minho & Su reroll targets."
          gachaBanners={gachaBanners}
          recommendTitle="Why Special Scouts Are Recommended First"
          recommendPoints={[
            {
              highlight: '120-Pull Featured Ceiling:',
              text: 'Special Scouts guarantee the featured limited 6★ operator within 120 pulls.',
            },
            {
              highlight: 'SS Core Targets:',
              text: 'Prioritize Minho (SS Electric Vanguard) or Su (SS Cryo Supporter) before chasing duplicate Potentials.',
            },
            {
              highlight: 'Jade Scroll Weapon Priority:',
              text: 'Among Weapon Requests, Jade Scroll (Su Signature Greatsword) carries the highest multi-team account value.',
            },
            {
              highlight: 'Tutorial Reroll Note:',
              text: 'Tutorial unlocks take significant time; stop cleanly on any single SS or top S 6★ carry rather than over-resetting.',
            },
          ]}
          pityTitle="Headhunting & Weapon Request Pity Rules"
          pityHeaders={['Banner Type', 'Guarantee / Pity', 'Rate / Pool', 'Recommended Allocation']}
          pityRows={[
            [
              'Special Scout (Limited Operator)',
              '80-Pull 6★ Pity · 120-Pull PU Guarantee',
              '50% rate-up on 6★ procs until 120 ceiling',
              'Primary destination for Oroberyl / tickets',
            ],
            [
              'Weapon Request (Arsenal)',
              'Armory Exchange Arsenal Tickets',
              '6★ signature rate-up rotation across 3 cycles',
              'Roll Jade Scroll for Su or Moonlight for Minho',
            ],
            [
              'Basic Headhunting (Standard)',
              '80-Pull 6★ Pity · 300 Selector',
              'Permanent 6★ roster',
              'Spend standard tickets only; save currency',
            ],
          ]}
          rerollTitle="Reroll Tier List (Target Minho or Su)"
          rerollGroups={REROLL_GROUPS}
          rerollItems={items}
          rerollDetailRows={detailRows}
        />
      </EndfieldShell>
    </>
  );
}
