import React from 'react';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';

export interface GalleryItem {
  readonly src: string;
  readonly label: string;
}

export function GalleryStrip({
  title,
  items,
}: {
  readonly title: string;
  readonly items: ReadonlyArray<GalleryItem>;
}) {
  if (items.length === 0) return null;
  return (
    <section className="space-y-3">
      <AppMediaH2>{title}</AppMediaH2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {items.map((shot) => (
          <div
            key={shot.src}
            className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]"
          >
            <div className="aspect-video w-full overflow-hidden bg-[#080b12]">
              <img
                src={shot.src}
                alt={shot.label}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="border-t border-[#1e293b] px-2.5 py-1.5 text-center">
              <div className="truncate text-[11.5px] font-bold text-[#e2e8f0]">{shot.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
