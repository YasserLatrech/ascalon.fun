import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildGameCharacterBuildJsonLd,
  buildPageMetadata,
  truncateMetaTitle,
} from '@/application/seo.service';
import { CharacterBuildView } from '@/components/macro/CharacterBuildView';
import { JsonLd } from '@/components/micro/JsonLd';
import { NteShell } from '@/components/NteShell';
import { NTE_CHARACTERS, NTE_TEAMS, getNteCharacterBuild } from '@/di/container';

export const revalidate = 300;

export function generateStaticParams() {
  return NTE_CHARACTERS.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ch = NTE_CHARACTERS.find((entry) => entry.slug === slug);
  if (!ch) {
    return buildPageMetadata({
      title: 'Esper Not Found — NTE Wiki',
      description: 'Requested NTE Esper build page was not found.',
      path: `/nte/characters/${slug}`,
    });
  }
  return buildPageMetadata({
    title: truncateMetaTitle(`${ch.name} Best Build, Arc Discs & Teams — NTE`, 60),
    description: `Complete ${ch.name} (${ch.tier}-tier ${ch.element} ${ch.role}) build guide for NTE Ver 1.4: best Arc Discs, 4pc Gear Sets, skill priority, Awareness dupes & teams.`,
    path: `/nte/characters/${ch.slug}`,
    ogImage: ch.fullArtUrl ?? ch.portraitUrl,
    ogImageAlt: `${ch.name} Build Guide`,
    type: 'article',
    keywords: [`NTE ${ch.name} build`, `${ch.name} best Arc Disc`, `${ch.name} gear set`, `${ch.name} team`],
  });
}

export default async function NteCharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = NTE_CHARACTERS.findIndex((entry) => entry.slug === slug);
  if (idx === -1) notFound();

  const ch = NTE_CHARACTERS[idx];
  const build = getNteCharacterBuild(ch.slug);
  if (!build) notFound();

  const charMap = new Map(NTE_CHARACTERS.map((entry) => [entry.slug, entry]));
  const relatedTeams = NTE_TEAMS.filter(
    (t) => t.memberSlugs.includes(ch.slug) || t.substituteSlug === ch.slug,
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : NTE_TEAMS.slice(0, 2);

  const prevEntry = idx > 0 ? NTE_CHARACTERS[idx - 1] : undefined;
  const nextEntry = idx < NTE_CHARACTERS.length - 1 ? NTE_CHARACTERS[idx + 1] : undefined;

  const jsonLd = buildGameCharacterBuildJsonLd({
    gameName: 'NTE (Neverness to Everness)',
    wikiTitle: 'NTE Wiki',
    hubPath: '/nte',
    listPath: '/nte/characters',
    listLabel: 'Espers',
    path: `/nte/characters/${ch.slug}`,
    name: ch.name,
    headline: `${ch.name} Best Build, Arc Discs & Teams — NTE Ver 1.4`,
    description: `Complete ${ch.name} (${ch.tier}-tier ${ch.element} ${ch.role}) build guide for NTE Ver 1.4: best Arc Discs, 4pc Gear Sets, skill priority, Awareness dupes & teams.`,
    imageUrl: ch.fullArtUrl ?? ch.portraitUrl,
    tier: ch.tier,
    rarity: 'S-Rank',
    element: ch.element,
    role: ch.role,
    weapon: ch.arcDisc,
    bestGearNote: build.bestWeapons[0]
      ? `Top recommended Arc Disc is ${build.bestWeapons[0].name} paired with ${build.gearSets[0]?.name ?? 'role-matched 4pc Gear Sets'}.`
      : undefined,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="tier-list" breadcrumbLabel={ch.name}>
        <CharacterBuildView
          name={ch.name}
          tier={ch.tier}
          subtitle={`${ch.element} · ${ch.role} · ${ch.arcDisc} Arc Disc`}
          portraitUrl={ch.portraitUrl}
          fullArtUrl={ch.fullArtUrl}
          accentHex="#9333ea"
          backHref="/nte/tier-list"
          backLabel="← Back to NTE Tier List"
          specs={[
            { label: 'Tier Rating', value: `${ch.tier} Tier` },
            { label: 'Element', value: ch.element },
            { label: 'Combat Role', value: ch.role },
            { label: 'Arc Disc', value: ch.arcDisc },
          ]}
          overview={build.overview}
          ratings={build.ratings}
          strengths={build.strengths}
          weaponsTitle="Best Arc Disc Weapons"
          weapons={build.bestWeapons}
          weaponsCatalogHref="/nte/weapons-gear"
          weaponsCatalogLabel="All Arc Discs & Gear Sets →"
          gearTitle="Optimal Gear Sets & Stats"
          gearSets={build.gearSets}
          mainStatsBySlot={build.mainStatsBySlot}
          substatPriority={build.substatPriority}
          skillPriority={build.skillPriority}
          dupePriority={build.dupePriority}
          rotationSteps={build.rotationSteps}
          recommendedTeams={teamsToShow.map((team) => ({
            id: team.id,
            name: team.name,
            tag: team.reactionFocus,
            href: `/nte/teams#${team.id}`,
            summary: team.rotationSummary,
            members: team.memberSlugs
              .map((memberSlug) => {
                const member = charMap.get(memberSlug);
                if (!member) return null;
                return {
                  slug: member.slug,
                  name: member.name,
                  portraitUrl: member.portraitUrl,
                  href: `/nte/characters/${member.slug}`,
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null),
          }))}
          prevChar={prevEntry ? { name: prevEntry.name, href: `/nte/characters/${prevEntry.slug}` } : undefined}
          nextChar={nextEntry ? { name: nextEntry.name, href: `/nte/characters/${nextEntry.slug}` } : undefined}
        />
      </NteShell>
    </>
  );
}
