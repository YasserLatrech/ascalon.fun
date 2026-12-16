import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildGameCharacterBuildJsonLd,
  buildPageMetadata,
  truncateMetaTitle,
} from '@/application/seo.service';
import { AnantaShell } from '@/components/AnantaShell';
import { CharacterBuildView } from '@/components/macro/CharacterBuildView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  ANANTA_CHARACTERS,
  ANANTA_TEAMS,
  getAnantaCharacterBuild,
} from '@/di/container';

export const revalidate = 300;

export function generateStaticParams() {
  return ANANTA_CHARACTERS.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ch = ANANTA_CHARACTERS.find((entry) => entry.slug === slug);
  if (!ch) {
    return buildPageMetadata({
      title: 'Character Not Found — ANANTA Wiki',
      description: 'Requested ANANTA operative profile was not found.',
      path: `/ananta/characters/${slug}`,
    });
  }
  return buildPageMetadata({
    title: truncateMetaTitle(`${ch.name} Build, Gear & Squads — ANANTA`, 60),
    description: `Complete ${ch.name} (${ch.faction} · ${ch.city}) guide for ANANTA: story unlock status, combat kit, traversal gear, skill priority & 4-unit swap squads.`,
    path: `/ananta/characters/${ch.slug}`,
    ogImage: ch.fullArtUrl ?? ch.portraitUrl,
    ogImageAlt: `${ch.name} ANANTA Character Guide`,
    type: 'article',
    keywords: [`ANANTA ${ch.name}`, `${ch.name} Project Mugen`, `ANANTA ${ch.faction}`],
  });
}

export default async function AnantaCharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = ANANTA_CHARACTERS.findIndex((entry) => entry.slug === slug);
  if (idx === -1) notFound();

  const ch = ANANTA_CHARACTERS[idx];
  const build = getAnantaCharacterBuild(ch.slug);
  if (!build) notFound();

  const charMap = new Map(ANANTA_CHARACTERS.map((entry) => [entry.slug, entry]));
  const relatedTeams = ANANTA_TEAMS.filter(
    (t) => t.memberSlugs.includes(ch.slug) || t.substituteSlug === ch.slug,
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : ANANTA_TEAMS.slice(0, 2);

  const prevEntry = idx > 0 ? ANANTA_CHARACTERS[idx - 1] : undefined;
  const nextEntry = idx < ANANTA_CHARACTERS.length - 1 ? ANANTA_CHARACTERS[idx + 1] : undefined;

  const jsonLd = buildGameCharacterBuildJsonLd({
    gameName: 'ANANTA',
    wikiTitle: 'ANANTA Wiki',
    hubPath: '/ananta',
    listPath: '/ananta/characters',
    listLabel: 'Characters',
    path: `/ananta/characters/${ch.slug}`,
    name: ch.name,
    headline: `${ch.name} Combat Kit, Gear & Squads — ANANTA`,
    description: `Complete ${ch.name} (${ch.faction} · ${ch.city}) guide for ANANTA: story unlock status, combat kit, traversal gear, skill priority & 4-unit swap squads.`,
    imageUrl: ch.fullArtUrl ?? ch.portraitUrl ?? '/banners/games/ananta-official-en.webp',
    tier: 'Story Unlock',
    rarity: ch.faction,
    element: ch.city,
    role: ch.role,
    bestGearNote: build.bestWeapons[0]
      ? `Recommended loadout uses ${build.bestWeapons[0].name} paired with ${build.gearSets[0]?.name ?? 'urban combat gear'}.`
      : undefined,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="characters" breadcrumbLabel={ch.name}>
        <CharacterBuildView
          name={ch.name}
          tier={ch.status === 'Confirmed Roster' ? 'Story' : 'Teased'}
          subtitle={`${ch.faction} · ${ch.city} · ${ch.role}`}
          portraitUrl={ch.portraitUrl || '/banners/home/icons/portal_icon_116.webp'}
          fullArtUrl={ch.fullArtUrl}
          accentHex="#38bdf8"
          backHref="/ananta/characters"
          backLabel="← Back to ANANTA Characters"
          specs={[
            { label: 'Unlock', value: ch.status },
            { label: 'City', value: ch.city },
            { label: 'Faction', value: ch.faction },
            { label: 'Role', value: ch.role },
          ]}
          overview={build.overview}
          ratings={build.ratings}
          strengths={build.strengths}
          weaponsTitle="Signature Gear & Traversal Kit"
          weapons={build.bestWeapons}
          weaponsCatalogHref="/ananta/weapons-gear"
          weaponsCatalogLabel="All Kits & Loadout Sets →"
          gearTitle="Combat Loadout & Mobility Modules"
          gearSets={build.gearSets}
          mainStatsBySlot={build.mainStatsBySlot}
          substatPriority={build.substatPriority}
          skillPriority={build.skillPriority}
          dupePriority={build.dupePriority}
          rotationSteps={build.rotationSteps}
          recommendedTeams={teamsToShow.map((team) => ({
            id: team.id,
            name: team.name,
            tag: `${team.cityFocus} · ${team.badge}`,
            href: `/ananta/teams#${team.id}`,
            summary: team.rotationSummary,
            members: team.memberSlugs
              .map((memberSlug) => {
                const member = charMap.get(memberSlug);
                if (!member) return null;
                return {
                  slug: member.slug,
                  name: member.name,
                  portraitUrl: member.portraitUrl || '/banners/home/icons/portal_icon_116.webp',
                  href: `/ananta/characters/${member.slug}`,
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null),
          }))}
          prevChar={
            prevEntry
              ? { name: prevEntry.name, href: `/ananta/characters/${prevEntry.slug}` }
              : undefined
          }
          nextChar={
            nextEntry
              ? { name: nextEntry.name, href: `/ananta/characters/${nextEntry.slug}` }
              : undefined
          }
        />
      </AnantaShell>
    </>
  );
}
