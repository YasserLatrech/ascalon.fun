import React from 'react';
import Link from 'next/link';

export interface PortraitCardProps {
  readonly name: string;
  readonly imageUrl?: string;
  readonly href?: string;
  readonly aspect?: 'portrait' | 'square';
  readonly size?: 'default' | 'appmedia';
  readonly tier?: string;
  readonly tierClass?: string;
  readonly fallbackGradient?: string;
  readonly eager?: boolean;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function PortraitCard({
  name,
  imageUrl,
  href,
  aspect = 'portrait',
  size = 'default',
  tier,
  tierClass = 'text-amber-300',
  fallbackGradient = 'from-slate-800 via-slate-900 to-slate-950',
  eager = false,
}: PortraitCardProps) {
  if (size === 'appmedia') {
    const compactInner = (
      <div className="group flex flex-col items-center text-center gap-1">
        <div className="relative h-[60px] w-[60px] overflow-hidden rounded-md border border-[#334155] bg-[#080b12] group-hover:border-[#60a5fa] transition-colors">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              loading={eager ? 'eager' : 'lazy'}
              decoding={eager ? 'sync' : 'async'}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${fallbackGradient}`}>
              <span className="text-xs font-black text-white/85">{getInitials(name)}</span>
            </div>
          )}
          {tier && (
            <span
              className={`pointer-events-none absolute top-0.5 left-0.5 rounded bg-[#06090f]/90 px-1 text-[9px] font-black leading-tight ${tierClass}`}
            >
              {tier}
            </span>
          )}
        </div>
        <span className="w-full max-w-[70px] truncate text-[11px] font-bold leading-tight text-[#e2e8f0] group-hover:text-[#60a5fa] group-hover:underline">
          {name}
        </span>
      </div>
    );

    if (href) {
      return (
        <Link prefetch={false} href={href} title={name} className="block">
          {compactInner}
        </Link>
      );
    }

    return <div title={name}>{compactInner}</div>;
  }

  const aspectCls = aspect === 'square' ? 'aspect-square' : 'aspect-[4/5]';
  const frameCls = `group relative ${aspectCls} w-full overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-[#60a5fa] transition-colors`;

  const inner = (
    <>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
        />
      ) : (
        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${fallbackGradient}`}>
          <span className="text-xl sm:text-2xl font-black tracking-tighter text-white/85">
            {getInitials(name)}
          </span>
        </div>
      )}

      {tier && (
        <span
          className={`pointer-events-none absolute top-1.5 left-1.5 rounded bg-[#070b14]/85 px-1.5 py-0.5 text-[10px] font-black backdrop-blur-sm ${tierClass}`}
        >
          {tier}
        </span>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/75 to-transparent px-1.5 pb-1.5 pt-5">
        <div className="truncate text-center text-[11.5px] font-extrabold leading-tight text-white group-hover:text-[#93c5fd]">
          {name}
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <Link prefetch={false} href={href} title={name} className={frameCls}>
        {inner}
      </Link>
    );
  }

  return (
    <div title={name} className={frameCls}>
      {inner}
    </div>
  );
}
