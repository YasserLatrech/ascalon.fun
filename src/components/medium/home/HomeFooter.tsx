import React from 'react';
import Link from 'next/link';
import { AscalonMark } from '@/components/micro/AscalonMark';
import { HOME_FOOTER_COLUMNS } from './homeData';

export function HomeFooter() {
  return (
    <footer className="border-t border-[#1e293b] bg-[#06090f] py-8 text-[12px] text-[#a8b8d0]">
      <div className="mx-auto max-w-[1150px] px-2 sm:px-0 space-y-6">
        {/* AppMedia-style centered footer brand */}
        <div className="flex flex-col items-center justify-center gap-2">
          <Link prefetch={false} href="/" className="inline-flex items-center gap-2 group">
            <AscalonMark className="h-7 w-7 shrink-0" />
            <span className="text-[16px] font-black tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
              ASCALON<span className="text-[#38bdf8]">.FUN</span>
            </span>
          </Link>
        </div>

        {/* Clean 3-column crawlable wiki & build directory */}
        <nav
          aria-label="Ascalon.fun Game Wikis & Strategy Directory"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-y border-[#1e293b] py-6 text-left"
        >
          {HOME_FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-2">
              <div className="text-[11px] font-black uppercase tracking-wider text-white">
                {col.heading}
              </div>
              <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
                {col.links.map((item) => (
                  <Link
                    key={item.href}
                    prefetch={false}
                    href={item.href}
                    className={item.className ?? 'text-[#60a5fa] hover:text-[#93c5fd] hover:underline'}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Copyright */}
        <div className="space-y-3 text-center">
          <p className="text-[11.5px] text-[#9fb3d1]">
            © <strong className="text-white">Ascalon.fun</strong> — English Game Strategy Wiki, Tier Lists &amp; Release Portal
          </p>
        </div>
      </div>
    </footer>
  );
}
