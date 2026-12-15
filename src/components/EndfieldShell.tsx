import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type EndfieldNavKey = 'hub' | 'tier-list' | 'operators' | 'reroll' | 'teams' | 'weapons-gear' | 'guides' | 'codes' | 'aic-factory';

interface EndfieldShellProps {
  activeNav: EndfieldNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: '/arknights-endfield' },
  { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: '/arknights-endfield/tier-list' },
  { key: 'operators', label: 'Operators', shortLabel: 'Chars', href: '/arknights-endfield/operators' },
  { key: 'reroll', label: 'Reroll', shortLabel: 'Reroll', href: '/arknights-endfield/reroll' },
  { key: 'teams', label: 'Teams', shortLabel: 'Teams', href: '/arknights-endfield/teams' },
  { key: 'weapons-gear', label: 'Weapons & Gear', shortLabel: 'Gear', href: '/arknights-endfield/weapons-gear' },
  { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/arknights-endfield/guides' },
  { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: '/arknights-endfield/codes' },
  { key: 'aic-factory', label: 'AIC Factory', shortLabel: 'AIC', href: '/arknights-endfield/aic-factory' },
];

export function EndfieldShell({ activeNav, breadcrumbLabel, children }: EndfieldShellProps) {
  return (
    <GameWikiShell
      gameSlug="arknights-endfield"
      gameTitle="Arknights: Endfield"
      hubHref="/arknights-endfield"
      iconUrl="/banners/home/icons/portal_icon_012.jpeg"
      sidebarTitle="ENDFIELD WIKI"
      accentHex="#eab308"
      activePillClass="border-yellow-400/80 bg-[#eab308]"
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={NAV_ITEMS}
      footerNote="Arknights: Endfield Wiki & Operator Tier List."
    >
      {children}
    </GameWikiShell>
  );
}
