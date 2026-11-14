import React from 'react';
import type { Metadata } from 'next';
import { getSilverPalaceDataset } from '@/di/container';
import { buildPageMetadata, buildSilverPalaceHubJsonLd } from '@/application/seo.service';
import { SilverPalaceElementSchema, type SilverPalaceElement } from '@/domain/silver-palace.schemas';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SilverPalaceCharactersMacro } from '@/components/macro/SilverPalaceCharactersMacro';
import { JsonLd } from '@/components/micro/JsonLd';

export const revalidate = 300;

const PAGE_TITLE = 'Silver Palace Characters List — All 14 CBT Units, Attributes & Roles';
const PAGE_DESC =
  'Interactive Silver Palace character database covering all 14 Dichotomy CBT playable characters (6 five-star & 8 four-star), filterable by Reactor Attribute, Combat Style & faction.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: '/silver-palace/characters',
  ogImage: '/banners/silver-palace/combat_parry.webp',
  ogImageAlt: 'Silver Palace CBT Characters Roster',
  type: 'website',
  keywords: [
    'Silver Palace characters list',
    'Silver Palace tier list CBT',
    'Silver Palace Detective Cinderella Gratia',
    'Silver Palace Reactor Attributes',
  ],
});

export default async function SilverPalaceCharactersPage({
  searchParams,
}: {
  searchParams: Promise<{ element?: string }>;
}) {
  const dataset = getSilverPalaceDataset();
  const params = await searchParams;
  const parsedElement = SilverPalaceElementSchema.safeParse(params.element);
  const initialElement: SilverPalaceElement | undefined = parsedElement.success
    ? parsedElement.data
    : undefined;

  return (
    <>
      <JsonLd
        data={buildSilverPalaceHubJsonLd({
          title: PAGE_TITLE,
          description: PAGE_DESC,
          path: '/silver-palace/characters',
          breadcrumbLabel: 'Characters Roster (14)',
          image: '/banners/silver-palace/combat_parry.webp',
        })}
      />
      <SilverPalaceShell
        dataset={dataset}
        activeNav="characters"
        breadcrumbLabel="Characters Roster (14)"
      >
        <SilverPalaceCharactersMacro
          characters={dataset.characters}
          elements={dataset.elements}
          roles={dataset.roles}
          initialElement={initialElement}
        />
      </SilverPalaceShell>
    </>
  );
}
