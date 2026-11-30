import React from 'react';
import Link from 'next/link';

export interface BuildWeaponRecommendation {
  readonly name: string;
  readonly rank: string;
  readonly stats: string;
  readonly reason: string;
}

export interface BuildGearRecommendation {
  readonly name: string;
  readonly pieces: string;
  readonly priorityStats: string;
  readonly note: string;
}

export interface BuildSkillPriorityItem {
  readonly name: string;
  readonly priority: string;
  readonly note: string;
}

export interface BuildDupePriorityItem {
  readonly level: string;
  readonly impact: string;
  readonly summary: string;
}

export interface BuildTeamMember {
  readonly slug: string;
  readonly name: string;
  readonly portraitUrl: string;
  readonly href: string;
}

export interface BuildRecommendedTeam {
  readonly id: string;
  readonly name: string;
  readonly tag: string;
  readonly href: string;
  readonly summary: string;
  readonly members: ReadonlyArray<BuildTeamMember>;
}

export interface CharacterBuildViewProps {
  readonly name: string;
  readonly tier: string;
  readonly subtitle: string;
  readonly portraitUrl: string;
  readonly fullArtUrl?: string;
  readonly accentHex: string;
  readonly backHref: string;
  readonly backLabel: string;
  readonly specs: ReadonlyArray<{ readonly label: string; readonly value: string }>;
  readonly overview: string;
  readonly weaponsTitle: string;
  readonly weapons: ReadonlyArray<BuildWeaponRecommendation>;
  readonly gearTitle: string;
  readonly gearSets: ReadonlyArray<BuildGearRecommendation>;
  readonly skillPriority: ReadonlyArray<BuildSkillPriorityItem>;
  readonly dupePriority: ReadonlyArray<BuildDupePriorityItem>;
  readonly rotationSteps: ReadonlyArray<string>;
  readonly recommendedTeams: ReadonlyArray<BuildRecommendedTeam>;
  readonly prevChar?: { readonly name: string; readonly href: string };
  readonly nextChar?: { readonly name: string; readonly href: string };
}

export function CharacterBuildView({
  name,
  tier,
  subtitle,
  portraitUrl,
  fullArtUrl,
  accentHex,
  backHref,
  backLabel,
  specs,
  overview,
  weaponsTitle,
  weapons,
  gearTitle,
  gearSets,
  skillPriority,
  dupePriority,
  rotationSteps,
  recommendedTeams,
  prevChar,
  nextChar,
}: CharacterBuildViewProps) {
  const heroArt = fullArtUrl || portraitUrl;

  return (
    <div className="space-y-3">
      {/* Top Character Build Header */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4">
        <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-4 items-start">
          <div className="overflow-hidden rounded-xl border border-[#2d3c5c] bg-[#0b111e] aspect-[4/5] md:aspect-auto md:h-[240px]">
            <img
              src={heroArt}
              alt={name}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-extrabold uppercase tracking-wide" style={{ color: accentHex }}>
                  {tier} Tier · Build &amp; Synergy Guide
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-white leading-tight mt-0.5">
                  {name} Build Guide
                </h1>
                <div className="text-xs sm:text-[13px] font-semibold text-[#9fb3d1] mt-0.5">
                  {subtitle}
                </div>
              </div>

              <Link
                prefetch={false}
                href={backHref}
                className="shrink-0 rounded-lg border border-[#2c3b59] bg-[#161f33] hover:bg-[#1e293b] px-3 py-1.5 text-xs font-bold text-[#93c5fd] hover:text-white transition-colors"
              >
                {backLabel.startsWith('←') ? backLabel : `← ${backLabel}`}
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-[#222d44] bg-[#0b111e] px-2.5 py-1.5"
                >
                  <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">{spec.label}</div>
                  <div className="truncate text-xs font-black text-white">{spec.value}</div>
                </div>
              ))}
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-[#dbe7f7]">{overview}</p>
          </div>
        </div>
      </section>

      {/* Weapons / Arc Discs / Loss Records / Anima Table */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5">
        <h2 className="text-sm sm:text-base font-black text-white">{weaponsTitle}</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#243049] text-[#9fb3d1]">
                <th className="py-2 pr-3 font-bold">Equipment</th>
                <th className="py-2 pr-3 font-bold">Priority</th>
                <th className="py-2 pr-3 font-bold">Core Stats</th>
                <th className="py-2 font-bold">Build Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e293b]">
              {weapons.map((w) => (
                <tr key={w.name}>
                  <td className="py-2 pr-3 font-black text-white whitespace-nowrap">{w.name}</td>
                  <td className="py-2 pr-3 font-bold text-amber-300 whitespace-nowrap">{w.rank}</td>
                  <td className="py-2 pr-3 text-[#93c5fd] whitespace-nowrap">{w.stats}</td>
                  <td className="py-2 text-[#cbd5e1]">{w.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Gear Sets & Substats */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5">
        <h2 className="text-sm sm:text-base font-black text-white">{gearTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {gearSets.map((g) => (
            <div key={g.name} className="rounded-lg border border-[#243049] bg-[#0b111e] p-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-black text-white">{g.name}</span>
                <span className="text-[11px] font-bold" style={{ color: accentHex }}>
                  {g.pieces}
                </span>
              </div>
              <div className="text-[11px] font-semibold text-amber-300">
                Substats: {g.priorityStats}
              </div>
              <p className="text-xs leading-relaxed text-[#cbd5e1]">{g.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skill Leveling & Awakening / Constellation Priority */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5">
          <h2 className="text-sm sm:text-base font-black text-white">Skill Leveling Priority</h2>
          <div className="divide-y divide-[#1e293b]">
            {skillPriority.map((sk) => (
              <div key={sk.name} className="py-2 first:pt-0 last:pb-0 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-white">{sk.name}</span>
                  <span className="text-[11px] font-bold text-emerald-300">{sk.priority}</span>
                </div>
                <p className="text-xs text-[#cbd5e1]">{sk.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5">
          <h2 className="text-sm sm:text-base font-black text-white">Upgrade / Dupe Breakpoints</h2>
          <div className="divide-y divide-[#1e293b]">
            {dupePriority.map((dp) => (
              <div key={dp.level} className="py-2 first:pt-0 last:pb-0 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-white">{dp.level}</span>
                  <span className="text-[11px] font-bold text-amber-300">{dp.impact}</span>
                </div>
                <p className="text-xs text-[#cbd5e1]">{dp.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Combat Rotation Steps */}
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2">
        <h2 className="text-sm sm:text-base font-black text-white">Combat Rotation &amp; Usage Tips</h2>
        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-[13px] text-[#dbe7f7]">
          {rotationSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Recommended Teams */}
      {recommendedTeams.length > 0 && (
        <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5">
          <h2 className="text-sm sm:text-base font-black text-white">Best Party Formations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {recommendedTeams.map((team) => (
              <div key={team.id} className="rounded-lg border border-[#243049] bg-[#0b111e] p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Link prefetch={false} href={team.href} className="text-xs font-black text-white hover:underline">
                    {team.name}
                  </Link>
                  <span className="text-[10.5px] font-bold" style={{ color: accentHex }}>
                    {team.tag}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {team.members.map((m) => (
                    <Link
                      key={`${team.id}-${m.slug}`}
                      prefetch={false}
                      href={m.href}
                      className="group overflow-hidden rounded border border-[#1e293b] hover:border-[#3b82f6] transition-colors"
                    >
                      <img
                        src={m.portraitUrl}
                        alt={m.name}
                        className="aspect-square w-full object-cover object-top"
                      />
                      <div className="truncate px-1 py-0.5 text-center text-[9.5px] font-bold text-[#cbd5e1] group-hover:text-white">
                        {m.name}
                      </div>
                    </Link>
                  ))}
                </div>
                <p className="text-[11px] leading-relaxed text-[#cbd5e1]">{team.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      {(prevChar || nextChar) && (
        <nav
          aria-label="Adjacent unit navigation"
          className="flex items-center justify-between gap-2 rounded-xl border border-[#243049] bg-[#111726] p-3"
        >
          {prevChar ? (
            <Link
              prefetch={false}
              href={prevChar.href}
              className="text-xs font-bold text-[#93c5fd] hover:text-white transition-colors"
            >
              ← {prevChar.name}
            </Link>
          ) : (
            <span />
          )}
          {nextChar ? (
            <Link
              prefetch={false}
              href={nextChar.href}
              className="text-xs font-bold text-[#93c5fd] hover:text-white transition-colors"
            >
              {nextChar.name} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
