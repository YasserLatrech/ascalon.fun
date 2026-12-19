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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_TEAMS,
  getSilverPalaceCharacterBuild,
} from '@/di/container';

export const revalidate = 300;

export function generateStaticParams() {
  return SILVER_PALACE_CHARACTERS.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ch = SILVER_PALACE_CHARACTERS.find((entry) => entry.slug === slug);
  if (!ch) {
    return buildPageMetadata({
      title: 'Character Not Found — Silver Palace Wiki',
      description: 'Requested Silver Palace character build page was not found.',
      path: `/silver-palace/characters/${slug}`,
    });
  }
  const displayTier =
    ch.betaTier === 'T0'
      ? 'SS'
      : ch.betaTier === 'T0.5'
      ? 'S'
      : ch.betaTier === 'TBA'
      ? 'TBA'
      : 'A';

  return buildPageMetadata({
    title: truncateMetaTitle(`${ch.name} Best Build, Motives & Teams — Silver Palace`, 60),
    description: `Complete ${ch.name} (${displayTier} ${ch.attribute} ${ch.combatStyle ?? ch.role}) Silver Palace build guide: best Motives, 4pc Implements, 5★ Epiphany, Catalysts, Psyches I–VI & full Method kit.`,
    path: `/silver-palace/characters/${ch.slug}`,
    ogImage: ch.fullArtUrl ?? ch.portraitUrl,
    ogImageAlt: `${ch.name} Silver Palace Build Guide`,
    type: 'article',
    keywords: [
      `Silver Palace ${ch.name} build`,
      `${ch.name} best Motive`,
      `${ch.name} Silver Palace team`,
    ],
  });
}

export default async function SilverPalaceCharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = SILVER_PALACE_CHARACTERS.findIndex((entry) => entry.slug === slug);
  if (idx === -1) notFound();

  const ch = SILVER_PALACE_CHARACTERS[idx];
  const build = getSilverPalaceCharacterBuild(ch.slug);
  if (!build) notFound();

  const charMap = new Map(SILVER_PALACE_CHARACTERS.map((entry) => [entry.slug, entry]));
  const relatedTeams = SILVER_PALACE_TEAMS.filter(
    (t) => t.memberSlugs.includes(ch.slug) || t.substituteSlug === ch.slug,
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : SILVER_PALACE_TEAMS.slice(0, 2);

  const prevEntry = idx > 0 ? SILVER_PALACE_CHARACTERS[idx - 1] : undefined;
  const nextEntry =
    idx < SILVER_PALACE_CHARACTERS.length - 1 ? SILVER_PALACE_CHARACTERS[idx + 1] : undefined;

  const displayTier =
    ch.betaTier === 'T0'
      ? 'SS'
      : ch.betaTier === 'T0.5'
      ? 'S'
      : ch.betaTier === 'TBA'
      ? 'Upcoming'
      : 'A';

  const jsonLd = buildGameCharacterBuildJsonLd({
    gameName: 'Silver Palace',
    wikiTitle: 'Silver Palace Wiki',
    hubPath: '/silver-palace',
    listPath: '/silver-palace/characters',
    listLabel: 'Characters',
    path: `/silver-palace/characters/${ch.slug}`,
    name: ch.name,
    headline: `${ch.name} Best Build, Motives, Implements & Skills — Silver Palace`,
    description: `Complete ${ch.name} (${displayTier} ${ch.attribute} ${ch.combatStyle ?? ch.role}) Silver Palace build guide: best Motives, 4pc Implements, 5★ Epiphany, Reactor Catalysts, Psyches I–VI & Method kits.`,
    imageUrl: ch.fullArtUrl ?? ch.portraitUrl ?? '/banners/games/silver-palace-wiki-hero.webp',
    tier: displayTier,
    rarity: ch.faction,
    element: ch.attribute,
    role: ch.combatStyle ?? ch.role,
    bestGearNote: build.bestWeapons[0]
      ? `Top recommended Motive is ${build.bestWeapons[0].name} paired with 4pc ${build.gearSets[0]?.name ?? 'Implements'} and ${build.epiphanies?.[0]?.name ?? 'matched Epiphany'}.`
      : undefined,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="characters" breadcrumbLabel={ch.name}>
        <CharacterBuildView
          name={ch.name}
          tier={displayTier}
          subtitle={`${ch.rarity ? `${ch.rarity} ` : ''}${ch.attribute} · ${ch.combatStyle ?? ch.role} · ${ch.faction}`}
          portraitUrl={ch.portraitUrl || '/banners/home/icons/portal_icon_087.webp'}
          fullArtUrl={ch.fullArtUrl}
          accentHex="#fbbf24"
          backHref="/silver-palace/tier-list"
          backLabel="← Back to Silver Palace Tier List"
          specs={[
            { label: 'Tier Rating', value: displayTier },
            ...(ch.rarity ? [{ label: 'Rarity', value: ch.rarity }] : []),
            { label: 'Reactor', value: ch.attribute, iconUrl: ch.attributeIconUrl },
            { label: 'Combat Style', value: ch.combatStyle ?? ch.role, iconUrl: ch.styleIconUrl },
            ...(ch.identity
              ? [{ label: 'Identity', value: ch.identity, iconUrl: ch.identityIconUrl }]
              : []),
            { label: 'Affiliation', value: ch.faction },
            ...(ch.title ? [{ label: 'Title', value: ch.title }] : []),
            ...(ch.weaponType ? [{ label: 'Armament', value: ch.weaponType }] : []),
            ...(ch.resourceMechanic ? [{ label: 'Resource', value: ch.resourceMechanic }] : []),
            ...(ch.maxStats ? [{ label: 'Lv.80 Base Stats', value: ch.maxStats }] : []),
            ...(ch.obtainMethod ? [{ label: 'Obtain Method', value: ch.obtainMethod }] : []),
            ...(ch.voiceActor ? [{ label: 'Voice Actor', value: ch.voiceActor }] : []),
          ]}
          overview={build.overview}
          ratings={build.ratings}
          strengths={build.strengths}
          weaponsTitle="Best Motive Weapons"
          weapons={build.bestWeapons}
          weaponsCatalogHref="/silver-palace/weapons-gear"
          weaponsCatalogLabel="All 54 Motives, 16 Implements & 29 Epiphanies →"
          gearTitle="Optimal 4-Piece Implement Sets"
          gearSets={build.gearSets}
          epiphaniesTitle="Recommended Epiphany (5★ Relic)"
          epiphanies={build.epiphanies}
          catalystsTitle="Recommended Reactor Catalysts"
          catalysts={build.catalysts}
          catalystNote={build.catalystNote}
          mainStatsBySlot={build.mainStatsBySlot}
          substatPriority={build.substatPriority}
          skillKitsTitle="Full Skill Kit & Method Upgrades"
          skillKits={build.skillKits}
          skillPriority={build.skillPriority}
          dupePriority={build.dupePriority}
          materialsTitle="Potential Break & Method Materials"
          materials={build.materials}
          teamReplacements={build.teamReplacements}
          rotationSteps={build.rotationSteps}
          recommendedTeams={teamsToShow.map((team) => ({
            id: team.id,
            name: team.name,
            tag: `${team.attributeFocus} · ${team.badge}`,
            href: `/silver-palace/teams#${team.id}`,
            summary: team.rotationSummary,
            members: team.memberSlugs
              .map((memberSlug) => {
                const member = charMap.get(memberSlug);
                if (!member) return null;
                return {
                  slug: member.slug,
                  name: member.name,
                  portraitUrl: member.portraitUrl || '/banners/home/icons/portal_icon_087.webp',
                  href: `/silver-palace/characters/${member.slug}`,
                };
              })
              .filter((m): m is NonNullable<typeof m> => m !== null),
          }))}
          prevChar={
            prevEntry
              ? { name: prevEntry.name, href: `/silver-palace/characters/${prevEntry.slug}` }
              : undefined
          }
          nextChar={
            nextEntry
              ? { name: nextEntry.name, href: `/silver-palace/characters/${nextEntry.slug}` }
              : undefined
          }
        />
      </SilverPalaceShell>
    </>
  );
}
