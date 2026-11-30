import React from 'react';
import Link from 'next/link';
import type { GameConfigEntity, CharacterEntity } from '../domain/schemas';
import { MobileWikiDrawer, type DrawerUnitSummary } from './micro/MobileWikiDrawer';
import { GlobalOmniSearch } from './micro/GlobalOmniSearch';
import { AdsterraSlot } from './micro/AnalyticsAndAds';
import { AscalonMark } from './micro/AscalonMark';

interface WikiShellProps {
  game: GameConfigEntity;
  topCharacters: CharacterEntity[];
  activeNav: 'portal' | 'tier-list' | 'reroll' | 'characters' | 'arcana';
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

export function WikiShell({
  game,
  topCharacters,
  activeNav,
  breadcrumbLabel,
  children,
}: WikiShellProps) {
  const navGroups = [
    {
      heading: 'RANKINGS & TIER LISTS',
      links: [
        { key: 'portal', label: 'Star Savior Wiki Top', href: '/starsavior', badge: '' },
        { key: 'tier-list', label: 'Strongest Character Tier List', href: '/starsavior/tier-list', badge: '' },
        { key: 'arcana', label: 'Strongest Arcana Tier List', href: '/starsavior/arcana', badge: '' },
        { key: 'pvp-tier', label: 'PvP Gauntlet Tier List', href: '/starsavior/guides/pvp-tier-list', badge: '' },
        { key: 'reroll', label: 'Reroll Tier List & Stopping Line', href: '/starsavior/reroll', badge: '' },
        { key: 'sr-chars', label: 'Recommended SR Characters', href: '/starsavior/guides/sr-characters', badge: '' },
        { key: 'sr-arcana', label: 'Recommended SR Arcana', href: '/starsavior/guides/sr-arcana', badge: '' },
      ],
    },
    {
      heading: 'STATIC DATABASE & TOOLS',
      links: [
        { key: 'characters', label: 'All 59 Characters List', href: '/starsavior/characters', badge: '' },
        { key: 'arcana-db', label: 'All 85 Arcana Cards List', href: '/starsavior/arcana#arcana-complete-database', badge: '' },
        { key: 'event-checker', label: 'Journey Event Choice Checker', href: '/starsavior/guides/event-choice-checker', badge: '' },
        { key: 'char-tier-maker', label: 'Character Tier Maker Tool', href: '/starsavior/guides/character-tier-maker', badge: '' },
      ],
    },
    {
      heading: 'STRATEGY GUIDES',
      links: [
        { key: 'gacha', label: 'Active Gacha & Pull Priority', href: '/starsavior#gacha-section', badge: '' },
        { key: 'journey', label: 'Rescue Journey Hard Guide', href: '/starsavior/guides/rescue-journey-guide', badge: '' },
        { key: 'operations', label: 'Cube Palace & Operations', href: '/starsavior/guides/cube-palace', badge: '' },
        { key: 'beginner', label: 'Beginner Early-Game Guide', href: '/starsavior/guides/beginner-progression', badge: '' },
        { key: 'codes', label: 'Active Coupon Codes List', href: '/starsavior/guides/promo-codes', badge: '' },
      ],
    },
  ];

  const quickTopNav = [
    { key: 'home', label: 'Home', count: '', href: '/' },
    { key: 'portal', label: 'Wiki Top', count: '', href: '/starsavior' },
    { key: 'tier-list', label: 'Tier List', count: '', href: '/starsavior/tier-list' },
    { key: 'reroll', label: 'Reroll', count: '', href: '/starsavior/reroll' },
    { key: 'characters', label: 'Characters', count: '59', href: '/starsavior/characters' },
    { key: 'arcana', label: 'Arcana', count: '85', href: '/starsavior/arcana' },
  ];

  const drawerTopUnits: DrawerUnitSummary[] = topCharacters.slice(0, 10).map((unit) => ({
    slug: unit.slug,
    name: unit.name,
    imageUrl: unit.imageUrl,
    element: unit.element,
    role: unit.role,
    tierLabel: unit.staticData?.appMediaTier || unit.overallTier,
  }));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-canvas)' }}>
      {/* Top AppMedia Dark Header (Responsive Desktop + Mobile) */}
      <header className="sticky top-0 z-50 border-b border-[#1e2636] bg-[#0e1117]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-2.5">
          {/* Brand Pair */}
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
            <Link prefetch={false}
              href="/"
              title="Ascalon.fun Home"
              className="flex shrink-0 items-center gap-2 border-r border-[#1e2636] pr-2 sm:pr-3"
            >
              <AscalonMark className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
              <div className="hidden md:block">
                <span className="text-[14px] sm:text-[15px] font-black tracking-wide text-white whitespace-nowrap">
                  ASCALON<span className="text-[#38bdf8]">.FUN</span>
                </span>
              </div>
            </Link>

            <Link prefetch={false} href="/starsavior" className="flex min-w-0 shrink-0 items-center gap-2">
              <img
                src={game.iconUrl}
                alt={game.name}
                width={36}
                height={36}
                className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-lg border border-[#3b4861] object-cover"
              />
              <div className="min-w-0">
                <span className="block text-[14px] sm:text-[15px] font-extrabold tracking-tight text-[#f8fafc] whitespace-nowrap">
                  {game.name} Wiki
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links (Clean spacious single-line pills) */}
          <nav className="hidden lg:flex shrink-0 items-center gap-1 xl:gap-1.5">
            {quickTopNav.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link prefetch={false}
                  key={item.key}
                  href={item.href}
                  className={`shrink-0 whitespace-nowrap rounded-lg border px-2.5 xl:px-3 py-1.5 text-[13px] font-bold transition-colors ${
                    isActive
                      ? 'border-[#3b82f6] bg-[#2563eb] text-white shadow-xs'
                      : 'border-transparent bg-transparent text-[#dbe7f7] hover:border-[#2c3a57] hover:bg-[#1a2234] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Global Omni-Search + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <GlobalOmniSearch />
            <MobileWikiDrawer
              navGroups={navGroups}
              activeNav={activeNav}
              elementsConfig={game.elementsConfig}
              topCharacters={drawerTopUnits}
            />
          </div>
        </div>

        {/* Mobile / Tablet Single-Line Horizontal Quick Nav Strip */}
        <nav
          aria-label="Star Savior Quick Navigation"
          className="no-scrollbar lg:hidden flex items-center justify-between gap-0.5 sm:gap-1 overflow-x-auto border-t border-[#1e2636] bg-[#0b0f19] px-1.5 sm:px-2.5 py-1.5"
        >
          {quickTopNav.map((item) => {
            const isActive = activeNav === item.key;
            const shortLabel = item.label === 'Wiki Top' ? 'Wiki' : item.label;
            return (
              <Link
                key={item.key}
                href={item.href}
                prefetch={false}
                className={`shrink-0 whitespace-nowrap rounded-md border px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-[13px] font-bold active:scale-95 transition-all ${
                  isActive
                    ? 'border-[#3b82f6] bg-[#2563eb] text-white shadow-xs'
                    : 'border-transparent bg-transparent text-[#c8d4e6] hover:text-white'
                }`}
              >
                <span className="sm:hidden">{shortLabel}</span>
                <span className="hidden sm:inline">
                  {item.count ? `${item.label} (${item.count})` : item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Breadcrumb Bar */}
      {breadcrumbLabel && (
        <div className="border-b border-[#1e2636] bg-[#11151e]">
          <div className="no-scrollbar mx-auto flex max-w-[1240px] items-center gap-1.5 overflow-x-auto whitespace-nowrap px-2.5 py-1 sm:px-3.5 text-[12.5px] text-[#b8c7dc]">
            <Link prefetch={false} href="/" className="shrink-0 font-bold text-[#c8d4e6] hover:text-white">
              Ascalon.fun
            </Link>
            <span className="shrink-0">›</span>
            <Link prefetch={false} href="/starsavior" className="shrink-0 font-semibold text-[#60a5fa] hover:underline">
              Star Savior Wiki
            </Link>
            <span className="shrink-0">›</span>
            <span className="truncate font-semibold text-[#f3f6fc]">{breadcrumbLabel}</span>
          </div>
        </div>
      )}

      {/* Main 2-Column AppMedia Layout (316px Left Menu + 1fr Article Column) */}
      <div
        className="wiki-layout-grid px-2 py-2 sm:px-3 sm:py-2.5"
        style={{
          maxWidth: '1240px',
          width: '100%',
          margin: '0 auto',
          flex: 1,
        }}
      >
        {/* Left Navigation Menu */}
        <aside
          className="wiki-sidebar"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          {navGroups.map((group) => (
            <div key={group.heading}>
              <div
                style={{
                  background: '#1c2333',
                  padding: '9px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: '#93c5fd',
                  borderBottom: '1px solid var(--border-subtle)',
                  borderLeft: '3px solid #3b82f6',
                }}
              >
                {group.heading}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {group.links.map((ln) => {
                  const active = activeNav === ln.key;
                  return (
                    <Link
                      key={ln.href}
                      href={ln.href}
                      prefetch={false}
                      style={{
                        padding: '10px 12px',
                        fontSize: '0.88rem',
                        fontWeight: active ? 700 : 500,
                        color: active ? '#60a5fa' : 'var(--text-primary)',
                        background: active ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                        borderBottom: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>{ln.label}</span>
                      {ln.badge && (
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: active ? '#93c5fd' : '#8fa2bf',
                          }}
                        >
                          {ln.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Attribute Filter Quick Links */}
          <div
            style={{
              background: '#1c2333',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#93c5fd',
              borderBottom: '1px solid var(--border-subtle)',
              borderLeft: '3px solid #eab308',
            }}
          >
            ATTRIBUTES & CLASSES
          </div>
          <div style={{ padding: '10px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px', borderBottom: '1px solid var(--border-subtle)' }}>
            {game.elementsConfig.map((el) => (
              <Link prefetch={false}
                key={el.key}
                href="/starsavior/characters"
                title={el.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '3px',
                  padding: '5px 2px',
                  borderRadius: '6px',
                  background: '#131822',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img src={el.iconUrl} alt={el.label} width={26} height={26} style={{ width: '26px', height: '26px', objectFit: 'contain' }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{el.label}</span>
              </Link>
            ))}
          </div>

          {/* Popular SS-Tier Characters Quick Access */}
          <div
            style={{
              background: '#1c2333',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#93c5fd',
              borderBottom: '1px solid var(--border-subtle)',
              borderLeft: '3px solid #f59e0b',
            }}
          >
            POPULAR SS-TIER UNITS
          </div>
          <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {topCharacters.slice(0, 10).map((unit) => (
              <Link prefetch={false}
                key={unit.slug}
                href={`/starsavior/characters/${unit.slug}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '6px 8px',
                  borderRadius: '6px',
                  background: '#131822',
                  border: '1px solid rgba(42, 50, 69, 0.5)',
                }}
              >
                <img
                  src={unit.imageUrl}
                  alt={unit.name}
                  width={42}
                  height={42}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    border: '1px solid var(--border-strong)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: '#f1f5f9',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {unit.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {unit.staticData?.attributeIconUrl && (
                      <img src={unit.staticData.attributeIconUrl} alt={unit.element} width={14} height={14} style={{ width: '14px', height: '14px' }} />
                    )}
                    <span>{unit.element} · {unit.role}</span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: 'rgba(239, 68, 68, 0.2)',
                    color: '#f87171',
                    border: '1px solid rgba(239, 68, 68, 0.4)',
                  }}
                >
                  {unit.staticData?.appMediaTier || unit.overallTier}
                </span>
              </Link>
            ))}
          </div>

          <div
            style={{
              background: '#1c2333',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#93c5fd',
              borderBottom: '1px solid var(--border-subtle)',
              borderTop: '1px solid var(--border-subtle)',
              borderLeft: '3px solid #38bdf8',
            }}
          >
            OTHER WIKIS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', borderBottom: '1px solid var(--border-subtle)' }}>
            <Link
              href="/arknights-endfield"
              prefetch={false}
              style={{
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: '#fde047',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              Arknights: Endfield Wiki →
            </Link>
            <Link
              href="/azur-promilia"
              prefetch={false}
              style={{
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: '#6ee7b7',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              Azur Promilia Wiki →
            </Link>
            <Link
              href="/silver-palace"
              prefetch={false}
              style={{
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: '#fcd34d',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              Silver Palace Wiki →
            </Link>
            <Link
              href="/ananta"
              prefetch={false}
              style={{
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: '#7dd3fc',
              }}
            >
              ANANTA Wiki →
            </Link>
          </div>

          <div style={{ padding: '5px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <AdsterraSlot variant="sidebar" />
            <AdsterraSlot variant="skyscraper" minViewportWidth={1024} />
          </div>
        </aside>

        {/* Main Content Column */}
        <main className="wiki-main" style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: 0 }}>
          <AdsterraSlot variant="leaderboard" />
          {children}
          <AdsterraSlot variant="midbanner" />
          <AdsterraSlot variant="native" />
          <AdsterraSlot variant="duo-box" />
        </main>
      </div>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--border-subtle)',
          background: '#0b0e14',
          padding: '20px 16px',
          marginTop: '32px',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AscalonMark size={26} className="h-[26px] w-[26px] shrink-0" />
            <span>
              <strong style={{ color: 'var(--text-secondary)' }}>Ascalon.fun</strong> — Star Savior Strategy Wiki &amp; Database.
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '14px', rowGap: '8px' }}>
            <Link prefetch={false} href="/">Ascalon Home</Link>
            <Link prefetch={false} href="/starsavior">Star Savior Wiki</Link>
            <Link prefetch={false} href="/starsavior/tier-list">Tier List</Link>
            <Link prefetch={false} href="/starsavior/reroll">Reroll Guide</Link>
            <Link prefetch={false} href="/starsavior/characters">Characters (59)</Link>
            <Link prefetch={false} href="/starsavior/arcana">Arcana (85)</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
