'use client';

import React, { useState } from 'react';
import { LiveGameCard } from '@/components/micro/LiveGameCard';
import { LIVE_WIKI_GAMES } from './homeData';

const INDICATOR_COUNT = 5;

export function HomeTopCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = LIVE_WIKI_GAMES.length;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  const visibleSlides = [
    { game: LIVE_WIKI_GAMES[prevIndex], role: 'side' as const, desktopOnly: true },
    { game: LIVE_WIKI_GAMES[activeIndex], role: 'center' as const, desktopOnly: false },
    { game: LIVE_WIKI_GAMES[nextIndex], role: 'side' as const, desktopOnly: true },
  ];

  return (
    <section aria-label="Featured Strategy Wikis" className="space-y-2.5">
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          {visibleSlides.map((slot) => (
            <div
              key={`${slot.game.href}-${slot.role}`}
              className={
                slot.desktopOnly
                  ? 'hidden sm:block opacity-85 hover:opacity-100 transition-opacity'
                  : 'block'
              }
            >
              <LiveGameCard
                {...slot.game}
                className={
                  slot.role === 'center'
                    ? 'border-[#38bdf8] h-full'
                    : 'h-full'
                }
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous featured wiki"
          className="absolute left-0 top-[38%] -translate-y-1/2 z-10 flex h-9 w-7 items-center justify-center rounded-none border border-[#232e47] bg-[#06090f]/85 text-white text-lg font-black hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next featured wiki"
          className="absolute right-0 top-[38%] -translate-y-1/2 z-10 flex h-9 w-7 items-center justify-center rounded-none border border-[#232e47] bg-[#06090f]/85 text-white text-lg font-black hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
        >
          ›
        </button>
      </div>

      {/* AppMedia-style horizontal dash pagination bars */}
      <div className="flex items-center justify-center gap-2 pt-0.5">
        {Array.from({ length: INDICATOR_COUNT }).map((_, barIdx) => {
          const isCurrent = activeIndex % INDICATOR_COUNT === barIdx;
          return (
            <button
              key={barIdx}
              type="button"
              aria-label={`Show slide ${barIdx + 1}`}
              onClick={() => setActiveIndex(barIdx % total)}
              className={`h-1.5 w-8 sm:w-10 rounded-none transition-colors ${
                isCurrent ? 'bg-[#38bdf8]' : 'bg-[#232e47] hover:bg-[#3b4d6b]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
