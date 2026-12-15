import React from 'react';
import Link from 'next/link';

export interface LiveGameQuickLink {
  readonly label: string;
  readonly href: string;
}

export interface LiveGameCardProps {
  readonly title: string;
  readonly href: string;
  readonly bannerUrl: string;
  readonly objectPosition?: string;
  readonly iconUrl: string;
  readonly links: ReadonlyArray<LiveGameQuickLink>;
  readonly className?: string;
}

export function LiveGameCard({
  title,
  href,
  bannerUrl,
  objectPosition = 'object-center',
  iconUrl,
  links,
  className = '',
}: LiveGameCardProps) {
  return (
    <div
      className={`wiki-card-hover group flex flex-col overflow-hidden rounded-none border border-[#232e47] bg-[#101624] hover:border-[#38bdf8] transition-colors ${className}`}
    >
      <Link prefetch={false} href={href} className="block aspect-[16/9] w-full overflow-hidden bg-[#090d16]">
        <img
          src={bannerUrl}
          alt={title}
          className={`h-full w-full object-cover ${objectPosition} group-hover:scale-[1.03] transition-transform duration-300`}
          loading="eager"
          decoding="async"
        />
      </Link>
      <div className="flex items-center gap-2.5 p-3 border-t border-[#1e293b]">
        <Link prefetch={false} href={href} className="shrink-0">
          <img
            src={iconUrl}
            alt={title}
            className="h-9 w-9 rounded-lg border border-[#334155] object-cover"
            loading="eager"
            decoding="async"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <Link
            prefetch={false}
            href={href}
            className="block truncate text-[13.5px] font-black text-white group-hover:text-[#60a5fa] transition-colors"
          >
            {title}
          </Link>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-bold text-[#93c5fd]">
            {links.map((ql) => (
              <Link key={ql.href} prefetch={false} href={ql.href} className="hover:text-white hover:underline">
                {ql.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
