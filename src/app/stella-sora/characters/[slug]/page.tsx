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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import { STELLA_SORA_CHARACTERS, STELLA_SORA_TEAMS, getStellaSoraCharacterBuild } from '@/di/container';

export const revalidate = 300;

export function generateStaticParams() {
  return STELLA_SORA_CHARACTERS.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ch = STELLA_SORA_CHARACTERS.find((entry) => entry.slug === slug);
  if (!ch) {
    return buildPageMetadata({
      title: 'Trekker Not Found — Stella Sora Wiki',
      description: 'Requested Stella Sora Trekker build page was not found.',
      path: `/stella-sora/characters/${slug}`,
    });
  }
  return buildPageMetadata({
    title: truncateMetaTitle(`${ch.name} Best Build, Discs & Teams — Stella Sora`, 60),
    description: `Complete ${ch.name} (${ch.tier}-tier ${ch.element} ${ch.role}) build guide for Stella Sora: best Loss Record discs, Emblem sets, potential priority & 3-Trekker teams.`,
    path: `/stella-sora/characters/${ch.slug}`,
    ogImage: ch.portraitUrl,
    ogImageAlt: `${ch.name} Stella Sora Build Guide`,
    type: 'article',
    keywords: [`Stella Sora ${ch.name} build`, `${ch.name} Loss Record`, `${ch.name} emblems`],
  });
}

export default async function StellaSoraCharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = STELLA_SORA_CHARACTERS.findIndex((entry) => entry.slug === slug);
  if (idx === -1) notFound();

  const ch = STELLA_SORA_CHARACTERS[idx];
  const build = getStellaSoraCharacterBuild(ch.slug);
  if (!build) notFound();

  const charMap = new Map(STELLA_SORA_CHARACTERS.map((entry) => [entry.slug, entry]));
  const relatedTeams = STELLA_SORA_TEAMS.filter(
    (t) =>
      t.mainSlug === ch.slug ||
      t.supportSlugs.includes(ch.slug) ||
      t.substituteSlug === ch.slug,
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : STELLA_SORA_TEAMS.slice(0, 2);

  const prevEntry = idx > 0 ? STELLA_SORA_CHARACTERS[idx - 1] : undefined;
  const nextEntry = idx < STELLA_SORA_CHARACTERS.length - 1 ? STELLA_SORA_CHARACTERS[idx + 1] : undefined;

  const jsonLd = buildGameCharacterBuildJsonLd({
    gameName: 'Stella Sora',
    wikiTitle: 'Stella Sora Wiki',
    hubPath: '/stella-sora',
    listPath: '/stella-sora/characters',
    listLabel: 'Trekkers',
    path: `/stella-sora/characters/${ch.slug}`,
    name: ch.name,
    headline: `${ch.name} Best Build, Loss Records & Teams — Stella Sora`,
    description: `Complete ${ch.name} (${ch.tier}-tier ${ch.element} ${ch.role}) build guide for Stella Sora: best Loss Record discs, Emblem sets, potential priority & 3-Trekker teams.`,
    imageUrl: ch.portraitUrl,
    tier: ch.tier,
    rarity: ch.rarity ?? '5★',
    element: ch.element,
    role: ch.role,
    bestGearNote: build.bestDiscs[0]
      ? `Top recommended Loss Record is ${build.bestDiscs[0].name} paired with ${build.emblemSets[0]?.name ?? 'role-matched Emblems'}.`
      : undefined,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="tier-list" breadcrumbLabel={ch.name}>
        <CharacterBuildView
          name={ch.name}
          tier={ch.tier}
          subtitle={`${ch.element} · ${ch.role} · ${ch.attackType}`}
          portraitUrl={ch.portraitUrl}
          accentHex="#e11d48"
          backHref="/stella-sora/tier-list"
          backLabel="← Back to Stella Sora Tier List"
          specs={[
            { label: 'Tier Rating', value: `${ch.tier} Tier` },
            { label: 'Element', value: ch.element },
            { label: 'Trekker Role', value: ch.role },
            { label: 'Attack Type', value: ch.attackType },
          ]}
          overview={build.overview}
          ratings={build.ratings}
          strengths={build.strengths}
          weaponsTitle="Best Loss Record Discs"
          weapons={build.bestDiscs}
          weaponsCatalogHref="/stella-sora/discs"
          weaponsCatalogLabel="All Loss Records & Emblems →"
          gearTitle="Optimal Emblem & Note Sets"
          gearSets={build.emblemSets}
          mainStatsBySlot={build.mainStatsBySlot}
          substatPriority={build.substatPriority}
          skillPriority={build.skillPriority}
          dupePriority={build.dupePriority}
          rotationSteps={build.rotationSteps}
          recommendedTeams={teamsToShow.map((team) => ({
            id: team.id,
            name: team.name,
            tag: `${team.elementFocus} Squad`,
            href: `/stella-sora/teams#${team.id}`,
            summary: team.buildNotes,
            members: [team.mainSlug, ...team.supportSlugs]
              .map((memberSlug) => {
                const member = charMap.get(memberSlug);
                if (!member) return null;
                return {
                  slug: member.slug,
                  name: member.name,
                  portraitUrl: member.portraitUrl,
                  href: `/stella-sora/characters/${member.slug}`,
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null),
          }))}
          prevChar={prevEntry ? { name: prevEntry.name, href: `/stella-sora/characters/${prevEntry.slug}` } : undefined}
          nextChar={nextEntry ? { name: nextEntry.name, href: `/stella-sora/characters/${nextEntry.slug}` } : undefined}
        />
      </StellaSoraShell>
    </>
  );
}
