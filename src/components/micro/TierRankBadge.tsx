import React from 'react';
import { getTierRankSpec, isTierRankSymbol } from '@/domain/tier-ranks';

export type TierRankBadgeSize = 'xs' | 'sm' | 'md' | 'lg';

export interface TierRankBadgeProps {
  readonly tier: string;
  readonly size?: TierRankBadgeSize;
  readonly subLabel?: string;
  readonly className?: string;
}

const SIZE_CLASSES: Record<TierRankBadgeSize, string> = {
  xs: 'min-w-[26px] h-[18px] px-1.5 text-[10px] rounded-[4px]',
  sm: 'min-w-[36px] h-[22px] px-2 text-[11.5px] rounded-[5px]',
  md: 'min-w-[48px] h-[30px] px-2.5 text-[14.5px] rounded-[6px]',
  lg: 'min-w-[58px] h-[36px] px-3 text-[17px] rounded-[7px]',
};

/**
 * Single unified modernized tier badge micro-component shared across all Ascalon wikis.
 * Renders crisp metallic-glass rank crests for tier symbols (SSS–D / TBA) and compact
 * slate chips for non-tier utility labels.
 */
export function TierRankBadge({
  tier,
  size = 'md',
  subLabel,
  className = '',
}: TierRankBadgeProps) {
  const cleanLabel = tier.trim();
  const isRank = isTierRankSymbol(cleanLabel);
  const sizeCls = SIZE_CLASSES[size];

  if (!isRank) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-[5px] border border-[#334155] bg-[#162033] px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[#cbd5e1] leading-none ${className}`}
      >
        {cleanLabel}
      </span>
    );
  }

  const spec = getTierRankSpec(cleanLabel);
  const displayText =
    cleanLabel.toUpperCase() === 'UPCOMING' ? 'TBA' : cleanLabel.toUpperCase();

  const emblem = (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border font-black uppercase tracking-tight leading-none tabular-nums select-none ${spec.badgeClass} ${sizeCls} ${className}`}
      aria-label={`${displayText} Rank`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-white/35 via-white/10 to-transparent"
      />
      <span className={`relative z-10 ${spec.textShadowClass}`}>{displayText}</span>
    </span>
  );

  if (!subLabel) {
    return emblem;
  }

  return (
    <span className="inline-flex flex-col items-center justify-center gap-1">
      {emblem}
      <span className="text-[10.5px] font-bold tracking-wide text-[#cbd5e1] leading-none">
        {subLabel}
      </span>
    </span>
  );
}
