import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildGameCharacterBuildJsonLd,
  buildPageMetadata,
  truncateMetaTitle,
} from '@/application/seo.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import { CharacterBuildView } from '@/components/macro/CharacterBuildView';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_OPERATORS, ENDFIELD_TEAMS, getEndfieldOperatorBuild } from '@/di/container';

export const revalidate = 300;

export function generateStaticParams() {
  return ENDFIELD_OPERATORS.map((op) => ({ slug: op.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) : Promise<Metadata> {
  const { slug } = await params;
  const op = ENDFIELD_OPERATORS.find((entry) => entry.slug === slug);
  if (!op) {
    return buildPageMetadata({
      title: 'Operator Not Found — Arknights: Endfield Wiki',
      description: 'Requested Arknights: Endfield Operator build page was not found.',
      path: `/arknights-endfield/operators/${slug}`,
    });
  }
  return buildPageMetadata({
    title: truncateMetaTitle(`${op.name} Best Build, Weapons & Teams — Endfield`, 60),
    description: `Complete ${op.name} (${op.tier}-tier ${op.rarity} ${op.element} ${op.className}) build guide: best ${op.weapon}s, Talos-II gear sets, skill priority, Potential dupes & teams.`,
    path: `/arknights-endfield/operators/${op.slug}`,
    ogImage: op.portraitUrl,
    ogImageAlt: `${op.name} Endfield Build Guide`,
    type: 'article',
    keywords: [
      `Endfield ${op.name} build`,
      `${op.name} best weapon`,
      `${op.name} gear set`,
      `${op.name} team`,
    ],
  });
}

export default async function EndfieldOperatorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = ENDFIELD_OPERATORS.findIndex((entry) => entry.slug === slug);
  if (idx === -1) notFound();

  const op = ENDFIELD_OPERATORS[idx];
  const build = getEndfieldOperatorBuild(op.slug);
  if (!build) notFound();

  const opMap = new Map(ENDFIELD_OPERATORS.map((entry) => [entry.slug, entry]));
  const relatedTeams = ENDFIELD_TEAMS.filter(
    (t) => t.memberSlugs.includes(op.slug) || t.substituteSlug === op.slug,
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : ENDFIELD_TEAMS.slice(0, 2);

  const prevEntry = idx > 0 ? ENDFIELD_OPERATORS[idx - 1] : undefined;
  const nextEntry = idx < ENDFIELD_OPERATORS.length - 1 ? ENDFIELD_OPERATORS[idx + 1] : undefined;

  const jsonLd = buildGameCharacterBuildJsonLd({
    gameName: 'Arknights: Endfield',
    wikiTitle: 'Arknights: Endfield Wiki',
    hubPath: '/arknights-endfield',
    listPath: '/arknights-endfield/operators',
    listLabel: 'Operators',
    path: `/arknights-endfield/operators/${op.slug}`,
    name: op.name,
    headline: `${op.name} Best Build, Weapons & Teams — Arknights: Endfield ver1.7`,
    description: `Complete ${op.name} (${op.tier}-tier ${op.rarity} ${op.element} ${op.className}) build guide: best ${op.weapon}s, Talos-II gear sets, skill priority, Potential dupes & teams.`,
    imageUrl: op.portraitUrl,
    tier: op.tier,
    rarity: op.rarity,
    element: op.element,
    role: op.className,
    weapon: op.weapon,
    bestGearNote: build.bestWeapons[0]
      ? `Top recommended weapon is ${build.bestWeapons[0].name} paired with ${build.gearSets[0]?.name ?? 'role-matched Talos-II gear sets'}.`
      : undefined,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="tier-list" breadcrumbLabel={op.name}>
        <CharacterBuildView
          name={op.name}
          tier={op.tier}
          subtitle={`${op.rarity} · ${op.element} · ${op.className} · ${op.weapon}`}
          portraitUrl={op.portraitUrl}
          fullArtUrl={op.fullArtUrl}
          accentHex="#eab308"
          backHref="/arknights-endfield/tier-list"
          backLabel="← Back to Endfield Tier List"
          specs={[
            { label: 'Tier Rating', value: `${op.tier} (${op.rarity})` },
            { label: 'Element', value: op.element },
            { label: 'Class', value: op.className },
            { label: 'Weapon Type', value: op.weapon },
          ]}
          overview={build.overview}
          ratings={build.ratings}
          strengths={build.strengths}
          weaponsTitle={`Best ${op.weapon} Weapons`}
          weapons={build.bestWeapons}
          weaponsCatalogHref="/arknights-endfield/weapons-gear"
          weaponsCatalogLabel="All Weapons & Talos-II Gear →"
          gearTitle="Optimal Forged Gear Sets & Stats"
          gearSets={build.gearSets}
          mainStatsBySlot={build.mainStatsBySlot}
          substatPriority={build.substatPriority}
          skillPriority={build.skillPriority}
          dupePriority={build.dupePriority}
          rotationSteps={build.rotationSteps}
          recommendedTeams={teamsToShow.map((team) => ({
            id: team.id,
            name: team.name,
            tag: `${team.elementFocus} · ${team.badge}`,
            href: `/arknights-endfield/teams#${team.id}`,
            summary: team.rotationSummary,
            members: team.memberSlugs
              .map((memberSlug) => {
                const member = opMap.get(memberSlug);
                if (!member) return null;
                return {
                  slug: member.slug,
                  name: member.name,
                  portraitUrl: member.portraitUrl,
                  href: `/arknights-endfield/operators/${member.slug}`,
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null),
          }))}
          prevChar={prevEntry ? { name: prevEntry.name, href: `/arknights-endfield/operators/${prevEntry.slug}` } : undefined}
          nextChar={nextEntry ? { name: nextEntry.name, href: `/arknights-endfield/operators/${nextEntry.slug}` } : undefined}
        />
      </EndfieldShell>
    </>
  );
}
