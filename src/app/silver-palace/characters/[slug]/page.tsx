import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getAllSilverPalaceCharacterSlugs,
  getSilverPalaceCharacterBySlug,
  getSilverPalaceDataset,
} from '@/di/container';
import {
  buildSilverPalaceCharacterJsonLd,
  buildSilverPalaceCharacterMetadata,
} from '@/application/seo.service';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { AppMediaH2, AppMediaH3 } from '@/components/micro/AppMediaHeadings';
import { JsonLd } from '@/components/micro/JsonLd';

export const revalidate = 300;

export function generateStaticParams() {
  return getAllSilverPalaceCharacterSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const character = getSilverPalaceCharacterBySlug(slug);
  if (!character) {
    return {
      title: 'Character Not Found — Silver Palace Wiki',
      robots: { index: false, follow: false },
    };
  }
  return buildSilverPalaceCharacterMetadata(character);
}

export default async function SilverPalaceCharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dataset = getSilverPalaceDataset();
  const character = dataset.characters.find((c) => c.slug === slug);

  if (!character) {
    notFound();
  }

  const elementInfo = dataset.elements.find((e) => e.key === character.element);
  const roleInfo = dataset.roles.find((r) => r.key === character.role);
  const partners = dataset.characters.filter((c) =>
    character.synergyPartners.includes(c.slug)
  );

  return (
    <>
      <JsonLd data={buildSilverPalaceCharacterJsonLd(character)} />
      <SilverPalaceShell
        dataset={dataset}
        activeNav="characters"
        breadcrumbLabel={character.name}
      >
        <article className="space-y-5">
          {/* Header Dossier Card */}
          <section className="rounded-xl border border-amber-500/35 bg-[#111726] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-black">
              <span
                className={`rounded px-2 py-0.5 ${
                  character.rarity === '5-Star'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-[#1e293b] text-[#93c5fd] border border-[#3b82f6]/40'
                }`}
              >
                {character.rarity}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[#2a3449] bg-[#161c2a] px-2 py-0.5 text-white">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: elementInfo?.accentHex ?? '#94a3b8' }}
                />
                {character.element}
              </span>
              <span className="rounded border border-sky-500/40 bg-sky-500/15 px-2 py-0.5 text-sky-300">
                {character.role}
              </span>
              <span className="rounded border border-slate-600/50 bg-slate-800/70 px-2 py-0.5 text-slate-200">
                {character.archetype}
              </span>
              <span className="rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                {character.verifiedPhase}
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-black text-white">
                {character.name} — Silver Palace Dossier
              </h1>
              <div className="text-[13px] font-bold text-amber-300">
                {character.codenameOrTitle} · {character.faction}
              </div>
            </div>

            <p className="text-[13.5px] sm:text-[14px] text-[#dbe7f7] leading-relaxed">
              {character.summary}
            </p>

            {/* Quick Fact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3">
                <div className="text-[11px] font-bold uppercase text-[#9fb3d1]">
                  CBT Priority Verdict
                </div>
                <div className="text-[14px] font-black text-amber-300 mt-0.5">
                  {character.cbtTier}
                </div>
              </div>
              <div className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3">
                <div className="text-[11px] font-bold uppercase text-[#9fb3d1]">
                  Acquisition Method
                </div>
                <div className="text-[13px] font-bold text-white mt-0.5">
                  {character.acquisitionNote}
                </div>
              </div>
              <div className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3">
                <div className="text-[11px] font-bold uppercase text-[#9fb3d1]">
                  Resonance Reaction
                </div>
                <div className="text-[13px] font-bold text-sky-300 mt-0.5">
                  {elementInfo?.resonanceReaction}
                </div>
              </div>
            </div>
          </section>

          {/* Combat Loop & Tactical Guidance */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3.5">
            <AppMediaH2 id="combat-rotation" badge={character.role.toUpperCase()}>
              Combat Loop &amp; Party Execution Role
            </AppMediaH2>
            <p className="text-[13.5px] leading-relaxed text-[#dbe7f7]">
              {character.combatLoop}
            </p>
            {roleInfo && (
              <div className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3.5 space-y-1">
                <AppMediaH3>{roleInfo.key}: {roleInfo.combatFocus}</AppMediaH3>
                <p className="text-[12.5px] text-[#c8d4e6]">{roleInfo.partyPriority}</p>
              </div>
            )}
            <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3.5 py-2.5 text-[12px] font-medium text-amber-200">
              Pre-Launch Integrity Notice: Exact Level-cap numeric multipliers and Awakening
              constellation scaling will populate automatically once Silver Palace opens retail
              servers on December 14, 2026.
            </div>
          </section>

          {/* Recommended Synergy Partners */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
            <AppMediaH2 id="synergy-partners" badge={`${partners.length} TEAMMATES`}>
              Recommended CBT Squad Synergies
            </AppMediaH2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {partners.map((p) => (
                <Link
                  key={p.slug}
                  href={`/silver-palace/characters/${p.slug}`}
                  className="group rounded-lg border border-[#252f44] bg-[#0e131e] hover:border-amber-400/70 p-3 space-y-1 transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-amber-300">{p.rarity}</span>
                    <span className="text-sky-300">{p.element}</span>
                  </div>
                  <div className="text-[14px] font-black text-white group-hover:text-amber-300">
                    {p.name}
                  </div>
                  <div className="text-[11.5px] text-[#b4c3d8]">{p.role}</div>
                </Link>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/silver-palace/characters"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#161f33] hover:border-amber-400/60 px-3 py-1.5 text-[12.5px] font-bold text-[#e2e8f0]"
              >
                ← Back to All 14 Characters
              </Link>
            </div>
          </section>
        </article>
      </SilverPalaceShell>
    </>
  );
}
