import React from 'react';
import Link from 'next/link';
import { AscalonMark } from '@/components/micro/AscalonMark';
import { HOME_FOOTER_LINKS } from './homeData';

export function HomeFooter() {
  return (
    <footer className="border-t border-[#1e293b] bg-[#06090f] py-7 text-[12px] text-[#9fb3d1]">
      <div className="mx-auto flex max-w-[1150px] flex-col items-center justify-center gap-3 px-4 text-center">
        <Link prefetch={false} href="/" className="inline-flex items-center gap-2 group">
          <AscalonMark size={26} className="h-[26px] w-[26px] shrink-0" />
          <span className="text-[15px] font-black tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
            ASCALON<span className="text-[#38bdf8]">.FUN</span>
          </span>
        </Link>

        <nav
          aria-label="Ascalon.fun Portal Navigation"
          className="flex flex-wrap items-center justify-center divide-x divide-[#26324d] text-[11.5px] font-semibold"
        >
          {HOME_FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              prefetch={false}
              href={item.href}
              className="px-3 py-0.5 hover:text-[#38bdf8] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="text-[11px] text-[#64748b]">
          Copyright © <strong className="font-semibold text-[#9fb3d1]">Ascalon.fun</strong> — Gacha &amp; Strategy Wiki Portal, All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
