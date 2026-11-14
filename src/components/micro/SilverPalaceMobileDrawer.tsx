'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type {
  SilverPalaceCharacterEntity,
  SilverPalaceElementInfo,
  SilverPalaceNavKey,
} from '@/domain/silver-palace.schemas';

interface NavLinkItem {
  key: SilverPalaceNavKey;
  label: string;
  href: string;
  badge: string;
}

export function SilverPalaceMobileDrawer({
  links,
  activeNav,
  elements,
  priorityCharacters,
  iconUrl,
}: {
  links: ReadonlyArray<NavLinkItem>;
  activeNav: SilverPalaceNavKey;
  elements: ReadonlyArray<SilverPalaceElementInfo>;
  priorityCharacters: ReadonlyArray<SilverPalaceCharacterEntity>;
  iconUrl: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Silver Palace Wiki Menu"
        className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-[#161b26] hover:bg-[#1f2636] active:scale-95 px-2.5 py-1.5 text-[12.5px] font-extrabold text-[#f8fafc] shrink-0 shadow-sm transition-transform"
      >
        <svg className="h-4 w-4 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <span>Case Menu</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] lg:hidden flex justify-end bg-black/75 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="h-[100dvh] w-[86vw] max-w-[330px] overflow-y-auto overscroll-contain border-l border-[#30394d] bg-[#0e121b] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#262f42] bg-[#0a0d14]/95 px-3.5 py-3 backdrop-blur">
              <div className="flex items-center gap-2">
                <img
                  src={iconUrl}
                  alt="Silver Palace"
                  className="h-7 w-7 rounded-md border border-amber-400/70 object-cover"
                />
                <span className="text-[14px] font-black text-white">Silver Palace Wiki</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md border border-[#334155] bg-[#1e293b] px-2.5 py-1 text-[12px] font-extrabold text-white active:scale-95"
              >
                Close
              </button>
            </div>

            <div className="flex-1 pb-8">
              <div className="border-b border-[#1e293b] border-l-3 border-l-amber-400 bg-[#171d2b] px-3.5 py-2 text-[12px] font-extrabold tracking-wider text-amber-200">
                CASE FILES &amp; DATABASES
              </div>
              <div className="divide-y divide-[#1e293b]">
                {links.map((ln) => {
                  const active = activeNav === ln.key;
                  return (
                    <Link
                      key={ln.href}
                      href={ln.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 text-[13.5px] transition-colors ${
                        active
                          ? 'bg-amber-500/15 font-extrabold text-amber-300'
                          : 'font-semibold text-[#e2e8f0] hover:bg-[#141a26]'
                      }`}
                    >
                      <span>{ln.label}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-extrabold ${
                          active ? 'bg-amber-400 text-slate-950' : 'bg-[#1e293b] text-[#c8d4e6]'
                        }`}
                      >
                        {ln.badge}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="border-y border-[#1e293b] border-l-3 border-l-slate-300 bg-[#171d2b] px-3.5 py-2 text-[12px] font-extrabold tracking-wider text-slate-200">
                7 REACTOR ATTRIBUTES
              </div>
              <div className="grid grid-cols-2 gap-1.5 p-2.5 border-b border-[#1e293b]">
                {elements.map((el) => (
                  <Link
                    key={el.key}
                    href={`/silver-palace/characters?element=${el.key}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-md border border-[#2a3347] bg-[#131822] px-2.5 py-1.5 active:scale-95"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: el.accentHex }}
                    />
                    <span className="text-[12px] font-bold text-[#f1f5f9]">{el.key}</span>
                  </Link>
                ))}
              </div>

              <div className="border-b border-[#1e293b] border-l-3 border-l-amber-400 bg-[#171d2b] px-3.5 py-2 text-[12px] font-extrabold tracking-wider text-amber-200">
                PRIORITY CBT DETECTIVES
              </div>
              <div className="p-2.5 space-y-1.5">
                {priorityCharacters.slice(0, 6).map((unit) => (
                  <Link
                    key={unit.slug}
                    href={`/silver-palace/characters/${unit.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-md border border-[#243049] bg-[#131822] px-2.5 py-2 active:scale-[0.99]"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-bold text-white">{unit.name}</div>
                      <div className="text-[11px] text-[#c8d4e6]">
                        {unit.element} · {unit.role}
                      </div>
                    </div>
                    <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 text-[10.5px] font-extrabold text-amber-300 shrink-0">
                      {unit.rarity}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
