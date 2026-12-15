import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type NteNavKey = 'hub' | 'tier-list' | 'characters' | 'reroll' | 'teams' | 'weapons-gear' | 'guides' | 'codes';

interface NteShellProps {
  activeNav: NteNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: '/nte' },
  { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: '/nte/tier-list' },
  { key: 'characters', label: 'Characters', shortLabel: 'Chars', href: '/nte/characters' },
  { key: 'reroll', label: 'Reroll', shortLabel: 'Reroll', href: '/nte/reroll' },
  { key: 'teams', label: 'Teams', shortLabel: 'Teams', href: '/nte/teams' },
  { key: 'weapons-gear', label: 'Weapons & Gear', shortLabel: 'Gear', href: '/nte/weapons-gear' },
  { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/nte/guides' },
  { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: '/nte/codes' },
];

export function NteShell({ activeNav, breadcrumbLabel, children }: NteShellProps) {
  return (
    <GameWikiShell
      gameSlug="nte"
      gameTitle="NTE Wiki"
      hubHref="/nte"
      iconUrl="/banners/home/icons/portal_icon_037.webp"
      sidebarTitle="NTE WIKI"
      accentHex="#c084fc"
      activePillClass="border-purple-300/80 bg-[#c084fc]"
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={NAV_ITEMS}
      footerNote="NTE (Neverness to Everness) Strategy Wiki & Esper Tier List."
    >
      {children}
    </GameWikiShell>
  );
}
