import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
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
  title: 'Azur Promilia 5★ Character & Anima Selector Priority Guide',
  description:
    'Who to pick with your Azur Promilia 5-Star Character & 5-Star Anima Selectors: Morwyn, Rubina, Shalle, Metsa, Luruka & Lan Xiangzi pairings plus Peipei skip note.',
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
        { name: '5★ Selectors', path: '/azur-promilia/selectors' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="selectors" breadcrumbLabel="5★ Selectors">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/azur-promilia-wiki-hero.webp"
            bannerAlt="Azur Promilia 5-Star Selectors"
            title="5★ Character & Anima Selector Guide"
            objectPositionClass="object-[48%_18%]"
          />

          <section className="space-y-2.5">
            <AppMediaH2 id="selector-rules">Selector Rules (Character &amp; Anima)</AppMediaH2>
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5">
              <ul className="space-y-1.5 text-[13px] text-[#cbd5e1] leading-relaxed">
                <li>
                  • <strong className="text-emerald-300">Attacker + Best Partner Pairings:</strong>{' '}
                  Minamoto Chiyo + <strong className="text-white">Lan Xiangzi</strong>, Morwyn +{' '}
                  <strong className="text-white">Casbel</strong>, Rubina +{' '}
                  <strong className="text-white">Casbel</strong>, Shalle +{' '}
                  <strong className="text-white">Abby / Luruka</strong>, Peipei +{' '}
                  <strong className="text-white">Metsa</strong>.
                </li>
                <li>
                  • <strong className="text-white">Live Limited Carry Note:</strong> If you pulled{' '}
                  <strong className="text-white">Minamoto Chiyo</strong> (Dec 17 – Jan 5), prioritize{' '}
                  <strong className="text-white">Lan Xiangzi</strong> or{' '}
                  <strong className="text-white">Luruka</strong> as her partner.
                </li>
                <li>
                  • <strong className="text-amber-300">Avoid / Low Priority:</strong> Skip{' '}
                  <strong className="text-white">Peipei</strong> in favor of SS/S attackers or supports
                  and match your 5★ Anima selector to your main attacker.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-2.5">
            <AppMediaH2 id="exchange-priority">
              {`Standard 5★ Exchange Priority (${AZUR_PROMILIA_SELECTORS.length} Characters)`}
            </AppMediaH2>

            <div className="rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
              {AZUR_PROMILIA_SELECTORS.map((entry) => {
                const ch = charMap.get(entry.slug);
                if (!ch) return null;
                const partners = entry.partnerSlugs
                  .map((p) => charMap.get(p))
                  .filter((p): p is NonNullable<typeof p> => Boolean(p));
                return (
                  <div
                    key={entry.slug}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3"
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
                          <Link
                            prefetch={false}
                            href={`/azur-promilia/characters/${ch.slug}`}
                            className="text-sm font-black text-white hover:text-emerald-300"
                          >
                            {ch.name}
                          </Link>
                          <span className="text-[11px] font-semibold text-emerald-300">
                            {ch.shortRole}
                          </span>
                        </div>
                        <div className="text-[11.5px] font-bold text-amber-300">
                          Signature Anima: {entry.animaName}
                        </div>
                        <p className="text-xs text-[#cbd5e1] leading-relaxed">{entry.note}</p>
                      </div>
                    </div>

                    {partners.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0 border-t sm:border-t-0 sm:border-l border-[#1e293b] pt-2 sm:pt-0 sm:pl-3">
                        <span className="text-[10.5px] font-bold uppercase text-[#8fa3bf]">
                          Best Pair:
                        </span>
                        {partners.map((p) => (
                          <Link
                            key={p.slug}
                            prefetch={false}
                            href={`/azur-promilia/characters/${p.slug}`}
                            className="flex items-center gap-1.5 rounded border border-[#243049] bg-[#111726] px-2 py-1 hover:border-emerald-400/60"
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
