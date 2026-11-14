import React from 'react';
import Link from 'next/link';
import type { SilverPalaceWikiDataset } from '@/domain/silver-palace.schemas';
import { SILVER_PALACE_PORTAL_FAQS } from '@/application/seo.service';
import { AppMediaH2, AppMediaH3 } from '@/components/micro/AppMediaHeadings';
import { LiveJstCountdown } from '@/components/micro/LiveJstCountdown';

interface SilverPalacePortalMacroProps {
  dataset: SilverPalaceWikiDataset;
}

export function SilverPalacePortalMacro({ dataset }: SilverPalacePortalMacroProps) {
  const { meta, characters, elements, roles, preRegTiers, mechanics, factions } = dataset;
  const elementColorMap = new Map(elements.map((e) => [e.key, e.accentHex]));

  const fiveStarCount = characters.filter((c) => c.rarity === '5-Star').length;
  const fourStarCount = characters.filter((c) => c.rarity === '4-Star').length;
  const unlockedMilestones = preRegTiers.filter((t) => t.achieved).length;

  return (
    <div className="space-y-5">
      {/* 1. Above-the-Fold Victorian Gaslamp Hero */}
      <section className="overflow-hidden rounded-xl border border-amber-500/35 bg-[#111520] shadow-lg">
        <div className="relative w-full aspect-[16/9] max-h-[340px] bg-[#090d16] overflow-hidden border-b border-[#252f44]">
          <img
            src={meta.heroBannerUrl}
            alt="Silver Palace Victorian Metropolis of Silvernia"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/45 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-5 sm:right-5 flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-black">
                <span className="rounded bg-amber-400 px-2 py-0.5 text-slate-950">
                  NEXT WIKI (#2) · PRE-LAUNCH
                </span>
                <span className="rounded border border-amber-400/50 bg-[#121620]/90 px-2 py-0.5 text-amber-200">
                  {meta.launchDateLabel} Global Release
                </span>
                <span className="rounded border border-slate-500/40 bg-[#121620]/90 px-2 py-0.5 text-slate-200">
                  {meta.engine}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow">
                Silver Palace Wiki — Release Countdown, Characters &amp; Pre-Launch Guide
              </h1>
            </div>
            <LiveJstCountdown
              targetIso={meta.launchIso}
              prefix="Launches in"
              className="border-amber-400/60 bg-[#0d111a]/95 text-amber-200"
            />
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Direct Answer Summary (GEO + Quick Clarity) */}
          <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#dbe7f7]">
            <strong className="text-white">Silver Palace</strong> is a free-to-play{' '}
            <strong className="text-amber-300">Victorian detective open-world action RPG</strong>{' '}
            developed by <strong className="text-white">{meta.developer}</strong> and published by{' '}
            <strong className="text-white">{meta.publisher}</strong>, releasing simultaneously worldwide on{' '}
            <time dateTime="2026-12-14" className="font-bold text-amber-300">
              {meta.launchDateLabel}
            </time>{' '}
            across PC (Official Launcher &amp; Epic Games Store), PlayStation 5, iOS, and Android. Every guide
            on this hub strictly tracks verified Dichotomy Closed Beta rosters, gacha ceilings, and AppMedia / Elementa
            pre-registration facts—with zero fabricated Day-1 numeric multipliers.
          </p>

          {/* 4 Instant Hub Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <Link
              href="/silver-palace/characters"
              className="rounded-lg border border-[#2a3449] bg-[#161c2a] hover:border-amber-400/70 p-3 transition-all active:scale-[0.98]"
            >
              <div className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                Verified CBT Roster
              </div>
              <div className="text-[15px] font-black text-white mt-0.5">
                All {characters.length} Characters →
              </div>
              <div className="text-[12px] text-[#b4c3d8] mt-0.5">
                {fiveStarCount} Five-Star · {fourStarCount} Four-Star · 7 Elements
              </div>
            </Link>

            <Link
              href="/silver-palace/combat-mechanics"
              className="rounded-lg border border-[#2a3449] bg-[#161c2a] hover:border-amber-400/70 p-3 transition-all active:scale-[0.98]"
            >
              <div className="text-[11px] font-black uppercase tracking-wider text-sky-300">
                Action &amp; Deduction
              </div>
              <div className="text-[15px] font-black text-white mt-0.5">
                Parry &amp; Mind Lens →
              </div>
              <div className="text-[12px] text-[#b4c3d8] mt-0.5">
                Yellow vs Red cues · Tactical Assault · Pegasus
              </div>
            </Link>

            <Link
              href="/silver-palace/reroll-pre-launch"
              className="rounded-lg border border-[#2a3449] bg-[#161c2a] hover:border-amber-400/70 p-3 transition-all active:scale-[0.98]"
            >
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
                20M+ Pre-Reg Tracker
              </div>
              <div className="text-[15px] font-black text-white mt-0.5">
                Gacha Pity &amp; PC Specs →
              </div>
              <div className="text-[12px] text-[#b4c3d8] mt-0.5">
                100-Pull Ceiling · GTX 1060 / iOS / Android
              </div>
            </Link>

            <a
              href="#prereg-tracker"
              className="rounded-lg border border-[#2a3449] bg-[#161c2a] hover:border-amber-400/70 p-3 transition-all active:scale-[0.98]"
            >
              <div className="text-[11px] font-black uppercase tracking-wider text-rose-300">
                Launch Checklists
              </div>
              <div className="text-[15px] font-black text-white mt-0.5">
                Pre-Reg ({unlockedMilestones}/{preRegTiers.length} Clear) ↓
              </div>
              <div className="text-[12px] text-[#b4c3d8] mt-0.5">
                Up to 20 Simulation Shots &amp; Free 4★
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Pre-Registration Rewards Tracker */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3.5">
        <AppMediaH2 id="prereg-tracker" badge={`${unlockedMilestones}/${preRegTiers.length} UNLOCKED`}>
          Global Pre-Registration Rewards &amp; Milestone Status
        </AppMediaH2>
        <p className="text-[13px] text-[#c8d4e6]">
          Pre-registration opened September 23, 2026 across the official site, App Store, and Google Play,
          surpassing <strong className="text-white">20,000,000 registrations</strong> by November 5, 2026.
        </p>

        <div className="overflow-x-auto rounded-lg border border-[#252f44]">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-[#182032] text-[11.5px] font-extrabold uppercase tracking-wider text-amber-200 border-b border-[#252f44]">
              <tr>
                <th className="px-3.5 py-2.5">Milestone</th>
                <th className="px-3.5 py-2.5">Launch Reward</th>
                <th className="px-3.5 py-2.5 hidden sm:table-cell">Utility</th>
                <th className="px-3.5 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e273a] bg-[#0e131e]">
              {preRegTiers.map((tier) => (
                <tr key={tier.id} className="hover:bg-[#141b2b] transition-colors">
                  <td className="px-3.5 py-2.5 font-bold text-white whitespace-nowrap">
                    {tier.milestoneLabel}
                  </td>
                  <td className="px-3.5 py-2.5 font-extrabold text-amber-300">
                    {tier.rewardName}
                  </td>
                  <td className="px-3.5 py-2.5 text-[#c8d4e6] hidden sm:table-cell">
                    {tier.rewardUsage}
                  </td>
                  <td className="px-3.5 py-2.5 text-right whitespace-nowrap">
                    {tier.achieved ? (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[11.5px] font-extrabold text-emerald-300">
                        ✓ Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded bg-slate-700/40 border border-slate-600/40 px-2 py-0.5 text-[11.5px] font-bold text-slate-300">
                        Queued
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Verified Playable CBT Characters Preview */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <AppMediaH2 id="cbt-roster" badge={`${characters.length} CONFIRMED`}>
            Confirmed Playable Characters (Dichotomy CBT Roster)
          </AppMediaH2>
          <Link
            href="/silver-palace/characters"
            className="rounded-lg border border-amber-400/50 bg-amber-500/15 hover:bg-amber-400 hover:text-slate-950 px-3 py-1.5 text-[12.5px] font-black text-amber-300 transition-colors"
          >
            Open Filterable Database →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {characters.slice(0, 9).map((char) => {
            const hex = elementColorMap.get(char.element) ?? '#94a3b8';
            return (
              <Link
                key={char.slug}
                href={`/silver-palace/characters/${char.slug}`}
                className="group rounded-lg border border-[#252f44] bg-[#0e131e] hover:border-amber-400/70 p-3 flex flex-col justify-between gap-2 transition-all active:scale-[0.99]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[11px] font-black ${
                        char.rarity === '5-Star'
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-[#1e293b] text-[#93c5fd] border border-[#3b82f6]/40'
                      }`}
                    >
                      {char.rarity}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-[#2a3449] bg-[#141a29] px-2 py-0.5 text-[11px] font-bold text-[#e2e8f0]">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: hex }} />
                      {char.element}
                    </span>
                  </div>
                  <div className="text-[15px] font-black text-white group-hover:text-amber-300 transition-colors">
                    {char.name}
                  </div>
                  <div className="text-[11.5px] font-semibold text-[#9fb3d1]">
                    {char.role} · {char.faction}
                  </div>
                  <p className="text-[12px] text-[#c8d4e6] line-clamp-2 leading-relaxed">
                    {char.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#1e273a] text-[11.5px]">
                  <span className="font-bold text-amber-300">{char.cbtTier}</span>
                  <span className="font-bold text-[#93c5fd] group-hover:underline">View Kit →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Combat Loop & Mind Lens Visual Guides */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/silver-palace/combat-mechanics"
          className="group overflow-hidden rounded-xl border border-[#243049] bg-[#111726] hover:border-amber-400/70 transition-all active:scale-[0.99]"
        >
          <div className="aspect-[16/9] overflow-hidden bg-[#090d16] border-b border-[#252f44]">
            <img
              src={meta.combatBannerUrl}
              alt="Silver Palace Yellow-Circle Parry and Break Execution Combat"
              className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
          <div className="p-4 space-y-1.5">
            <span className="rounded bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 text-[11px] font-extrabold text-sky-300">
              COMBAT SYSTEM GUIDE
            </span>
            <h2 className="text-[16px] font-black text-white group-hover:text-amber-300">
              4-Slot Free Switching, Parry Cues &amp; Executions →
            </h2>
            <p className="text-[12.5px] text-[#c8d4e6]">
              Master Yellow-Circle parries vs Red-Circle dodges, Tactical Assault switch attacks,
              and boss Break windows ({mechanics.length} core systems covered).
            </p>
          </div>
        </Link>

        <Link
          href="/silver-palace/reroll-pre-launch"
          className="group overflow-hidden rounded-xl border border-[#243049] bg-[#111726] hover:border-amber-400/70 transition-all active:scale-[0.99]"
        >
          <div className="aspect-[16/9] overflow-hidden bg-[#090d16] border-b border-[#252f44]">
            <img
              src={meta.investigationBannerUrl}
              alt="Silver Palace Mind Lens Deduction and Revelations Pre-Launch Guide"
              className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
          <div className="p-4 space-y-1.5">
            <span className="rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-[11px] font-extrabold text-amber-300">
              PRE-LAUNCH PREP &amp; GACHA
            </span>
            <h2 className="text-[16px] font-black text-white group-hover:text-amber-300">
              Revelations Pity Math, Mind Lens &amp; PC/Mobile Specs →
            </h2>
            <p className="text-[12.5px] text-[#c8d4e6]">
              Prepare storage (65 GB PC SSD), understand the 100-pull Character &amp; 80-pull Motive
              ceilings, and track Simulation Shot launch savings.
            </p>
          </div>
        </Link>
      </section>

      {/* 5. 7 Reactor Attributes & 5 Combat Roles */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-4">
        <AppMediaH2 id="attributes-roles" badge="7 ATTRIBUTES · 5 STYLES">
          Reactor Attributes &amp; Combat Style Synergy Matrix
        </AppMediaH2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <AppMediaH3>7 Reactor Attributes (Elemental Resonance)</AppMediaH3>
            <div className="divide-y divide-[#1e273a] rounded-lg border border-[#252f44] bg-[#0e131e]">
              {elements.map((el) => (
                <div key={el.key} className="p-3 flex items-start gap-2.5">
                  <span
                    className="mt-1 h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: el.accentHex }}
                  />
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-black text-white">
                      {el.key}{' '}
                      <span className="text-[12px] font-bold text-amber-300">
                        · {el.resonanceReaction}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#c8d4e6] mt-0.5">{el.effectSummary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <AppMediaH3>5 Combat Styles &amp; Squad Architecture</AppMediaH3>
            <div className="divide-y divide-[#1e273a] rounded-lg border border-[#252f44] bg-[#0e131e]">
              {roles.map((r) => (
                <div key={r.key} className="p-3">
                  <div className="text-[13.5px] font-black text-[#93c5fd]">
                    {r.key}{' '}
                    <span className="text-[12px] font-semibold text-white">· {r.combatFocus}</span>
                  </div>
                  <p className="text-[12px] text-[#c8d4e6] mt-0.5">{r.partyPriority}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Silvernia Factions & World Conflict */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3.5">
        <AppMediaH2 id="silvernia-factions" badge="WORLD LORE">
          Silvernia Power Struggle &amp; Major Factions
        </AppMediaH2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {factions.map((fac) => (
            <div
              key={fac.id}
              className="rounded-lg border border-[#252f44] bg-[#0e131e] p-3.5 space-y-1.5"
            >
              <div className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                {fac.stance}
              </div>
              <h3 className="text-[14.5px] font-black text-white">{fac.name}</h3>
              <p className="text-[12.5px] text-[#c8d4e6] leading-relaxed">{fac.summary}</p>
              <div className="pt-1.5 text-[11.5px] font-semibold text-[#93c5fd]">
                Key Figures: {fac.notableCharacters.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ Section matching JSON-LD */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
        <AppMediaH2 id="silver-palace-faq" badge="FAQ">
          Silver Palace Pre-Launch Frequently Asked Questions
        </AppMediaH2>
        <div className="divide-y divide-[#1e273a] rounded-lg border border-[#252f44] bg-[#0e131e]">
          {SILVER_PALACE_PORTAL_FAQS.map((item) => (
            <div key={item.q} className="p-3.5 space-y-1">
              <h3 className="text-[14px] font-black text-white">{item.q}</h3>
              <p className="text-[13px] text-[#c8d4e6] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
