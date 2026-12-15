import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type AnantaNavKey = 'hub' | 'characters' | 'weapons-gear' | 'teams' | 'guides' | 'gameplay' | 'pc-specs' | 'codes';

interface AnantaShellProps {
  activeNav: AnantaNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: '/ananta' },
  { key: 'characters', label: 'Characters', shortLabel: 'Chars', href: '/ananta/characters' },
  { key: 'weapons-gear', label: 'Gear & Loadouts', shortLabel: 'Gear', href: '/ananta/weapons-gear' },
  { key: 'teams', label: 'Teams', shortLabel: 'Teams', href: '/ananta/teams' },
  { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/ananta/guides' },
  { key: 'gameplay', label: 'Gameplay', shortLabel: 'Gameplay', href: '/ananta/gameplay' },
  { key: 'pc-specs', label: 'PC Specs', shortLabel: 'Specs', href: '/ananta/pc-specs' },
  { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: '/ananta/codes' },
];

export function AnantaShell({ activeNav, breadcrumbLabel, children }: AnantaShellProps) {
  return (
    <GameWikiShell
      gameSlug="ananta"
      gameTitle="ANANTA Wiki"
      hubHref="/ananta"
      iconUrl="/banners/home/icons/portal_icon_116.webp"
      sidebarTitle="ANANTA WIKI"
      accentHex="#38bdf8"
      activePillClass="border-sky-400/80 bg-[#38bdf8]"
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={NAV_ITEMS}
      footerNote="ANANTA Strategy Wiki & Character Roster."
    >
      {children}
    </GameWikiShell>
  );
}
