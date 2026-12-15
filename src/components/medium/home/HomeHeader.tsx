import React from 'react';
import Link from 'next/link';
import { AscalonMark } from '@/components/micro/AscalonMark';
import { GlobalOmniSearch } from '@/components/micro/GlobalOmniSearch';
import { HOME_NAV_LINKS } from './homeData';

export function HomeHeader({
  isPortalHome = true,
  activeRoute = '',
}: {
  readonly isPortalHome?: boolean;
  readonly activeRoute?: string;
}) {
  return (
    <header className="relative z-30 border-b border-[#1e293b] bg-[#06090f]">
      {/* Row 1: Brand Logo + Tagline Left, Global Search Right */}
      <div className="border-b border-[#161f33]">
        <div className="mx-auto flex max-w-[1150px] items-center justify-between gap-2 sm:gap-4 px-3 sm:px-4 py-2">
          <Link prefetch={false} href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5 group min-w-0">
            <AscalonMark className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="text-[15px] sm:text-[17px] font-black tracking-tight text-white group-hover:text-[#38bdf8] transition-colors whitespace-nowrap">
                ASCALON<span className="text-[#38bdf8]">.FUN</span>
              </span>
              <span className="hidden md:inline-block text-[11.5px] font-semibold text-[#9fb3d1] whitespace-nowrap">
                English Gacha &amp; Strategy Wiki Portal
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <GlobalOmniSearch />
          </div>
        </div>
      </div>

      {/* Row 2: AppMedia-Style Centered Category Bar with Slim Vertical Pipe Dividers */}
      <nav aria-label="Primary portal navigation" className="bg-[#0b101b]">
        <div className="mx-auto max-w-[1150px] px-1 sm:px-3">
          <div className="no-scrollbar flex items-center justify-start md:justify-center overflow-x-auto divide-x divide-[#26324d] text-[11.5px] sm:text-[12px] font-bold">
            {HOME_NAV_LINKS.map((item) => {
              const resolvedHref =
                !isPortalHome && item.href.startsWith('#')
                  ? item.href === '#top'
                    ? '/'
                    : `/${item.href}`
                  : item.href;

              const isItemActive = isPortalHome
                ? Boolean(item.active)
                : Boolean(activeRoute && item.href === activeRoute);

              const cls = `shrink-0 whitespace-nowrap px-3 py-2 transition-colors ${
                isItemActive
                  ? 'text-[#38bdf8] font-extrabold'
                  : 'text-[#e2e8f0] hover:text-[#38bdf8]'
              }`;
              return item.isRoute || !isPortalHome ? (
                <Link key={item.href} prefetch={false} href={resolvedHref} className={cls}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.href} href={resolvedHref} className={cls}>
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
