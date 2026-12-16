import React from 'react';
import Link from 'next/link';
import { AppMediaPortalHeading } from '@/components/micro/AppMediaHeadings';
import {
  SIDEBAR_HIGHLIGHT_GUIDES,
  SIDEBAR_PICKUP_GUIDES,
  type SidebarGuideArticle,
} from './homeData';

function SidebarGuideRow({ article }: { readonly article: SidebarGuideArticle }) {
  return (
    <Link
      prefetch={false}
      href={article.href}
      className="group flex items-center gap-2.5 px-2.5 py-2 hover:bg-[#151e2e] transition-colors"
    >
      <img
        src={article.thumbUrl}
        alt=""
        className="h-[56px] w-[104px] rounded-[2px] border border-[#2b3a57] bg-[#080b12] object-cover object-center shrink-0"
        loading="lazy"
      />
      <span className="min-w-0 flex-1 text-[12px] font-bold leading-snug text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline line-clamp-2">
        {article.title}
      </span>
    </Link>
  );
}

export function HomeSidebar({
  topAdSlot,
  adSlot,
}: {
  readonly topAdSlot?: React.ReactNode;
  readonly adSlot?: React.ReactNode;
}) {
  return (
    <aside className="space-y-5 min-w-0">
      {topAdSlot}
      {/* AppMedia Sidebar Part 1: Featured Strategy Guides (ピックアップ攻略記事) */}
      <section className="space-y-3">
        <AppMediaPortalHeading id="featured-guides">
          Featured Strategy Guides
        </AppMediaPortalHeading>

        <div className="space-y-3">
          {SIDEBAR_PICKUP_GUIDES.map((group) => (
            <div
              key={group.hubHref}
              className="rounded-none border border-[#232e47] bg-[#101624] overflow-hidden"
            >
              <Link
                prefetch={false}
                href={group.hubHref}
                className="group relative block w-full overflow-hidden border-b border-[#232e47] bg-[#080b12]"
              >
                <img
                  src={group.bannerUrl}
                  alt={group.game}
                  className="block w-full h-auto group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06090f]/95 via-[#06090f]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-1.5">
                  <span className="text-[12.5px] font-black text-white drop-shadow">
                    {group.game}
                  </span>
                  <span className="text-[11px] font-extrabold text-[#38bdf8] group-hover:underline">
                    Wiki →
                  </span>
                </div>
              </Link>

              <div className="divide-y divide-[#1e293b]">
                {group.articles.map((article) => (
                  <SidebarGuideRow key={article.href} article={article} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AppMedia Sidebar Part 2: Highlighted Guides (注目コンテンツ) */}
      <section className="space-y-3">
        <AppMediaPortalHeading id="highlighted-guides" accentClass="bg-[#60a5fa]">
          Highlighted Guides
        </AppMediaPortalHeading>

        <div className="rounded-none border border-[#232e47] bg-[#101624] divide-y divide-[#1e293b] overflow-hidden">
          {SIDEBAR_HIGHLIGHT_GUIDES.map((article) => (
            <SidebarGuideRow key={article.href} article={article} />
          ))}
        </div>
      </section>

      {adSlot}
    </aside>
  );
}
