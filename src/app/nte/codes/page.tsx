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
import { NteShell } from '@/components/NteShell';
import { NTE_CODES, NTE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Redeem Codes — Active Square Stones & Gift Rewards',
  description:
    'Complete list of active and expired NTE (Neverness to Everness) serial codes including NTEGIFT, COMEBACK, DRAGONGIRL, and LACRIMOSA0603.',
  path: '/nte/codes',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Redeem Codes',
  type: 'article',
  keywords: ['NTE redeem codes', 'NTEGIFT', 'Neverness to Everness serial codes'],
});

export default function NteCodesPage() {
  const active = NTE_CODES.filter((c) => c.status === 'Active');
  const expired = NTE_CODES.filter((c) => c.status === 'Expired');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Redeem Codes & Square Stone Redemption Guide',
        url: `${SITE_URL}/nte/codes`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Redeem Codes', path: '/nte/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="codes" breadcrumbLabel="Redeem Codes">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={NTE_GAME.bannerUrl}
            bannerAlt="NTE Redeem Codes"
            title="NTE Redeem Codes & Serial Rewards"
            metaNote={`${active.length} active Square Stone & currency codes tracked alongside archived event codes.`}
            objectPositionClass="object-center"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <h2 className="text-sm font-black text-emerald-300">Active Gift Codes ({active.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#243049] text-[#9fb3d1]">
                    <th className="py-2 pr-3 font-bold">Code</th>
                    <th className="py-2 pr-3 font-bold">Rewards</th>
                    <th className="py-2 font-bold">Validity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {active.map((c) => (
                    <tr key={c.code}>
                      <td className="py-2 pr-3 font-mono font-black text-emerald-300">{c.code}</td>
                      <td className="py-2 pr-3 text-[#e2e8f0]">{c.rewards}</td>
                      <td className="py-2 text-[#9fb3d1]">{c.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">How to Redeem Codes in NTE</h2>
            <ol className="list-decimal list-inside space-y-1 text-xs text-[#cbd5e1]">
              <li>Finish the opening Hethereau City tutorial to unlock the main Menu icon.</li>
              <li>Open Settings from the terminal sidebar and select Redeem Code.</li>
              <li>Paste an active code cleanly without spaces, submit, and claim items from your Mail.</li>
            </ol>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <h2 className="text-sm font-black text-[#9fb3d1]">Expired Archive ({expired.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#243049] text-[#8fa3bf]">
                    <th className="py-2 pr-3 font-bold">Code</th>
                    <th className="py-2 pr-3 font-bold">Rewards</th>
                    <th className="py-2 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b] text-[#9fb3d1]">
                  {expired.map((c) => (
                    <tr key={c.code}>
                      <td className="py-2 pr-3 font-mono font-bold line-through">{c.code}</td>
                      <td className="py-2 pr-3">{c.rewards}</td>
                      <td className="py-2">{c.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </NteShell>
    </>
  );
}
