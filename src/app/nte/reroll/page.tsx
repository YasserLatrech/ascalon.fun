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
import { NteShell } from '@/components/NteShell';
import {
  NTE_CHARACTERS,
  NTE_GACHA_BANNERS,
  NTE_GAME,
  NTE_REROLL_ENTRIES,
  NTE_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Reroll Tier List â€” Ver 1.4 Priority & Stopping Line',
  description:
    'NTE reroll tier list: SS Akane Rin #1 target, S Daffodil / Hathor / Jiuyuan / Sakiri, plus A-tier starter picks.',
  path: '/nte/reroll',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Reroll Tier List',
  type: 'article',
  keywords: ['NTE reroll tier list', 'NTE best starting character', 'Akane Rin reroll'],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-sky-400 text-slate-950' },
];

export default function NteRerollPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));
  const akane = charMap.get('akane-rin');
  const sigDisc = NTE_WEAPONS[0];

  const rerollItems: VisualBoardItem[] = [];
  const detailRows: GachaRerollDetailRow[] = [];

  for (const entry of NTE_REROLL_ENTRIES) {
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
      detailHref: `/nte/characters/${ch.slug}`,
    });
    detailRows.push({
      slug: ch.slug,
      name: ch.name,
      tier: entry.tier,
      role: `${ch.element} Â· ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      href: `/nte/characters/${ch.slug}`,
      note: entry.note,
    });
  }

  const gachaBanners = NTE_GACHA_BANNERS.map((banner, idx) => {
    const isDisc = idx === 1;
    return {
      id: `nte-gacha-${idx}`,
      title: banner.title,
      href: isDisc ? '/nte/weapons-gear' : '/nte/characters/akane-rin',
      bannerUrl: banner.bannerUrl,
      rating: banner.priority,
      badge: isDisc ? 'Arc Disc Scout' : 'Limited Esper',
      period: banner.window,
      featuredName: banner.featured,
      featuredHref: isDisc ? '/nte/weapons-gear' : '/nte/characters/akane-rin',
      featuredIconUrl: isDisc ? sigDisc?.imageUrl : akane?.portraitUrl,
      note: banner.summary,
    };
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Ver 1.4 Gacha Banners & Reroll Tier List',
        url: `${SITE_URL}/nte/reroll`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Gacha & Reroll Guide', path: '/nte/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="reroll" breadcrumbLabel="Reroll Tier List">
        <GachaGuideView
          eyebrow="[NTE] Neverness to Everness Â· Ver 1.4"
          title="Ver 1.4 Gacha Schedule & Reroll Stopping Line Guide"
          updatedAt={NTE_GAME.patchLabel}
          eyecatchUrl="/banners/games/nte-wiki-hero.webp"
          eyecatchAlt="NTE Ver 1.4 Gacha and Reroll Guide"
          intro="Complete Ver 1.4 NTE banner guide and reroll tier list. Roll Akane Rin Limited Pickup Scout first, evaluate B-Side of the Moon Arc Disc value, and lock in S-tier standard partners like Daffodil or Sakiri."
          gachaBanners={gachaBanners}
          recommendTitle="Ver 1.4 Pull Strategy"
          recommendPoints={[
            {
              highlight: 'Must-Pull Akane Rin:',
              text: 'Target Akane Rin on her Ver 1.4 Limited Pickup Scout before touching Arc Disc weapon banners.',
            },
            {
              highlight: 'Signature Arc Disc Second:',
              text: 'Roll B-Side of the Moon only after locking Akane Rin to scale her 570-ATK Crit Propagation ceiling.',
            },
            {
              highlight: 'Ideal Standard Pairings:',
              text: 'Stopping on any S-tier standard pickup (Daffodil, Hathor, Jiuyuan, or Sakiri) alongside Akane Rin sets up a complete endgame squad.',
            },
          ]}
          pityHeaders={['Scout Pool', 'Primary Target', 'Priority Rating', 'Pull Advice']}
          pityRows={[
            ['Limited Esper Pickup', 'Akane Rin (SS Phase DPS)', 'â˜…â˜…â˜…â˜…â˜… Top Priority', 'Spend Square Stones here first'],
            ['Special Arc Disc Scout', 'B-Side of the Moon', 'â˜…â˜…â˜…â˜…â˜† After Carry', 'Roll once primary Esper is secured'],
            ['Standard Esper Scout', 'Daffodil / Jiuyuan / Sakiri', 'â˜…â˜…â˜…â˜†â˜† Standard Tickets', 'Never spend premium currency here'],
          ]}
          rerollTitle="Ver 1.4 Reroll Tier List & Verdicts"
          rerollGroups={REROLL_GROUPS}
          rerollItems={rerollItems}
          rerollDetailRows={detailRows}
        />
      </NteShell>
    </>
  );
}
