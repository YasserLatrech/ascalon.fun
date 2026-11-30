import React from 'react';
import type { Metadata } from 'next';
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
import { STELLA_SORA_CODES, STELLA_SORA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Serial Codes & UID Exchange Guide',
  description:
    'Stella Sora serial code archive and step-by-step official UID web portal redemption instructions.',
  path: '/stella-sora/codes',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Serial Codes',
  type: 'article',
  keywords: ['Stella Sora serial codes', 'Stella Sora gift code', 'Stella Sora UID exchange'],
});

export default function StellaSoraCodesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Serial Codes & Official UID Exchange Guide',
        url: `${SITE_URL}/stella-sora/codes`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Serial Codes', path: '/stella-sora/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="codes" breadcrumbLabel="Serial Codes">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={STELLA_SORA_GAME.bannerUrl}
            bannerAlt="Stella Sora Serial Codes"
            title="Stella Sora Serial Codes & UID Guide"
            metaNote="Official portal UID redemption workflow and past campaign code archive."
            objectPositionClass="object-center"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">How to Redeem Stella Sora Serial Codes</h2>
            <ol className="list-decimal list-inside space-y-1 text-xs text-[#cbd5e1]">
              <li>Visit the official Stella Sora portal website and open More → Serial Code Exchange.</li>
              <li>Copy your in-game Player UID from your profile card and enter the campaign code.</li>
              <li>Confirm submission and collect Star Shards and gift boxes from your in-game mailbox.</li>
            </ol>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <h2 className="text-sm font-black text-rose-300">Tracked Campaign Codes</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#243049] text-[#9fb3d1]">
                    <th className="py-2 pr-3 font-bold">Code</th>
                    <th className="py-2 pr-3 font-bold">Rewards</th>
                    <th className="py-2 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {STELLA_SORA_CODES.map((entry) => (
                    <tr key={entry.code}>
                      <td className="py-2 pr-3 font-mono font-bold text-[#cbd5e1]">{entry.code}</td>
                      <td className="py-2 pr-3 text-[#e2e8f0]">{entry.rewards}</td>
                      <td className="py-2 text-[#9fb3d1]">{entry.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </StellaSoraShell>
    </>
  );
}
