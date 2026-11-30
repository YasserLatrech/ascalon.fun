import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type SilverPalaceNavKey = 'hub' | 'tier-list' | 'characters' | 'gacha-reroll' | 'combat-guide';

interface SilverPalaceShellProps {
  activeNav: SilverPalaceNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: '/silver-palace' },
  { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: '/silver-palace/tier-list' },
  { key: 'characters', label: 'Characters', shortLabel: 'Chars', href: '/silver-palace/characters' },
  { key: 'gacha-reroll', label: 'Gacha & Pity', shortLabel: 'Gacha', href: '/silver-palace/gacha-reroll' },
  { key: 'combat-guide', label: 'Combat Guide', shortLabel: 'Combat', href: '/silver-palace/combat-guide' },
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
