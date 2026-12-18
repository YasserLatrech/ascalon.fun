import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { JsonLd } from '@/components/micro/JsonLd';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_SELECTORS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia 5â˜… Character & Anima Selector Priority Guide',
  description:
    'Who to pick with your Azur Promilia 5-Star Character & 5-Star Anima Selectors: Morwyn, Rubina, Shalle, Metsa & Luruka pairings plus Peipei skip warning.',
  path: '/azur-promilia/selectors',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia 5-Star Selector Priority',
  type: 'article',
  keywords: [
    'Azur Promilia 5 star selector',
    'Azur Promilia best 5 star character exchange',
    'Azur Promilia Anima selector',
  ],
});

const PRIORITY_STYLE: Record<string, string> = {
  'Top DPS': 'bg-rose-500 text-white',
  'Top Support': 'bg-emerald-400 text-slate-950',
  'Solid Flex': 'bg-sky-400 text-slate-950',
  Avoid: 'bg-slate-600 text-slate-200',
};

export default function AzurPromiliaSelectorsPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia Standard 5-Star Character & Anima Selector Priority Guide',
        url: `${SITE_URL}/azur-promilia/selectors`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: '5â˜… Selectors', path: '/azur-promilia/selectors' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="selectors" breadcrumbLabel="5â˜… Selectors">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/azur-promilia-wiki-hero.webp"
            bannerAlt="Azur Promilia 5-Star Selectors"
            eyebrow="V1.0 Exchange"
            eyebrowClass="text-emerald-300"
            title="5â˜… Character & Anima Selector Guide"
            badge="Order Observation Milestones"
            badgeClass="bg-emerald-400 text-slate-950"
            objectPositionClass="object-[48%_18%]"
          />

          <section className="rounded-xl border border-emerald-500/35 bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">Selector Rules (Character &amp; Anima)</h2>
            <ul className="space-y-1 text-xs text-[#cbd5e1] leading-relaxed">
              <li>â€¢ <strong className="text-emerald-300">Pulled Tushan Xiaoyu?</strong> Pick <strong className="text-white">Metsa</strong> for Wind support or a 2nd elemental carry (<strong className="text-white">Morwyn</strong>, <strong className="text-white">Rubina</strong>, or <strong className="text-white">Shalle</strong>).</li>
              <li>â€¢ <strong className="text-white">Missing a 5â˜… Carry?</strong> Match partners: Morwyn + Metsa, Rubina + Luruka, Shalle + Abby/Luruka, Casbel + Lan Xiangzi.</li>
              <li>â€¢ <strong className="text-amber-300">Save / Avoid Warning:</strong> Skip <strong className="text-white">Peipei</strong>, and hold your selector if saving for upcoming <strong className="text-white">Minamoto Chiyo</strong> or checking Anima pairing with your main attacker first.</li>
            </ul>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">
                Standard 5â˜… Exchange Priority ({AZUR_PROMILIA_SELECTORS.length} Characters)
              </h2>
              <span className="text-[11px] font-semibold text-[#9fb3d1]">{AZUR_PROMILIA_GAME.updatedAt}</span>
            </div>

            <div className="space-y-2">
              {AZUR_PROMILIA_SELECTORS.map((entry) => {
                const ch = charMap.get(entry.slug);
                if (!ch) return null;
                const partners = entry.partnerSlugs
                  .map((p) => charMap.get(p))
                  .filter((p): p is NonNullable<typeof p> => Boolean(p));
                return (
                  <div
                    key={entry.slug}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[#222d44] bg-[#0b111e] p-3"
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <Link prefetch={false} href={`/azur-promilia/characters/${ch.slug}`} className="shrink-0">
                        <img
                          src={ch.portraitUrl}
                          alt={ch.name}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-14 rounded-lg border border-[#2d3c5c] object-cover object-top bg-[#101829]"
                        />
                      </Link>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-black uppercase ${
                              PRIORITY_STYLE[entry.priority] || 'bg-slate-600 text-white'
                            }`}
                          >
                            {entry.priority}
                          </span>
                          <span className="text-sm font-black text-white">{ch.name}</span>
                          <span className="text-[11px] font-semibold text-emerald-300">
                            {ch.shortRole}
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-amber-300">
                          Signature Anima Selector: {entry.animaName}
                        </div>
                        <p className="text-xs text-[#cbd5e1] leading-relaxed">{entry.note}</p>
                      </div>
                    </div>

                    {partners.length > 0 && (
                      <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-[#1e293b] pt-2 sm:pt-0 sm:pl-3">
                        <span className="text-[10.5px] font-bold uppercase text-[#8fa3bf]">
                          Best Pair:
                        </span>
                        {partners.map((p) => (
                          <Link
                            key={p.slug}
                            prefetch={false}
                            href="/azur-promilia/teams"
                            className="flex items-center gap-1.5 rounded-md border border-[#243049] bg-[#111726] px-2 py-1 hover:border-emerald-400/60"
                          >
                            <img
                              src={p.portraitUrl}
                              alt={p.name}
                              loading="lazy"
                              decoding="async"
                              className="h-6 w-6 rounded object-cover object-top"
                            />
                            <span className="text-[11px] font-bold text-white">{p.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </AzurPromiliaShell>
    </>
  );
}
