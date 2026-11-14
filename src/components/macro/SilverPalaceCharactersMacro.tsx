'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type {
  SilverPalaceCharacterEntity,
  SilverPalaceElement,
  SilverPalaceElementInfo,
  SilverPalaceRarity,
  SilverPalaceRole,
  SilverPalaceRoleInfo,
} from '@/domain/silver-palace.schemas';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';

interface SilverPalaceCharactersMacroProps {
  characters: ReadonlyArray<SilverPalaceCharacterEntity>;
  elements: ReadonlyArray<SilverPalaceElementInfo>;
  roles: ReadonlyArray<SilverPalaceRoleInfo>;
  initialElement?: SilverPalaceElement;
}

export function SilverPalaceCharactersMacro({
  characters,
  elements,
  roles,
  initialElement,
}: SilverPalaceCharactersMacroProps) {
  const [selectedRarity, setSelectedRarity] = useState<'ALL' | SilverPalaceRarity>('ALL');
  const [selectedElement, setSelectedElement] = useState<'ALL' | SilverPalaceElement>(
    initialElement ?? 'ALL'
  );
  const [selectedRole, setSelectedRole] = useState<'ALL' | SilverPalaceRole>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const elementHexMap = useMemo(
    () => new Map(elements.map((e) => [e.key, e.accentHex])),
    [elements]
  );

  const filteredCharacters = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return characters.filter((c) => {
      if (selectedRarity !== 'ALL' && c.rarity !== selectedRarity) return false;
      if (selectedElement !== 'ALL' && c.element !== selectedElement) return false;
      if (selectedRole !== 'ALL' && c.role !== selectedRole) return false;
      if (q) {
        const hay = `${c.name} ${c.codenameOrTitle} ${c.faction} ${c.element} ${c.role}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [characters, selectedRarity, selectedElement, selectedRole, searchTerm]);

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-4">
        <AppMediaH2 id="sp-character-database" badge={`${filteredCharacters.length}/${characters.length} UNITS`}>
          Silver Palace Playable Characters Database (CBT Roster)
        </AppMediaH2>
        <p className="text-[13px] text-[#c8d4e6]">
          Filter all {characters.length} playable characters observed during the Dichotomy and
          Dichotomy: Retrace Closed Beta tests by <strong className="text-white">Rarity</strong>,{' '}
          <strong className="text-white">Reactor Attribute</strong>, or{' '}
          <strong className="text-white">Combat Style</strong>.
        </p>

        {/* Search + Filter Controls */}
        <div className="space-y-3 rounded-lg border border-[#252f44] bg-[#0e131e] p-3.5">
          <div className="flex flex-wrap items-center gap-2 justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', '5-Star', '4-Star'] as const).map((rar) => (
                <button
                  key={rar}
                  type="button"
                  onClick={() => setSelectedRarity(rar)}
                  className={`rounded-md px-2.5 py-1 text-[12px] font-extrabold active:scale-95 transition-all ${
                    selectedRarity === rar
                      ? 'bg-amber-400 text-slate-950'
                      : 'border border-[#2a3449] bg-[#161c2a] text-[#e2e8f0] hover:border-amber-400/50'
                  }`}
                >
                  {rar === 'ALL' ? `All Rarities (${characters.length})` : rar}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name or faction..."
              aria-label="Filter Silver Palace characters by name or faction"
              className="w-full sm:w-64 rounded-md border border-[#2c3a57] bg-[#090d16] px-3 py-1.5 text-[13px] font-semibold text-white placeholder-[#8c9db8] focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedElement('ALL')}
              className={`rounded-md px-2.5 py-1 text-[11.5px] font-extrabold active:scale-95 transition-all ${
                selectedElement === 'ALL'
                  ? 'bg-[#2563eb] text-white'
                  : 'border border-[#2a3449] bg-[#141a28] text-[#cbd5e1]'
              }`}
            >
              All Attributes
            </button>
            {elements.map((el) => (
              <button
                key={el.key}
                type="button"
                onClick={() => setSelectedElement(el.key)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-extrabold active:scale-95 transition-all ${
                  selectedElement === el.key
                    ? 'bg-[#2563eb] text-white'
                    : 'border border-[#2a3449] bg-[#141a28] text-[#cbd5e1] hover:border-amber-400/50'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: el.accentHex }}
                />
                {el.key}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedRole('ALL')}
              className={`rounded-md px-2.5 py-1 text-[11.5px] font-extrabold active:scale-95 transition-all ${
                selectedRole === 'ALL'
                  ? 'bg-[#0ea5e9] text-slate-950'
                  : 'border border-[#2a3449] bg-[#141a28] text-[#cbd5e1]'
              }`}
            >
              All Roles
            </button>
            {roles.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setSelectedRole(r.key)}
                className={`rounded-md px-2.5 py-1 text-[11.5px] font-extrabold active:scale-95 transition-all ${
                  selectedRole === r.key
                    ? 'bg-[#0ea5e9] text-slate-950'
                    : 'border border-[#2a3449] bg-[#141a28] text-[#cbd5e1] hover:border-sky-400/50'
                }`}
              >
                {r.key}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Results Grid */}
        {filteredCharacters.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#334155] bg-[#0e131e] p-8 text-center text-[13.5px] text-[#c8d4e6]">
            No confirmed CBT characters match this attribute/role combination.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCharacters.map((char) => {
              const hex = elementHexMap.get(char.element) ?? '#94a3b8';
              return (
                <Link
                  key={char.slug}
                  href={`/silver-palace/characters/${char.slug}`}
                  className="group rounded-lg border border-[#252f44] bg-[#0e131e] hover:border-amber-400/70 p-4 flex flex-col justify-between gap-2.5 transition-all active:scale-[0.99]"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-black ${
                            char.rarity === '5-Star'
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-[#1e293b] text-[#93c5fd] border border-[#3b82f6]/40'
                          }`}
                        >
                          {char.rarity}
                        </span>
                        <span className="rounded border border-[#2a3449] bg-[#141a28] px-2 py-0.5 text-[11px] font-bold text-[#cbd5e1]">
                          {char.archetype}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#2a3449] bg-[#141a28] px-2 py-0.5 text-[11.5px] font-extrabold text-white">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: hex }} />
                        {char.element}
                      </span>
                    </div>

                    <h2 className="text-[16px] font-black text-white group-hover:text-amber-300 transition-colors">
                      {char.name}
                    </h2>
                    <div className="text-[12px] font-bold text-[#93c5fd]">
                      {char.role} · {char.faction}
                    </div>
                    <p className="text-[12.5px] text-[#c8d4e6] leading-relaxed">{char.summary}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1e273a] pt-2 text-[11.5px]">
                    <span className="font-bold text-amber-300">
                      CBT Priority: {char.cbtTier}
                    </span>
                    <span className="font-extrabold text-[#93c5fd] group-hover:underline">
                      Combat Loop &amp; Synergies →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
