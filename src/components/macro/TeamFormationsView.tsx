import React from 'react';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { GameHeaderBanner, type GameHeaderBannerProps } from '@/components/micro/GameHeaderBanner';
import { PortraitCard } from '@/components/micro/PortraitCard';

export interface TeamMemberCard {
  readonly slug: string;
  readonly name: string;
  readonly portraitUrl?: string;
  readonly href: string;
}

export interface TeamFormationEntry {
  readonly id: string;
  readonly name: string;
  readonly metaLabel: string;
  readonly metaClass?: string;
  readonly summary: string;
  readonly members: ReadonlyArray<TeamMemberCard>;
  readonly substitute?: {
    readonly name: string;
    readonly portraitUrl?: string;
    readonly note: string;
    readonly label?: string;
  };
}

export function TeamFormationsView({
  banner,
  teams,
}: {
  readonly banner: GameHeaderBannerProps;
  readonly teams: ReadonlyArray<TeamFormationEntry>;
}) {
  return (
    <div className="space-y-4">
      <GameHeaderBanner {...banner} />

      <div className="space-y-5">
        {teams.map((team) => (
          <section
            key={team.id}
            id={team.id}
            className="scroll-mt-24 space-y-2.5"
          >
            <AppMediaH2>{team.name}</AppMediaH2>

            <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c263b] pb-2">
                <span className={`text-xs font-bold ${team.metaClass || 'text-[#93c5fd]'}`}>
                  {team.metaLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-start gap-3">
                {team.members.map((ch) => (
                  <PortraitCard
                    key={ch.slug}
                    name={ch.name}
                    imageUrl={ch.portraitUrl}
                    href={ch.href}
                    size="appmedia"
                  />
                ))}
              </div>

              <p className="text-[13px] leading-[1.6] text-[#dbe7f7]">{team.summary}</p>

              {team.substitute && (
                <div className="flex items-center gap-2.5 rounded-none border border-[#232e47] bg-[#0b101b] p-2.5 text-xs text-[#cbd5e1]">
                  {team.substitute.portraitUrl && (
                    <img
                      src={team.substitute.portraitUrl}
                      alt={team.substitute.name}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 rounded-[2px] border border-[#334155] object-cover object-top shrink-0"
                    />
                  )}
                  <div>
                    <strong className={team.metaClass || 'text-amber-300'}>
                      {team.substitute.label || 'Flex Swap'}:{' '}
                    </strong>
                    <span>{team.substitute.note}</span>
                  </div>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <section className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2">
        <h2 className="text-[13.5px] font-black text-white">
          Squad Building &amp; Substitution Guidelines
        </h2>
        <ul className="space-y-1.5 text-[12.5px] text-[#cbd5e1] leading-relaxed">
          <li>
            • <strong className="text-white">Balance Carry, Amplifier &amp; Sustain:</strong> Pair
            one primary damage dealer with dedicated defense/damage multipliers and reliable
            survivability before slotting secondary flex units.
          </li>
          <li>
            • <strong className="text-white">Match Mechanics First:</strong> Swap in elemental
            breakers or debuff cleansers on boss stages rather than forcing raw stats off-element.
          </li>
          <li>
            • <strong className="text-white">F2P &amp; Flex Substitutions:</strong> When missing a
            featured banner unit, substitute the listed role-matched unit so skill rotations and
            team synergy stay intact.
          </li>
        </ul>
      </section>
    </div>
  );
}
