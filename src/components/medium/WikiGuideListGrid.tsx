import React from 'react';
import Link from 'next/link';
import type { WikiGuideArticle } from '@/domain/wiki-guide';

export interface WikiGuideListGridProps {
  readonly basePath: string;
  readonly articles: ReadonlyArray<WikiGuideArticle>;
  readonly heading?: string;
  readonly headingId?: string;
  readonly moreHref?: string;
  readonly moreLabel?: string;
}

export function WikiGuideListGrid({
  basePath,
  articles,
  heading,
  headingId,
  moreHref,
  moreLabel,
}: WikiGuideListGridProps) {
  if (articles.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
      {heading && (
        <h2
          id={headingId}
          className="border-b border-[#232e47] bg-[#161f33] px-3 py-2 text-[13px] font-black text-[#f8fafc]"
        >
          {heading}
        </h2>
      )}
      <ul className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[#1e293b] sm:divide-y-0">
        {articles.map((article) => (
          <li key={article.slug} className="sm:border-b sm:border-[#1e293b] sm:odd:border-r">
            <Link
              prefetch={false}
              href={`${basePath}/${article.slug}`}
              className="group flex items-center gap-2.5 px-3 py-2 hover:bg-[#151e2e] transition-colors"
            >
              {article.eyecatch && (
                <img
                  src={article.eyecatch.src}
                  alt=""
                  width={112}
                  height={60}
                  className="h-[60px] w-[112px] shrink-0 rounded-[2px] border border-[#2b3a57] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <span className="min-w-0">
                <span className="block text-[11px] font-bold text-[#38bdf8]">
                  {article.category}
                </span>
                <span className="line-clamp-2 text-[13px] font-bold leading-snug text-[#e2e8f0] group-hover:text-[#60a5fa]">
                  {article.title}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {moreHref && moreLabel && (
        <div className="border-t border-[#243049] bg-[#151e2e] px-3 py-2 text-center">
          <Link
            prefetch={false}
            href={moreHref}
            className="text-[12.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
          >
            {moreLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
