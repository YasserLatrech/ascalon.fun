import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_GAME, ENDFIELD_OPERATORS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: `Arknights: Endfield Operators Directory (All ${ENDFIELD_OPERATORS.length} Units)`,
  description: `Complete Arknights: Endfield database of all ${ENDFIELD_OPERATORS.length} Operators organized by Class (Striker, Guard, Vanguard, Caster, Supporter, Defender), Element, Rarity, and Weapon.`,
  path: '/arknights-endfield/operators',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield All Operators Directory',
  type: 'website',
  keywords: ['Arknights Endfield operators list', 'Arknights Endfield characters', 'Endfield classes'],
});

const CLASS_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'Striker', label: 'Striker', badgeClass: 'bg-rose-500 text-white' },
  { id: 'Guard', label: 'Guard', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'Vanguard', label: 'Vanguard', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'Caster', label: 'Caster', badgeClass: 'bg-violet-400 text-slate-950' },
  { id: 'Supporter', label: 'Supporter', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'Defender', label: 'Defender', badgeClass: 'bg-stone-300 text-slate-950' },
];

const ELEMENT_TAG_STYLE: Record<string, string> = {
  Heat: 'bg-orange-500/85 text-white border border-orange-300/40',
  Nature: 'bg-emerald-500/85 text-slate-950 border border-emerald-200/40',
  Cryo: 'bg-cyan-400/90 text-slate-950 border border-cyan-100/40',
  Electric: 'bg-yellow-400/90 text-slate-950 border border-yellow-100/40',
  Physical: 'bg-stone-300/90 text-slate-950 border border-white/40',
};

export default function EndfieldOperatorsPage() {
  const items: ReadonlyArray<VisualBoardItem> = ENDFIELD_OPERATORS.map((op) => ({
    slug: op.slug,
    name: op.name,
    group: op.className,
    tag: op.element,
    tagClass: ELEMENT_TAG_STYLE[op.element],
    shortRole: `${op.tier} · ${op.rarity} · ${op.weapon}`,
    portraitUrl: op.portraitUrl,
    fullArtUrl: op.fullArtUrl,
    summary: op.summary,
    detailHref: `/arknights-endfield/operators/${op.slug}`,
    meta: [
      { label: 'Tier', value: op.tier },
      { label: 'Rarity', value: op.rarity },
      { label: 'Class', value: op.className },
      { label: 'Element', value: op.element },
      { label: 'Weapon', value: op.weapon },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/arknights-endfield/operators`,
        name: `Arknights: Endfield All ${ENDFIELD_OPERATORS.length} Operators Directory`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Operators', path: '/arknights-endfield/operators' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="operators" breadcrumbLabel="Operators">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield Operators"
            title="Arknights: Endfield Operators Directory"
            badge={`${ENDFIELD_OPERATORS.length} Operators`}
            badgeClass="bg-yellow-400 text-slate-950"
            metaNote="Grouped by Operator Class; filter by Element or search by Weapon"
            objectPositionClass="object-[50%_22%]"
          />

          <VisualTierBoard
            groups={CLASS_GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Search operator, weapon, role..."
          />
        </div>
      </EndfieldShell>
    </>
  );
}
