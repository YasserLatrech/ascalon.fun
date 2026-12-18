export type CanonicalTierKey =
  | 'SSS'
  | 'SS+'
  | 'SS'
  | 'S+'
  | 'S'
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'TBA';

export interface TierRankSpec {
  readonly canonical: CanonicalTierKey;
  readonly symbol: string;
  readonly label: string;
  readonly badgeClass: string;
  readonly rowTintClass: string;
  readonly textShadowClass: string;
}

const RANK_ALIAS_MAP: Record<string, CanonicalTierKey> = {
  SSS: 'SSS',
  EX: 'SSS',
  T0: 'SSS',
  'SS+': 'SS+',
  SS: 'SS',
  'S+': 'S+',
  S: 'S',
  'T0.5': 'S',
  A: 'A',
  T1: 'A',
  B: 'B',
  T2: 'B',
  C: 'C',
  D: 'D',
  TBA: 'TBA',
  UPCOMING: 'TBA',
};

export const TIER_RANK_SPECS: Record<CanonicalTierKey, TierRankSpec> = {
  SSS: {
    canonical: 'SSS',
    symbol: 'SSS',
    label: 'Tier 0',
    badgeClass:
      'bg-gradient-to-br from-[#ff3b9a] via-[#a855f7] to-[#06b6d4] text-white border-[#f5d0fe]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_12px_rgba(217,70,239,0.42)]',
    rowTintClass: 'bg-[#1a132c]',
    textShadowClass: '[text-shadow:0_1px_2px_rgba(12,4,28,0.88)]',
  },
  'SS+': {
    canonical: 'SS+',
    symbol: 'SS+',
    label: 'Tier 0.5',
    badgeClass:
      'bg-gradient-to-br from-[#f43f5e] via-[#d946ef] to-[#f59e0b] text-white border-[#fde68a]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_2px_10px_rgba(244,63,94,0.38)]',
    rowTintClass: 'bg-[#1d1326]',
    textShadowClass: '[text-shadow:0_1px_2px_rgba(20,4,24,0.85)]',
  },
  SS: {
    canonical: 'SS',
    symbol: 'SS',
    label: 'Tier 1',
    badgeClass:
      'bg-gradient-to-br from-[#ec4899] via-[#8b5cf6] to-[#0ea5e9] text-white border-[#e879f9]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_2px_10px_rgba(139,92,246,0.38)]',
    rowTintClass: 'bg-[#16152c]',
    textShadowClass: '[text-shadow:0_1px_2px_rgba(12,6,36,0.85)]',
  },
  'S+': {
    canonical: 'S+',
    symbol: 'S+',
    label: 'Tier 1.5',
    badgeClass:
      'bg-gradient-to-br from-[#fef08a] via-[#f59e0b] to-[#ea580c] text-[#1c0f02] border-[#fef9c3]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_2px_10px_rgba(245,158,11,0.38)]',
    rowTintClass: 'bg-[#1c1711]',
    textShadowClass: '[text-shadow:0_1px_0_rgba(255,255,255,0.4)]',
  },
  S: {
    canonical: 'S',
    symbol: 'S',
    label: 'Tier 2',
    badgeClass:
      'bg-gradient-to-br from-[#fef08a] via-[#f59e0b] to-[#d97706] text-[#1a0e00] border-[#fef9c3]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_2px_10px_rgba(245,158,11,0.34)]',
    rowTintClass: 'bg-[#191712]',
    textShadowClass: '[text-shadow:0_1px_0_rgba(255,255,255,0.38)]',
  },
  A: {
    canonical: 'A',
    symbol: 'A',
    label: 'Tier 3',
    badgeClass:
      'bg-gradient-to-br from-[#fb7185] via-[#dc2626] to-[#991b1b] text-white border-[#fecaca]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_9px_rgba(220,38,38,0.34)]',
    rowTintClass: 'bg-[#1b1218]',
    textShadowClass: '[text-shadow:0_1px_2px_rgba(40,4,10,0.85)]',
  },
  B: {
    canonical: 'B',
    symbol: 'B',
    label: 'Tier 4',
    badgeClass:
      'bg-gradient-to-br from-[#34d399] via-[#059669] to-[#047857] text-white border-[#a7f3d0]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_8px_rgba(16,185,129,0.28)]',
    rowTintClass: 'bg-[#101c1a]',
    textShadowClass: '[text-shadow:0_1px_2px_rgba(2,32,20,0.82)]',
  },
  C: {
    canonical: 'C',
    symbol: 'C',
    label: 'Tier 5',
    badgeClass:
      'bg-gradient-to-br from-[#60a5fa] via-[#2563eb] to-[#1e40af] text-white border-[#bfdbfe]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_8px_rgba(37,99,235,0.28)]',
    rowTintClass: 'bg-[#11192c]',
    textShadowClass: '[text-shadow:0_1px_2px_rgba(8,20,56,0.82)]',
  },
  D: {
    canonical: 'D',
    symbol: 'D',
    label: 'Tier 6',
    badgeClass:
      'bg-gradient-to-br from-[#64748b] via-[#475569] to-[#334155] text-[#f8fafc] border-[#94a3b8]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]',
    rowTintClass: 'bg-[#131926]',
    textShadowClass: '[text-shadow:0_1px_1px_rgba(15,23,42,0.75)]',
  },
  TBA: {
    canonical: 'TBA',
    symbol: 'TBA',
    label: 'Upcoming',
    badgeClass:
      'bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-[#cbd5e1] border-[#475569]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]',
    rowTintClass: 'bg-[#131a29]',
    textShadowClass: '',
  },
};

export function normalizeTierRankKey(raw: string): CanonicalTierKey | null {
  const clean = raw.trim().toUpperCase();
  return RANK_ALIAS_MAP[clean] ?? null;
}

export function isTierRankSymbol(raw: string): boolean {
  return normalizeTierRankKey(raw) !== null;
}

export function getTierRankSpec(raw: string): TierRankSpec {
  const key = normalizeTierRankKey(raw) ?? 'B';
  return TIER_RANK_SPECS[key];
}

export function getTierRowTintClass(raw: string): string {
  const key = normalizeTierRankKey(raw);
  return key ? TIER_RANK_SPECS[key].rowTintClass : 'bg-[#151e2e]';
}

export function buildStandardTierGroups<T extends string>(
  tiers: ReadonlyArray<T>
): Array<{ id: T; label: string }> {
  return tiers.map((t) => ({ id: t, label: t }));
}
