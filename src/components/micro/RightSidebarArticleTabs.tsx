'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { SidebarPopularArticle } from '@/components/medium/wikiSidebarData';

export interface RightSidebarArticleTabsProps {
  readonly accentHex: string;
  readonly popularArticles: ReadonlyArray<SidebarPopularArticle>;
  readonly latestUpdates: ReadonlyArray<SidebarPopularArticle>;
  readonly footerHref: string;
  readonly footerLabel: string;
}

export function RightSidebarArticleTabs({
  accentHex,
  popularArticles,
  latestUpdates,
  footerHref,
  footerLabel,
}: RightSidebarArticleTabsProps) {
  const [activeTab, setActiveTab] = useState<'popular' | 'latest'>('popular');
  const activeItems = activeTab === 'popular' ? popularArticles : latestUpdates;

  return (
    <section className="overflow-hidden rounded-none border border-[#232e47] bg-[#101624]">
      <div className="grid grid-cols-2 divide-x divide-[#232e47] text-[12.5px]">
        <button
          type="button"
          onClick={() => setActiveTab('popular')}
          style={
            activeTab === 'popular' ? { borderTop: `3px solid ${accentHex}` } : undefined
          }
          className={`py-2.5 text-center transition-colors ${
            activeTab === 'popular'
              ? 'bg-[#101624] font-black text-white'
              : 'border-b border-[#232e47] bg-[#161f33] font-bold text-[#9fb3d1] hover:text-white'
          }`}
        >
          Popular Articles
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('latest')}
          style={
            activeTab === 'latest' ? { borderTop: `3px solid ${accentHex}` } : undefined
          }
          className={`py-2.5 text-center transition-colors ${
            activeTab === 'latest'
              ? 'bg-[#101624] font-black text-white'
              : 'border-b border-[#232e47] bg-[#161f33] font-bold text-[#9fb3d1] hover:text-white'
          }`}
        >
          Latest Updates
        </button>
      </div>

      <div className="divide-y divide-[#1c263b]">
        {activeItems.map((art) => (
          <Link
            key={art.href + art.title}
            prefetch={false}
            href={art.href}
            className="group flex items-center gap-2.5 px-2.5 py-2 hover:bg-[#151e2e] transition-colors"
          >
            <img
              src={art.thumbUrl}
              alt=""
              className="h-[58px] w-[108px] shrink-0 rounded-[2px] border border-[#2b3a57] bg-[#080b12] object-cover object-center"
              loading="eager"
              decoding="async"
            />
            <span className="min-w-0 flex-1 line-clamp-3 text-[12px] font-bold leading-[1.35] text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
              {art.title}
            </span>
          </Link>
        ))}
      </div>

      <div className="border-t border-[#232e47] bg-[#141c2e] py-2 text-center">
        <Link
          prefetch={false}
          href={footerHref}
          className="text-[12px] font-bold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
        >
          {footerLabel}
        </Link>
      </div>
    </section>
  );
}
