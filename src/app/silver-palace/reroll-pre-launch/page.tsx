import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getSilverPalaceDataset } from '@/di/container';
import { buildPageMetadata, buildSilverPalaceHubJsonLd } from '@/application/seo.service';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { JsonLd } from '@/components/micro/JsonLd';

export const revalidate = 300;

const PAGE_TITLE = 'Silver Palace Gacha Pity, Pre-Reg Rewards & PC/Mobile Specs Guide';
const PAGE_DESC =
  'Prepare for Silver Palace global launch on Dec 14, 2026: Dichotomy CBT Revelations gacha pity (100-pull character / 80-pull Motive), Simulation Shots, 20M+ pre-reg rewards & full PC/PS5/Mobile specs.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: '/silver-palace/reroll-pre-launch',
  ogImage: '/banners/silver-palace/detective_investigation.webp',
  ogImageAlt: 'Silver Palace Gacha Pity and System Specifications Guide',
  type: 'article',
  keywords: [
    'Silver Palace gacha rates',
    'Silver Palace pity system',
    'Silver Palace Simulation Shots',
    'Silver Palace PC specs',
    'Silver Palace reroll preparation',
  ],
});

export default function SilverPalaceRerollPreLaunchPage() {
  const dataset = getSilverPalaceDataset();
  const { meta, preRegTiers, systemSpecs, characters } = dataset;
  const gacha = meta.gachaSummary;
  const priorityUnits = characters.filter((c) => c.cbtTier === 'Priority Target');

  return (
    <>
      <JsonLd
        data={buildSilverPalaceHubJsonLd({
          title: PAGE_TITLE,
          description: PAGE_DESC,
          path: '/silver-palace/reroll-pre-launch',
          breadcrumbLabel: 'Gacha Pity & Pre-Launch Specs',
          image: meta.investigationBannerUrl,
        })}
      />
      <SilverPalaceShell
        dataset={dataset}
        activeNav="reroll"
        breadcrumbLabel="Gacha Pity & System Specs"
      >
        <div className="space-y-5">
          {/* Header Dossier */}
          <section className="overflow-hidden rounded-xl border border-amber-500/35 bg-[#111726]">
            <div className="aspect-[16/9] max-h-[290px] overflow-hidden bg-[#090d16] border-b border-[#252f44]">
              <img
                src={meta.investigationBannerUrl}
                alt="Silver Palace Detective Study and Pre-Launch Economy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-black">
                <span className="rounded bg-amber-400 px-2 py-0.5 text-slate-950">
                  DAY-1 LAUNCH PREP
                </span>
                <span className="rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                  20M+ PRE-REG MILESTONE CLEAR
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white">
                Revelations Gacha Pity, Pre-Registration Rewards &amp; System Requirements
              </h1>
              <p className="text-[13.5px] text-[#dbe7f7] leading-relaxed">
                Everything verified ahead of Silver Palace’s{' '}
                <strong className="text-white">{meta.launchDateLabel}</strong> global release—banner
                ceilings, launch currencies (<strong className="text-amber-300">Ounce</strong> &amp;{' '}
                <strong className="text-amber-300">Simulation Shots</strong>), early CBT reroll
                standouts, and confirmed Unreal Engine 5 hardware baselines.
              </p>
            </div>
          </section>

          {/* Revelations Gacha Structure */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3.5">
            <AppMediaH2 id="revelations-pity" badge="CBT VERIFIED">
              {gacha.bannerName}
            </AppMediaH2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {[
                { label: 'Summon Currency', val: gacha.pullCurrency },
                { label: 'Base 5-Star Rate', val: gacha.baseFiveStarRate },
                { label: 'Consolidated 5-Star', val: gacha.consolidatedFiveStarRate },
                { label: 'Character Ceiling', val: gacha.characterHardPity },
                { label: '4-Star Guarantee', val: gacha.fourStarGuarantee },
                { label: 'Motive (Weapon) Pity', val: gacha.motiveBannerPity },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3 space-y-1"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9fb3d1]">
                    {stat.label}
                  </div>
                  <div className="text-[13.5px] font-bold text-white">{stat.val}</div>
                </div>
              ))}
            </div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3.5 py-2.5 text-[12px] text-amber-200">
              {gacha.disclaimer}
            </p>
          </section>

          {/* Early Priority Candidates to Watch */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
            <AppMediaH2 id="cbt-watch-targets" badge={`${priorityUnits.length} KEY UNITS`}>
              High-Priority CBT Units to Watch at Global Launch
            </AppMediaH2>
            <p className="text-[13px] text-[#c8d4e6]">
              Rather than fabricating premature Day-1 tier scores, here are the highest-utility
              archetypes identified in Dichotomy testing so you can plan your starter squad shape
              around guaranteed protagonist <strong className="text-white">Detective</strong>:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {priorityUnits.map((unit) => (
                <Link
                  key={unit.slug}
                  href={`/silver-palace/characters/${unit.slug}`}
                  className="rounded-lg border border-[#252f44] bg-[#0e131e] hover:border-amber-400/60 p-3 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-[14.5px] font-black text-white">{unit.name}</div>
                    <div className="text-[12px] font-bold text-sky-300">
                      {unit.rarity} · {unit.element} · {unit.role}
                    </div>
                    <p className="text-[12px] text-[#c8d4e6] line-clamp-2">{unit.summary}</p>
                  </div>
                  <span className="rounded bg-amber-400/20 border border-amber-400/40 px-2 py-0.5 text-[11px] font-extrabold text-amber-300 shrink-0">
                    Inspect →
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Pre-Registration Rewards Summary */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
            <AppMediaH2 id="prereg-summary" badge="6 MILESTONES">
              Launch Mail &amp; Pre-Registration Milestone Checklist
            </AppMediaH2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {preRegTiers.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold text-[#9fb3d1]">{tier.milestoneLabel}</div>
                    <div className="text-[14px] font-black text-amber-300">{tier.rewardName}</div>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-extrabold shrink-0 ${
                      tier.achieved
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-700/40 text-slate-300 border border-slate-600/40'
                    }`}
                  >
                    {tier.achieved ? 'Unlocked' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Hardware System Specs */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
            <AppMediaH2 id="system-specs" badge="PC · PS5 · MOBILE">
              Official System Requirements (Unreal Engine 5)
            </AppMediaH2>
            <div className="overflow-x-auto rounded-lg border border-[#252f44]">
              <table className="w-full text-left text-[12.5px]">
                <thead className="bg-[#182032] text-[11px] font-extrabold uppercase tracking-wider text-amber-200 border-b border-[#252f44]">
                  <tr>
                    <th className="px-3 py-2.5">Platform</th>
                    <th className="px-3 py-2.5">OS</th>
                    <th className="px-3 py-2.5">CPU / SoC</th>
                    <th className="px-3 py-2.5">GPU</th>
                    <th className="px-3 py-2.5">RAM</th>
                    <th className="px-3 py-2.5">Storage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e273a] bg-[#0e131e]">
                  {systemSpecs.map((spec) => (
                    <tr key={spec.platform} className="hover:bg-[#141b2b]">
                      <td className="px-3 py-2.5 font-black text-amber-300 whitespace-nowrap">
                        {spec.platform}
                      </td>
                      <td className="px-3 py-2.5 text-white">{spec.os}</td>
                      <td className="px-3 py-2.5 text-[#dbe7f7]">{spec.processor}</td>
                      <td className="px-3 py-2.5 text-[#dbe7f7]">{spec.graphics}</td>
                      <td className="px-3 py-2.5 text-white whitespace-nowrap">{spec.memory}</td>
                      <td className="px-3 py-2.5 text-[#c8d4e6]">{spec.storage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </SilverPalaceShell>
    </>
  );
}
