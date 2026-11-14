import React from 'react';
import Link from 'next/link';
import type {
  SilverPalaceNavKey,
  SilverPalaceWikiDataset,
} from '@/domain/silver-palace.schemas';
import { GlobalOmniSearch } from './micro/GlobalOmniSearch';
import { AdsterraSlot } from './micro/AnalyticsAndAds';
import { SilverPalaceMobileDrawer } from './micro/SilverPalaceMobileDrawer';

interface SilverPalaceShellProps {
  dataset: SilverPalaceWikiDataset;
  activeNav: SilverPalaceNavKey;
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: ReadonlyArray<{
  key: SilverPalaceNavKey;
  label: string;
  href: string;
  badge: string;
}> = [
  { key: 'overview', label: 'Overview', href: '/silver-palace', badge: 'DEC 14' },
  {
    key: 'characters',
    label: 'Characters (14)',
    href: '/silver-palace/characters',
    badge: '14 CBT',
  },
  {
    key: 'combat',
    label: 'Combat & Mind Lens',
    href: '/silver-palace/combat-mechanics',
    badge: 'SYSTEMS',
  },
  {
    key: 'reroll',
    label: 'Gacha & Specs',
    href: '/silver-palace/reroll-pre-launch',
    badge: 'PRE-REG',
  },
];

export function SilverPalaceShell({
  dataset,
  activeNav,
  breadcrumbLabel,
  children,
}: SilverPalaceShellProps) {
  const priorityChars = dataset.characters.filter(
    (c) => c.rarity === '5-Star' || c.cbtTier === 'Priority Target'
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#0b0e14' }}>
      {/* Top Gaslamp Obsidian Bar */}
      <header className="sticky top-0 z-50 border-b border-[#252d3f] bg-[#080a0f]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 px-3 py-2 sm:px-4 sm:py-2.5">
          {/* Left Identity */}
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#2a3449] bg-[#131926] px-2 py-1 text-[11.5px] font-bold text-[#c8d4e6] hover:border-amber-400/60 hover:text-white transition-colors whitespace-nowrap"
              title="Back to Ascalon.fun Home Portal"
            >
              <span>← Ascalon</span>
            </Link>

            <Link href="/silver-palace" className="flex items-center gap-2 min-w-0 group">
              <img
                src={dataset.meta.iconUrl}
                alt="Silver Palace Wiki"
                width={34}
                height={34}
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg border-2 border-amber-400/80 object-cover shrink-0 shadow-sm"
              />
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="shrink-0 text-[14.5px] sm:text-[15.5px] font-black tracking-tight text-[#f8fafc] group-hover:text-amber-300 transition-colors whitespace-nowrap">
                    Silver Palace
                  </span>
                  <span className="hidden sm:inline-block shrink-0 rounded border border-amber-400/50 bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-black text-amber-300">
                    WIKI #2
                  </span>
                </div>
                <div className="hidden sm:block text-[11px] font-medium text-[#b4c3d8] whitespace-nowrap">
                  {dataset.characters.length} CBT Units · Dec 14 Launch
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Quick Nav */}
          <nav className="hidden lg:flex shrink-0 items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`shrink-0 whitespace-nowrap rounded-lg border px-2 xl:px-2.5 py-1.5 text-[12.5px] xl:text-[13px] font-bold transition-all active:scale-95 ${
                    isActive
                      ? 'border-amber-400/80 bg-amber-400 text-slate-950 shadow-xs font-black'
                      : 'border-transparent bg-transparent text-[#dbe7f7] hover:border-[#303a50] hover:bg-[#171d2b] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/starsavior"
              className="ml-1 shrink-0 whitespace-nowrap rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-[12px] font-extrabold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
            >
              Star Savior →
            </Link>
          </nav>

          {/* Search + Drawer */}
          <div className="flex items-center gap-2 shrink-0">
            <GlobalOmniSearch />
            <SilverPalaceMobileDrawer
              links={NAV_ITEMS}
              activeNav={activeNav}
              elements={dataset.elements}
              priorityCharacters={priorityChars}
              iconUrl={dataset.meta.iconUrl}
            />
          </div>
        </div>

        {/* Mobile Quick Nav Strip */}
        <nav
          aria-label="Silver Palace Quick Navigation"
          className="no-scrollbar lg:hidden flex items-center gap-1.5 overflow-x-auto border-t border-[#1e2636] bg-[#0b0f19] px-3 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1 text-[12.5px] font-bold active:scale-95 transition-all ${
                  isActive
                    ? 'border-amber-400 bg-amber-400 text-slate-950 font-black'
                    : 'border-[#252f45] bg-[#141a28] text-[#e8eff8] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Breadcrumb Bar */}
      <div className="border-b border-[#1e2636] bg-[#10141d]">
        <div className="no-scrollbar mx-auto flex max-w-[1240px] items-center gap-1.5 overflow-x-auto whitespace-nowrap px-3 py-1.5 sm:px-4 text-[13px] text-[#b8c7dc]">
          <Link href="/" className="shrink-0 font-bold text-[#c8d4e6] hover:text-white">
            Ascalon.fun
          </Link>
          <span className="shrink-0">›</span>
          <Link href="/silver-palace" className="shrink-0 font-semibold text-amber-300 hover:underline">
            Silver Palace Wiki
          </Link>
          {breadcrumbLabel && (
            <>
              <span className="shrink-0">›</span>
              <span className="truncate font-semibold text-[#f3f6fc]">{breadcrumbLabel}</span>
            </>
          )}
        </div>
      </div>

      {/* Main 2-Column AppMedia Layout */}
      <div
        className="wiki-layout-grid px-2.5 py-3 sm:p-4"
        style={{ maxWidth: '1240px', width: '100%', margin: '0 auto', flex: 1 }}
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
          {/* Sidebar Section 1: Case Files */}
          <div
            style={{
              background: '#171d2b',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#fcd34d',
              borderBottom: '1px solid var(--border-subtle)',
              borderLeft: '3px solid #f59e0b',
            }}
          >
            SILVER PALACE WIKI
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {NAV_ITEMS.map((ln) => {
              const active = activeNav === ln.key;
              return (
                <Link
                  key={ln.href}
                  href={ln.href}
                  style={{
                    padding: '10px 12px',
                    fontSize: '0.88rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? '#fcd34d' : 'var(--text-main)',
                    background: active ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                    borderBottom: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{ln.label}</span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: '3px',
                      background: active ? '#f59e0b' : '#232a3b',
                      color: active ? '#0f172a' : '#c8d4e6',
                    }}
                  >
                    {ln.badge}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Sidebar Section 2: 7 Reactor Attributes */}
          <div
            style={{
              background: '#171d2b',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#cbd5e1',
              borderBottom: '1px solid var(--border-subtle)',
              borderLeft: '3px solid #94a3b8',
            }}
          >
            7 REACTOR ATTRIBUTES
          </div>
          <div className="grid grid-cols-2 gap-1.5 p-2.5 border-b border-[#212b3d]">
            {dataset.elements.map((el) => (
              <Link
                key={el.key}
                href={`/silver-palace/characters?element=${el.key}`}
                className="flex items-center gap-1.5 rounded-md border border-[#252f44] bg-[#111622] px-2 py-1.5 text-[12px] font-bold text-[#e2e8f0] hover:border-amber-400/60 hover:text-white transition-colors"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: el.accentHex }}
                />
                <span className="truncate">{el.key}</span>
              </Link>
            ))}
          </div>

          {/* Sidebar Section 3: Priority CBT Units */}
          <div
            style={{
              background: '#171d2b',
              padding: '9px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#fcd34d',
              borderBottom: '1px solid var(--border-subtle)',
              borderLeft: '3px solid #f59e0b',
            }}
          >
            KEY CBT OPERATORS
          </div>
          <div className="p-2 space-y-1.5">
            {priorityChars.slice(0, 7).map((unit) => (
              <Link
                key={unit.slug}
                href={`/silver-palace/characters/${unit.slug}`}
                className="flex items-center justify-between gap-2 rounded-md border border-[#242f45] bg-[#111622] px-2.5 py-2 hover:border-amber-400/60 transition-colors"
              >
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-bold text-white">{unit.name}</div>
                  <div className="truncate text-[11px] text-[#b4c3d8]">
                    {unit.element} · {unit.role}
                  </div>
                </div>
                <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 text-[10.5px] font-extrabold text-amber-300 shrink-0">
                  {unit.rarity === '5-Star' ? '5★' : '4★'}
                </span>
              </Link>
            ))}
          </div>

          <div style={{ padding: '5px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <AdsterraSlot variant="sidebar" />
            <AdsterraSlot variant="skyscraper" minViewportWidth={1024} />
          </div>
        </aside>

        {/* Main Column */}
        <main className="wiki-main" style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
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
          background: '#080a0f',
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
            <img
              src="/brand/ascalon-logo.png"
              alt="Ascalon.fun"
              width={26}
              height={26}
              style={{ width: '26px', height: '26px', borderRadius: '6px', objectFit: 'cover', border: '1px solid #f59e0b' }}
            />
            <span>
              <strong style={{ color: 'var(--text-secondary)' }}>Ascalon.fun</strong> — Silver Palace Pre-Launch Wiki (CBT-Verified Facts Only).
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '14px', rowGap: '8px' }}>
            <Link href="/">Ascalon Home</Link>
            <Link href="/silver-palace">Silver Palace Top</Link>
            <Link href="/silver-palace/characters">Characters (14)</Link>
            <Link href="/silver-palace/combat-mechanics">Combat &amp; Mind Lens</Link>
            <Link href="/silver-palace/reroll-pre-launch">Gacha &amp; Specs</Link>
            <Link href="/starsavior">Star Savior Wiki</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
