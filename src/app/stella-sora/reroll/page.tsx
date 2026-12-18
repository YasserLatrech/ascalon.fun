import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import {
  GachaGuideView,
  type GachaRerollDetailRow,
} from '@/components/macro/GachaGuideView';
import { type VisualBoardGroup, type VisualBoardItem } from '@/components/macro/VisualTierBoard';
import { JsonLd } from '@/components/micro/JsonLd';
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_DISCS,
  STELLA_SORA_GAME,
  STELLA_SORA_REROLL_ENTRIES,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Reroll & Start Dash Tier List â€” Best Picks',
  description:
    'Stella Sora Start Dash Infinite Redraw & Reroll Tier List: SS Chixia, Gerie & Nazuna, S Freesia, Nanoha & Minova.',
  path: '/stella-sora/reroll',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Start Dash Reroll Guide',
  type: 'article',
  keywords: ['Stella Sora reroll', 'Stella Sora Start Dash', 'Chixia Gerie Nazuna'],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-emerald-400 text-slate-950' },
];

export default function StellaSoraRerollPage() {
  const charMap = new Map(STELLA_SORA_CHARACTERS.map((ch) => [ch.slug, ch]));
  const noya = charMap.get('origin-seina');
  const chixia = charMap.get('chixia');
  const topDisc = STELLA_SORA_DISCS[0];

  const rerollItems: VisualBoardItem[] = [];
  const detailRows: GachaRerollDetailRow[] = [];

  for (const entry of STELLA_SORA_REROLL_ENTRIES) {
    const ch = charMap.get(entry.slug);
    if (!ch) continue;
    rerollItems.push({
      slug: ch.slug,
      name: ch.name,
      group: entry.tier,
      tag: ch.element,
      shortRole: `${ch.element} Â· ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      summary: `${entry.note} ${ch.summary}`,
      detailHref: `/stella-sora/characters/${ch.slug}`,
    });
    detailRows.push({
      slug: ch.slug,
      name: ch.name,
      tier: entry.tier,
      role: `${ch.element} Â· ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      href: `/stella-sora/characters/${ch.slug}`,
      note: entry.note,
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Start Dash Redraw & Reroll Tier List',
        url: `${SITE_URL}/stella-sora/reroll`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Reroll Guide', path: '/stella-sora/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="reroll" breadcrumbLabel="Reroll Guide">
        <GachaGuideView
          eyebrow="[Stella Sora] Start Dash & Pickup Banners"
          title="Stella Sora Start Dash Infinite Redraw & Reroll Tier List"
          updatedAt={STELLA_SORA_GAME.patchLabel}
          eyecatchUrl="/banners/games/stella-sora-wiki-hero.webp"
          eyecatchAlt="Stella Sora Start Dash Reroll Guide"
          intro="Complete guide to Stella Sora's Limited Pickup banners and the Start Dash Infinite Redraw gacha. Roll your limited pickup Trekker first so your guaranteed Start Dash 5â˜… locks in the exact elemental partner your team needs."
          gachaBanners={[
            {
              id: 'ss-noya-pickup',
              title: 'Limited Pickup Banner: Firstlight Noya',
              href: '/stella-sora/characters/origin-seina',
              bannerUrl: '/banners/gacha/stella-sora/firstlight-noya.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜… Priority Pull',
              badge: 'Limited Trekker',
              period: 'Dec 2026 Active Rotation',
              featuredName: 'Firstlight Noya (SS Light Attacker)',
              featuredHref: '/stella-sora/characters/origin-seina',
              featuredIconUrl: noya?.portraitUrl,
              note: 'Top overall Light frontline Attacker. Secure before finalizing your Start Dash redraw.',
            },
            {
              id: 'ss-start-dash',
              title: 'Start Dash Infinite Redraw Gacha',
              href: '/stella-sora/characters/chixia',
              bannerUrl: '/banners/gacha/stella-sora/start-dash.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜… Infinite Redraw',
              badge: 'SS: Chixia / Gerie / Nazuna',
              period: 'Permanent Starter Selection',
              featuredName: 'Chixia / Gerie / Nazuna',
              featuredHref: '/stella-sora/characters/chixia',
              featuredIconUrl: chixia?.portraitUrl,
              note: 'Can be rerolled repeatedly inside the client until locking one SS Ignis/Terra anchor.',
            },
            {
              id: 'ss-loss-record',
              title: 'Featured Loss Record (Disc) Scout',
              href: '/stella-sora/discs',
              bannerUrl: '/banners/gacha/stella-sora/loss-record-scout.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜† After Team Core',
              badge: 'Equipment Discs',
              period: 'Dec 2026 Rotation',
              featuredName: topDisc?.name || 'Blank Sea Chart',
              featuredHref: '/stella-sora/discs',
              featuredIconUrl: topDisc?.imageUrl,
              note: 'Boosts Main Trekker stats inside Star Tower & Monolith floors once your 3-Trekker squad is set.',
            },
          ]}
          recommendTitle="Optimal Start Dash Order"
          recommendPoints={[
            {
              highlight: '1. Roll Limited Pickup First:',
              text: 'Spend early tickets on Firstlight Noya or Fuyuka before locking your Start Dash redraw choice.',
            },
            {
              highlight: '2. Lock SS Start Dash Targets:',
              text: 'Chixia (Fire), Gerie (Earth), and Nazuna (Earth Heal) headline Start Dash value across Star Tower climbs.',
            },
            {
              highlight: '3. Match Your Element:',
              text: 'If you rolled Chitose, pick Freesia; if you rolled Firstlight Noya + Shia, pick Minerva for the Lux Mono Core.',
            },
          ]}
          pityHeaders={['Banner', 'Key Mechanic', 'Top SS Targets', 'Priority Order']}
          pityRows={[
            ['Limited Trekker Pickup', 'Featured Rate-Up', 'Firstlight Noya Â· Fuyuka', 'Roll First'],
            ['Start Dash Banner', 'Infinite In-Game Redraw', 'Chixia Â· Gerie Â· Nazuna', 'Lock After Limited Pull'],
            ['Loss Record (Disc) Scout', 'Team Stat & Emblem Cards', topDisc?.name || 'Blank Sea Chart', 'Roll After 3-Unit Core'],
          ]}
          rerollTitle="Start Dash & Starter Reroll Tier List"
          rerollGroups={REROLL_GROUPS}
          rerollItems={rerollItems}
          rerollDetailRows={detailRows}
        />
      </StellaSoraShell>
    </>
  );
}
