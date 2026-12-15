import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type SilverPalaceNavKey =
  | 'hub'
  | 'tier-list'
  | 'characters'
  | 'weapons-gear'
  | 'teams'
  | 'guides'
  | 'gacha-reroll'
  | 'combat-guide'
  | 'codes';

interface SilverPalaceShellProps {
  activeNav: SilverPalaceNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Hub', shortLabel: 'Hub', href: '/silver-palace' },
  { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: '/silver-palace/tier-list' },
  { key: 'characters', label: 'Characters', shortLabel: 'Chars', href: '/silver-palace/characters' },
  { key: 'weapons-gear', label: 'Motives', shortLabel: 'Gear', href: '/silver-palace/weapons-gear' },
  { key: 'teams', label: 'Teams', shortLabel: 'Teams', href: '/silver-palace/teams' },
  { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/silver-palace/guides' },
  { key: 'gacha-reroll', label: 'Gacha', shortLabel: 'Gacha', href: '/silver-palace/gacha-reroll' },
  { key: 'combat-guide', label: 'Combat', shortLabel: 'Combat', href: '/silver-palace/combat-guide' },
  { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: '/silver-palace/codes' },
];

export function SilverPalaceShell({
  activeNav,
  breadcrumbLabel,
  children,
}: SilverPalaceShellProps) {
  return (
    <GameWikiShell
      gameSlug="silver-palace"
      gameTitle="Silver Palace Wiki"
      hubHref="/silver-palace"
      iconUrl="/banners/home/icons/portal_icon_087.webp"
      sidebarTitle="SILVER PALACE WIKI"
      accentHex="#fbbf24"
      activePillClass="border-amber-400/80 bg-amber-400"
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={NAV_ITEMS}
      footerNote="Silver Palace Strategy Wiki & Tier List."
    >
      {children}
    </GameWikiShell>
  );
}
