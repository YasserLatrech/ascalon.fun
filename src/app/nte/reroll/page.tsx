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
import { NteShell } from '@/components/NteShell';
import { NTE_CHARACTERS, NTE_GAME, NTE_REROLL_ENTRIES } from '@/di/container';
import type { NteRerollTier } from '@/domain/nte';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Reroll Tier List — Ver 1.4 Priority & Stopping Line',
  description:
    'AppMedia-synced NTE reroll tier list: SS Akane Rin #1 target, S Daffodil / Hathor / Jiuyuan / Sakiri, plus A-tier starter picks.',
  path: '/nte/reroll',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Reroll Tier List',
  type: 'article',
  keywords: ['NTE reroll tier list', 'NTE best starting character', 'Akane Rin reroll'],
});

const TIER_META: Record<NteRerollTier, { label: string; headerClass: string }> = {
  SS: { label: 'SS · Top Reroll', headerClass: 'bg-rose-500 text-white' },
  S: { label: 'S · Ideal Stop', headerClass: 'bg-amber-400 text-slate-950' },
  A: { label: 'A · Viable Start', headerClass: 'bg-emerald-400 text-slate-950' },
};

export default function NteRerollPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Ver 1.4 Reroll Tier List & Stopping Guide',
        url: `${SITE_URL}/nte/reroll`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Reroll Guide', path: '/nte/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="reroll" breadcrumbLabel="Reroll Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={NTE_GAME.bannerUrl}
            bannerAlt="NTE Reroll Guide"
            title="NTE Ver 1.4 Reroll Tier List"
            metaNote="Target Akane Rin on Pickup Scout alongside any S-tier standard pickup."
            objectPositionClass="object-center"
          />

          <div className="space-y-2.5">
            {(['SS', 'S', 'A'] as const).map((tierKey) => {
              const entries = NTE_REROLL_ENTRIES.filter((r) => r.tier === tierKey);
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
                          <Link prefetch={false} href={`/nte/characters/${ch.slug}`} className="shrink-0">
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
                                href={`/nte/characters/${ch.slug}`}
                                className="text-sm font-black text-white hover:text-purple-300"
                              >
                                {ch.name}
                              </Link>
                              <span className="text-[11px] font-bold text-purple-300">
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
      </NteShell>
    </>
  );
}
