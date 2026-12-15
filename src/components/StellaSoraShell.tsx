import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';

export type StellaSoraNavKey = 'hub' | 'tier-list' | 'characters' | 'reroll' | 'teams' | 'discs' | 'guides' | 'codes';

interface StellaSoraShellProps {
  activeNav: StellaSoraNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<WikiShellNavItem> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
  { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: '/stella-sora' },
  { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: '/stella-sora/tier-list' },
  { key: 'characters', label: 'Trekkers', shortLabel: 'Chars', href: '/stella-sora/characters' },
  { key: 'reroll', label: 'Reroll', shortLabel: 'Reroll', href: '/stella-sora/reroll' },
  { key: 'teams', label: 'Teams', shortLabel: 'Teams', href: '/stella-sora/teams' },
  { key: 'discs', label: 'Loss Records', shortLabel: 'Discs', href: '/stella-sora/discs' },
  { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/stella-sora/guides' },
  { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: '/stella-sora/codes' },
];

export function StellaSoraShell({ activeNav, breadcrumbLabel, children }: StellaSoraShellProps) {
  return (
    <GameWikiShell
      gameSlug="stella-sora"
      gameTitle="Stella Sora Wiki"
      hubHref="/stella-sora"
      iconUrl="/banners/home/icons/portal_icon_041.webp"
      sidebarTitle="STELLA SORA WIKI"
      accentHex="#fb7185"
      activePillClass="border-rose-300/80 bg-[#fb7185]"
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={NAV_ITEMS}
      footerNote="Stella Sora Strategy Wiki & Trekker Tier List."
    >
      {children}
    </GameWikiShell>
  );
}
