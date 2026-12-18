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
import { AnantaShell } from '@/components/AnantaShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { ANANTA_CHARACTERS, ANANTA_FACTIONS, ANANTA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA Characters List (11 Units) & Factions Guide',
  description:
    'Playable and teased characters confirmed for ANANTA (Project Mugen): The Captain, Taffy, Richie, Seymour, Shi Ye, Wei Yinglong, Lykaia, plus Nova City and Chongxiao factions.',
  path: '/ananta/characters',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Characters and Factions Database',
  type: 'website',
  keywords: [
    'ANANTA characters',
    'ANANTA Taffy',
    'ANANTA Richie',
    'ANANTA Seymour',
    'ANANTA factions',
  ],
});

const GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'Confirmed Roster', label: 'Confirmed', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'Trailer-Teased', label: 'Teased', badgeClass: 'bg-indigo-400 text-slate-950' },
];

const CITY_TAG_STYLE: Record<string, string> = {
  'Nova City': 'bg-sky-400/90 text-slate-950 border border-sky-100/40',
  'Chongxiao (Lingyun)': 'bg-amber-400/90 text-slate-950 border border-amber-100/40',
};

export default function AnantaCharactersPage() {
  const items: ReadonlyArray<VisualBoardItem> = ANANTA_CHARACTERS.map((char) => ({
    slug: char.slug,
    name: char.name,
    group: char.status,
    tag: char.city === 'Chongxiao (Lingyun)' ? 'Chongxiao' : char.city,
    tagClass: CITY_TAG_STYLE[char.city],
    shortRole: char.shortRole || char.role,
    portraitUrl: char.portraitUrl,
    fullArtUrl: char.fullArtUrl,
    accentGradient: 'from-slate-800 via-sky-950 to-slate-950',
    summary: char.summary,
    detailHref: `/ananta/characters/${char.slug}`,
    meta: [
      { label: 'Status', value: char.status },
      { label: 'City', value: char.city },
      { label: 'Faction', value: char.faction },
      { label: 'Role', value: char.role },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/ananta/characters`,
        name: 'ANANTA Playable Characters & Factions Database',
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'Characters (11)', path: '/ananta/characters' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="characters" breadcrumbLabel="Characters">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/ananta-wiki-hero.webp"
            bannerAlt="ANANTA Characters"
            title="ANANTA Characters & Factions"
            badge={`${ANANTA_CHARACTERS.length} Story-Unlocked Units`}
            badgeClass="bg-sky-400 text-slate-950"
            metaNote="Zero Character Gacha"
            objectPositionClass="object-[55%_22%]"
          />

          <VisualTierBoard
            groups={GROUPS}
            items={items}
            filterLabel="All Cities"
            searchPlaceholder="Search unit..."
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wide text-[#9fb3d1]">
              City Factions ({ANANTA_FACTIONS.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {ANANTA_FACTIONS.map((faction) => (
                <div
                  key={faction.name}
                  className="rounded-lg border border-[#222d44] bg-[#0b111e] p-2.5 space-y-1"
                >
                  <div className="text-xs font-black text-sky-300">{faction.name}</div>
                  <p className="text-[11px] text-[#cbd5e1] leading-snug">{faction.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </AnantaShell>
    </>
  );
}
