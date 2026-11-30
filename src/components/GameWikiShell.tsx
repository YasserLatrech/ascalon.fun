import React from 'react';
import Link from 'next/link';
import { AscalonMark } from '@/components/micro/AscalonMark';
import { GlobalOmniSearch } from '@/components/micro/GlobalOmniSearch';
import { AdsterraSlot } from '@/components/micro/AnalyticsAndAds';

export interface WikiShellNavItem {
  readonly key: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly href: string;
}

export interface GameWikiShellProps {
  readonly gameSlug: string;
  readonly gameTitle: string;
  readonly hubHref: string;
  readonly iconUrl: string;
  readonly sidebarTitle: string;
  readonly accentHex: string;
  readonly activePillClass: string;
  readonly activeTextHex?: string;
  readonly activeNav: string;
  readonly breadcrumbLabel?: string;
  readonly navItems: ReadonlyArray<WikiShellNavItem>;
  readonly footerNote: string;
  readonly children: React.ReactNode;
}

const LIVE_WIKI_DIRECTORY: ReadonlyArray<{
  readonly slug: string;
  readonly label: string;
  readonly href: string;
  readonly color: string;
}> = [
  { slug: 'starsavior', label: 'Star Savior Wiki', href: '/starsavior', color: '#93c5fd' },
  { slug: 'arknights-endfield', label: 'Arknights: Endfield', href: '/arknights-endfield', color: '#fde047' },
  { slug: 'azur-promilia', label: 'Azur Promilia', href: '/azur-promilia', color: '#6ee7b7' },
  { slug: 'nte', label: 'NTE (Neverness to Everness)', href: '/nte', color: '#c084fc' },
  { slug: 'stella-sora', label: 'Stella Sora', href: '/stella-sora', color: '#fda4af' },
  { slug: 'silver-palace', label: 'Silver Palace', href: '/silver-palace', color: '#fcd34d' },
  { slug: 'ananta', label: 'ANANTA', href: '/ananta', color: '#7dd3fc' },
];

export function GameWikiShell({
  gameSlug,
  gameTitle,
  hubHref,
  iconUrl,
  sidebarTitle,
  accentHex,
  activePillClass,
  activeTextHex = '#020617',
  activeNav,
  breadcrumbLabel,
  navItems,
  footerNote,
  children,
}: GameWikiShellProps) {
  const otherWikis = LIVE_WIKI_DIRECTORY.filter((w) => w.slug !== gameSlug);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-canvas)' }}>
      <header className="sticky top-0 z-50 border-b border-[#1e2636] bg-[#0e1117]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 sm:gap-3 px-2.5 py-1.5 sm:px-3.5 sm:py-2">
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
            <Link
              prefetch={false}
              href="/"
              title="Ascalon.fun Home"
              className="flex shrink-0 items-center gap-2 border-r border-[#1e2636] pr-2 sm:pr-3"
            >
              <AscalonMark className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
              <span className="hidden md:inline text-[14px] sm:text-[15px] font-black tracking-wide text-white whitespace-nowrap">
                ASCALON<span className="text-[#38bdf8]">.FUN</span>
              </span>
            </Link>

            <Link prefetch={false} href={hubHref} className="flex min-w-0 shrink-0 items-center gap-2">
              <img
                src={iconUrl}
                alt={gameTitle}
                width={36}
                height={36}
                style={{ borderColor: `${accentHex}99` }}
                className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-lg border object-cover"
              />
              <span className="block max-w-[140px] sm:max-w-none truncate text-[14px] sm:text-[15px] font-extrabold tracking-tight text-[#f8fafc] whitespace-nowrap">
                {gameTitle}
              </span>
            </Link>
          </div>

          <nav className="no-scrollbar hidden lg:flex min-w-0 items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  prefetch={false}
                  key={item.key}
                  href={item.href}
                  style={isActive ? { color: activeTextHex } : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-lg border px-2 xl:px-2.5 py-1.5 text-[12.5px] font-bold transition-colors ${
                    isActive
                      ? `${activePillClass} font-black`
                      : 'border-transparent text-[#dbe7f7] hover:border-[#2c3a57] hover:bg-[#1a2234] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <GlobalOmniSearch />
          </div>
        </div>

        <nav
          aria-label={`${gameTitle} Quick Navigation`}
          className="no-scrollbar lg:hidden flex items-center justify-between gap-1 overflow-x-auto border-t border-[#1e2636] bg-[#0b0f19] px-2 sm:px-3 py-1.5"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                prefetch={false}
                style={isActive ? { color: activeTextHex } : undefined}
                className={`shrink-0 whitespace-nowrap rounded-md border px-2 sm:px-3 py-1 text-[11.5px] sm:text-[13px] font-bold transition-all ${
                  isActive
                    ? `${activePillClass} font-black`
                    : 'border-transparent bg-transparent text-[#c8d4e6] hover:text-white'
                }`}
              >
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      {breadcrumbLabel && (
        <div className="border-b border-[#1e2636] bg-[#11151e]">
          <div className="no-scrollbar mx-auto flex max-w-[1240px] items-center gap-1.5 overflow-x-auto whitespace-nowrap px-2.5 py-1 sm:px-3.5 text-[12.5px] text-[#b8c7dc]">
            <Link prefetch={false} href="/" className="shrink-0 font-bold text-[#c8d4e6] hover:text-white">
              Ascalon.fun
            </Link>
            <span className="shrink-0">›</span>
            <Link prefetch={false} href={hubHref} style={{ color: accentHex }} className="shrink-0 font-semibold hover:underline">
              {gameTitle}
            </Link>
            <span className="shrink-0">›</span>
            <span className="truncate font-semibold text-[#f3f6fc]">{breadcrumbLabel}</span>
          </div>
        </div>
      )}

      <div
        className="wiki-layout-grid px-2 py-2 sm:px-3 sm:py-2.5"
        style={{
          maxWidth: '1240px',
          width: '100%',
          margin: '0 auto',
          flex: 1,
        }}
      >
        <aside
          className="wiki-sidebar"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: '#1c2333',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: accentHex,
              borderBottom: '1px solid var(--border-subtle)',
              borderLeft: `3px solid ${accentHex}`,
            }}
          >
            {sidebarTitle}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {navItems
              .filter((i) => i.key !== 'home')
              .map((item) => {
                const active = activeNav === item.key;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    style={{
                      padding: '10px 12px',
                      fontSize: '0.88rem',
                      fontWeight: active ? 700 : 500,
                      color: active ? accentHex : 'var(--text-primary)',
                      background: active ? `${accentHex}1a` : 'transparent',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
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
              borderLeft: '3px solid #3b82f6',
            }}
          >
            LIVE WIKIS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {otherWikis.map((wiki, idx) => (
              <Link
                key={wiki.slug}
                href={wiki.href}
                prefetch={false}
                style={{
                  padding: '9px 12px',
                  fontSize: '0.86rem',
                  borderBottom: idx < otherWikis.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                  color: wiki.color,
                  fontWeight: 600,
                }}
              >
                {wiki.label} →
              </Link>
            ))}
          </div>

          <div style={{ padding: '5px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <AdsterraSlot variant="sidebar" />
          </div>
        </aside>

        <main className="wiki-main" style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 }}>
          <AdsterraSlot variant="leaderboard" />
          {children}
          <AdsterraSlot variant="midbanner" />
        </main>
      </div>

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
              <strong style={{ color: 'var(--text-secondary)' }}>Ascalon.fun</strong> — {footerNote}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '14px', rowGap: '8px' }}>
            <Link prefetch={false} href="/">Ascalon Home</Link>
            {navItems
              .filter((i) => i.key !== 'home')
              .map((item) => (
                <Link key={item.href} prefetch={false} href={item.href}>
                  {item.label}
                </Link>
              ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
