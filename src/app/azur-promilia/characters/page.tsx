import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { AZUR_PROMILIA_CHARACTERS, AZUR_PROMILIA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: `Azur Promilia Characters Directory (All ${AZUR_PROMILIA_CHARACTERS.length} Units)`,
  description: `Complete Azur Promilia V1.0 database of all ${AZUR_PROMILIA_CHARACTERS.length} playable characters grouped by Combat Role (Assault, Burst, Break, Amplify, Support), Elements, and Sigils.`,
  path: '/azur-promilia/characters',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Characters Directory',
  type: 'website',
  keywords: ['Azur Promilia characters', 'Azur Promilia roster', 'Tushan Xiaoyu', 'Rubina'],
});

const ROLE_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'Assault', label: 'Assault', badgeClass: 'bg-rose-500 text-white' },
  { id: 'Burst', label: 'Burst', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'Break', label: 'Break', badgeClass: 'bg-orange-400 text-slate-950' },
  { id: 'Amplify', label: 'Amplify', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'Support', label: 'Support', badgeClass: 'bg-sky-400 text-slate-950' },
];

const ELEMENT_TAG_STYLE: Record<string, string> = {
  Wind: 'bg-emerald-400/90 text-slate-950 border border-emerald-100/40',
  Water: 'bg-sky-400/90 text-slate-950 border border-sky-100/40',
  Wood: 'bg-lime-400/90 text-slate-950 border border-lime-100/40',
  Fire: 'bg-orange-500/85 text-white border border-orange-200/40',
  Thunder: 'bg-violet-500/85 text-white border border-violet-300/40',
  Light: 'bg-yellow-300/90 text-slate-950 border border-yellow-100/40',
  Dark: 'bg-purple-500/85 text-white border border-purple-300/40',
  Ice: 'bg-cyan-300/90 text-slate-950 border border-cyan-100/40',
  Earth: 'bg-amber-400/90 text-slate-950 border border-amber-100/40',
  None: 'bg-slate-200/90 text-slate-950 border border-white/40',
};

export default function AzurPromiliaCharactersPage() {
  const items: ReadonlyArray<VisualBoardItem> = AZUR_PROMILIA_CHARACTERS.map((char) => ({
    slug: char.slug,
    name: char.name,
    group: char.role,
    tag: char.element,
    tagClass: ELEMENT_TAG_STYLE[char.element],
    shortRole: `${char.tier} Â· ${char.shortRole}`,
    portraitUrl: char.portraitUrl,
    summary: char.summary,
    detailHref: `/azur-promilia/characters/${char.slug}`,
    meta: [
      { label: 'Tier', value: char.tier },
      { label: 'Element', value: char.secondaryElement ? `${char.element} / ${char.secondaryElement}` : char.element },
      { label: 'Role', value: char.role },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/azur-promilia/characters`,
        name: `Azur Promilia All ${AZUR_PROMILIA_CHARACTERS.length} Characters Directory`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Characters', path: '/azur-promilia/characters' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="characters" breadcrumbLabel="All Characters">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/azur-promilia-wiki-hero.webp"
            bannerAlt="Azur Promilia Characters"
            title={`Azur Promilia V1.0 Characters (${AZUR_PROMILIA_CHARACTERS.length} Units)`}
            metaNote="Grouped by Combat Role with elemental tags. Tap any portrait to inspect builds and Sigils."
            objectPositionClass="object-[50%_20%]"
          />

          <VisualTierBoard
            groups={ROLE_GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Search character, element, role..."
          />
        </div>
      </AzurPromiliaShell>
    </>
  );
}
