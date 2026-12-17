import React from 'react';
import { GameWikiShell, type WikiShellNavItem } from '@/components/GameWikiShell';
import type { GachaWikiGameMeta } from '@/domain/gacha-wiki';

export type StandardWikiNavKey =
  | 'hub'
  | 'tier-list'
  | 'characters'
  | 'reroll'
  | 'teams'
  | 'codes';

interface StandardWikiShellProps {
  readonly game: GachaWikiGameMeta;
  readonly activeNav: StandardWikiNavKey;
  readonly breadcrumbLabel?: string;
  readonly children: React.ReactNode;
}

export function StandardWikiShell({
  game,
  activeNav,
  breadcrumbLabel,
  children,
}: StandardWikiShellProps) {
  const basePath = `/${game.slug}`;
  const navItems: ReadonlyArray<WikiShellNavItem> = [
    { key: 'home', label: 'Home', shortLabel: 'Home', href: '/' },
    { key: 'hub', label: 'Overview', shortLabel: 'Hub', href: basePath },
    { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier List', href: `${basePath}/tier-list` },
    {
      key: 'characters',
      label: game.unitPluralLabel,
      shortLabel: game.unitPluralLabel,
      href: `${basePath}/characters`,
    },
    { key: 'reroll', label: 'Reroll & Gacha', shortLabel: 'Reroll', href: `${basePath}/reroll` },
    { key: 'teams', label: 'Best Teams', shortLabel: 'Teams', href: `${basePath}/teams` },
    { key: 'codes', label: 'Codes', shortLabel: 'Codes', href: `${basePath}/codes` },
  ];

  return (
    <GameWikiShell
      gameSlug={game.slug}
      gameTitle={`${game.name} Wiki`}
      hubHref={basePath}
      iconUrl={game.iconUrl}
      sidebarTitle={`${game.shortName.toUpperCase()} WIKI`}
      accentHex={game.accentHex}
      activePillClass={game.activePillClass}
      activeTextHex={game.activeTextHex ?? '#020617'}
      activeNav={activeNav}
      breadcrumbLabel={breadcrumbLabel}
      navItems={navItems}
      guidesHref={`${basePath}/tier-list`}
      guidesLabel={`${game.shortName} Tier List & Guides`}
      footerNote={game.footerNote}
    >
      {children}
    </GameWikiShell>
  );
}
