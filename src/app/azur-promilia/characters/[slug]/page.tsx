import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildGameCharacterBuildJsonLd,
  buildPageMetadata,
  truncateMetaTitle,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { CharacterBuildView } from '@/components/macro/CharacterBuildView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_TEAMS,
  getAzurPromiliaCharacterBuild,
} from '@/di/container';

export const revalidate = 300;

export function generateStaticParams() {
  return AZUR_PROMILIA_CHARACTERS.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ch = AZUR_PROMILIA_CHARACTERS.find((entry) => entry.slug === slug);
  if (!ch) {
    return buildPageMetadata({
      title: 'Character Not Found — Azur Promilia Wiki',
      description: 'Requested Azur Promilia character build page was not found.',
      path: `/azur-promilia/characters/${slug}`,
    });
  }
  const elementsLabel = ch.secondaryElement ? `${ch.element} / ${ch.secondaryElement}` : ch.element;
  return buildPageMetadata({
    title: truncateMetaTitle(`${ch.name} Best Build, Animas & Teams — Azur Promilia`, 60),
    description: `Complete ${ch.name} (${ch.tier}-tier ${elementsLabel} ${ch.role}) build guide: best Anima weapons, Sigil sets & Kibo pairings, skill order & teams.`,
    path: `/azur-promilia/characters/${ch.slug}`,
    ogImage: ch.portraitUrl,
    ogImageAlt: `${ch.name} Azur Promilia Build Guide`,
    type: 'article',
    keywords: [
      `Azur Promilia ${ch.name} build`,
      `${ch.name} best Anima`,
      `${ch.name} Kibo`,
      `${ch.name} team`,
    ],
  });
}

export default async function AzurPromiliaCharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = AZUR_PROMILIA_CHARACTERS.findIndex((entry) => entry.slug === slug);
  if (idx === -1) notFound();

  const ch = AZUR_PROMILIA_CHARACTERS[idx];
  const build = getAzurPromiliaCharacterBuild(ch.slug);
  if (!build) notFound();

  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((entry) => [entry.slug, entry]));
  const relatedTeams = AZUR_PROMILIA_TEAMS.filter(
    (t) =>
      t.mainSlug === ch.slug ||
      t.subSlug === ch.slug ||
      t.supportSlug === ch.slug ||
      t.substituteSlug === ch.slug,
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : AZUR_PROMILIA_TEAMS.slice(0, 2);

  const prevEntry = idx > 0 ? AZUR_PROMILIA_CHARACTERS[idx - 1] : undefined;
  const nextEntry = idx < AZUR_PROMILIA_CHARACTERS.length - 1 ? AZUR_PROMILIA_CHARACTERS[idx + 1] : undefined;
  const elementsLabel = ch.secondaryElement ? `${ch.element} / ${ch.secondaryElement}` : ch.element;

  const jsonLd = buildGameCharacterBuildJsonLd({
    gameName: 'Azur Promilia',
    wikiTitle: 'Azur Promilia Wiki',
    hubPath: '/azur-promilia',
    listPath: '/azur-promilia/characters',
    listLabel: 'Characters',
    path: `/azur-promilia/characters/${ch.slug}`,
    name: ch.name,
    headline: `${ch.name} Best Build, Animas, Kibos & Teams — Azur Promilia V1.0`,
    description: `Complete ${ch.name} (${ch.tier}-tier ${elementsLabel} ${ch.role}) build guide: best Anima weapons, Sigil sets & Kibo pairings, skill order & teams.`,
    imageUrl: ch.portraitUrl,
    tier: ch.tier,
    rarity: '5★',
    element: elementsLabel,
    role: ch.role,
    bestGearNote: build.bestAnimas[0]
      ? `Top recommended Anima is ${build.bestAnimas[0].name} paired with ${build.sigilAndKibo[0]?.name ?? 'role-matched Sigil sets'}.`
      : undefined,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="tier-list" breadcrumbLabel={ch.name}>
        <CharacterBuildView
          name={ch.name}
          tier={ch.tier}
          subtitle={`${elementsLabel} · ${ch.role} · ${ch.shortRole}`}
          portraitUrl={ch.portraitUrl}
          accentHex="#10b981"
          backHref="/azur-promilia/tier-list"
          backLabel="← Back to Azur Promilia Tier List"
          specs={[
            { label: 'Tier Rating', value: `${ch.tier} Tier` },
            { label: 'Element', value: elementsLabel },
            { label: 'Combat Role', value: ch.role },
            { label: 'Specialty', value: ch.shortRole },
          ]}
          overview={build.overview}
          ratings={build.ratings}
          strengths={build.strengths}
          weaponsTitle="Best Anima Weapons"
          weapons={build.bestAnimas}
          weaponsCatalogHref="/azur-promilia/anima-kibo"
          weaponsCatalogLabel="All Animas, Sigils & Kibos →"
          gearTitle="Optimal Sigils & Kibo Pairings"
          gearSets={build.sigilAndKibo}
          mainStatsBySlot={build.mainStatsBySlot}
          substatPriority={build.substatPriority}
          skillPriority={build.skillPriority}
          dupePriority={build.dupePriority}
          rotationSteps={build.rotationSteps}
          recommendedTeams={teamsToShow.map((team) => ({
            id: team.id,
            name: team.name,
            tag: `${team.elementFocus} · ${team.badge}`,
            href: `/azur-promilia/teams#${team.id}`,
            summary: `${team.summary} Kibo: ${team.kiboNote}`,
            members: [team.mainSlug, team.subSlug, team.supportSlug]
              .map((memberSlug) => {
                const member = charMap.get(memberSlug);
                if (!member) return null;
                return {
                  slug: member.slug,
                  name: member.name,
                  portraitUrl: member.portraitUrl,
                  href: `/azur-promilia/characters/${member.slug}`,
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null),
          }))}
          prevChar={prevEntry ? { name: prevEntry.name, href: `/azur-promilia/characters/${prevEntry.slug}` } : undefined}
          nextChar={nextEntry ? { name: nextEntry.name, href: `/azur-promilia/characters/${nextEntry.slug}` } : undefined}
        />
      </AzurPromiliaShell>
    </>
  );
}
