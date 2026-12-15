import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type AzurPromiliaNavKey =
  | 'hub'
  | 'tier-list'
  | 'characters'
  | 'reroll'
  | 'teams'
  | 'selectors'
  | 'anima-kibo'
  | 'guides'
  | 'gacha-kibo'
  | 'codes';

interface AzurPromiliaShellProps {
  activeNav: AzurPromiliaNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: '/azur-promilia' },
  { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: '/azur-promilia/tier-list' },
  { key: 'characters', label: 'Characters', shortLabel: 'Chars', href: '/azur-promilia/characters' },
  { key: 'reroll', label: 'Reroll', shortLabel: 'Reroll', href: '/azur-promilia/reroll' },
  { key: 'teams', label: 'Teams', shortLabel: 'Teams', href: '/azur-promilia/teams' },
  { key: 'selectors', label: 'Selectors', shortLabel: 'Selectors', href: '/azur-promilia/selectors' },
  { key: 'anima-kibo', label: 'Anima & Kibo', shortLabel: 'Anima', href: '/azur-promilia/anima-kibo' },
  { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/azur-promilia/guides' },
  { key: 'gacha-kibo', label: 'Gacha', shortLabel: 'Gacha', href: '/azur-promilia/gacha-kibo' },
  { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: '/azur-promilia/codes' },
];

export function AzurPromiliaShell({
  activeNav,
  breadcrumbLabel,
  children,
}: AzurPromiliaShellProps) {
  return (
    <GameWikiShell
      gameSlug="azur-promilia"
      gameTitle="Azur Promilia Wiki"
      hubHref="/azur-promilia"
      iconUrl="/banners/home/icons/portal_icon_080.webp"
      sidebarTitle="AZUR PROMILIA WIKI"
      accentHex="#34d399"
      activePillClass="border-emerald-400/80 bg-[#34d399]"
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={NAV_ITEMS}
      footerNote="Azur Promilia V1.0 Wiki & Tier List."
    >
      {children}
    </GameWikiShell>
  );
}
