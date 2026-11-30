import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_GAME,
  STELLA_SORA_REROLL_ENTRIES,
} from '@/di/container';
import type { StellaSoraRerollTier } from '@/domain/stella-sora';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Reroll & Start Dash Tier List — Best Picks',
  description:
    'AppMedia-synced Stella Sora Start Dash Infinite Redraw & Reroll Tier List: SS Chixia, Gerie & Nazuna, S Freesia, Nanoha & Minova.',
  path: '/stella-sora/reroll',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Start Dash Reroll Guide',
  type: 'article',
  keywords: ['Stella Sora reroll', 'Stella Sora Start Dash', 'Chixia Gerie Nazuna'],
});

const TIER_META: Record<StellaSoraRerollTier, { label: string; headerClass: string }> = {
  SS: { label: 'SS · Top Start Dash Priority', headerClass: 'bg-rose-500 text-white' },
  S: { label: 'S · Strong Element Enablers', headerClass: 'bg-amber-400 text-slate-950' },
  A: { label: 'A · Solid Squad Fillers', headerClass: 'bg-emerald-400 text-slate-950' },
};

export default function StellaSoraRerollPage() {
  const charMap = new Map(STELLA_SORA_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Start Dash Redraw & Reroll Tier List',
        url: `${SITE_URL}/stella-sora/reroll`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Reroll Guide', path: '/stella-sora/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="reroll" breadcrumbLabel="Reroll Guide">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={STELLA_SORA_GAME.bannerUrl}
            bannerAlt="Stella Sora Reroll Guide"
            title="Stella Sora Start Dash & Reroll Tier List"
            metaNote="Lock Chixia, Gerie, or Nazuna cleanly after rolling your limited pickup banner."
            objectPositionClass="object-center"
          />

          <div className="space-y-2.5">
            {(['SS', 'S', 'A'] as const).map((tierKey) => {
              const entries = STELLA_SORA_REROLL_ENTRIES.filter((r) => r.tier === tierKey);
              const meta = TIER_META[tierKey];
              return (
                <section
                  key={tierKey}
                  className="overflow-hidden rounded-xl border border-[#243049] bg-[#111726]"
                >
                  <div className={`px-3.5 py-2 text-xs font-black ${meta.headerClass}`}>
                    {meta.label}
                  </div>
                  <div className="divide-y divide-[#1e293b]">
                    {entries.map((entry) => {
                      const ch = charMap.get(entry.slug);
                      if (!ch) return null;
                      return (
                        <div key={entry.slug} className="flex items-start gap-3 p-3">
                          <Link prefetch={false} href={`/stella-sora/characters/${ch.slug}`} className="shrink-0">
                            <img
                              src={ch.portraitUrl}
                              alt={ch.name}
                              className="h-14 w-14 rounded-lg border border-[#334155] object-cover object-top"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                prefetch={false}
                                href={`/stella-sora/characters/${ch.slug}`}
                                className="text-sm font-black text-white hover:text-rose-300"
                              >
                                {ch.name}
                              </Link>
                              <span className="text-[11px] font-bold text-rose-300">
                                {ch.element} · {ch.role}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">{entry.note}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </StellaSoraShell>
    </>
  );
}
