import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { JsonLd } from '@/components/micro/JsonLd';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { EndfieldShell } from '@/components/EndfieldShell';
import { ENDFIELD_CODES, ENDFIELD_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Serial Codes & How to Redeem',
  description:
    'Verified Arknights: Endfield active serial & redeem codes (ENDFIELDGIFT, ENDFIELD4PC), redemption steps, 30-day mailbox reminder & daily checklist.',
  path: '/arknights-endfield/codes',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Serial Codes',
  type: 'article',
  keywords: [
    'Arknights Endfield codes',
    'ENDFIELDGIFT code',
    'ENDFIELD4PC code',
    'Endfield redeem codes',
  ],
});

export default function EndfieldCodesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Serial Codes & Daily Routine Guide',
        url: `${SITE_URL}/arknights-endfield/codes`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Serial Codes', path: '/arknights-endfield/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="codes" breadcrumbLabel="Serial Codes">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield Codes"
            eyebrow="AppMedia Sync · Serial Tracker"
            eyebrowClass="text-yellow-300"
            title="Active Serial Codes & Redeem Guide"
            badge="Red Originium & Credits"
            badgeClass="bg-yellow-400 text-slate-950"
            objectPositionClass="object-[50%_22%]"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Serial Codes Tracker</h2>
              <span className="text-[11px] font-semibold text-[#9fb3d1]">{ENDFIELD_GAME.updatedAt}</span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#222d44] bg-[#0b111e]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#222d44] bg-[#161f33] text-[11px] font-black uppercase text-[#cbd5e1]">
                    <th className="px-3 py-2">Code</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2">Rewards</th>
                    <th className="px-3 py-2">Window &amp; Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {ENDFIELD_CODES.map((row) => (
                    <tr key={row.code}>
                      <td className="px-3 py-2.5 font-mono text-xs font-black text-yellow-300 whitespace-nowrap">
                        {row.code}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-black uppercase ${
                            row.status === 'Active'
                              ? 'bg-emerald-400 text-slate-950'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[#e2e8f0]">{row.rewards}</td>
                      <td className="px-3 py-2.5 text-[#9fb3d1]">
                        {row.deadline}
                        {row.platformNote ? ` · ${row.platformNote}` : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
              <h2 className="text-sm font-black text-white">How to Redeem Codes</h2>
              <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#cbd5e1] leading-relaxed">
                <li>Open Settings from the main menu on Talos-II.</li>
                <li>Select the Account / Exchange Code panel (note: <code className="text-yellow-300">ENDFIELD4PC</code> must be entered on the Windows PC client).</li>
                <li>Enter the uppercase serial code cleanly and confirm.</li>
                <li>Claim rewards from your in-game Mailbox within <strong className="text-white">30 days</strong> before mail expiration.</li>
              </ol>
            </section>

            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
              <h2 className="text-sm font-black text-white">Daily Progression Checklist</h2>
              <ul className="space-y-1.5 text-xs text-[#cbd5e1] leading-relaxed">
                <li>• <strong className="text-white">Sanity / Stamina Spend:</strong> Clear promotion/skill material stages before cap overflow.</li>
                <li>• <strong className="text-white">AIC Factory Collect:</strong> Harvest refined ore, power output &amp; workshop crafting batches.</li>
                <li>• <strong className="text-white">FP Shop Exchange:</strong> Grab discounted Headhunting tickets &amp; growth mats via Friendship Credits.</li>
                <li>• <strong className="text-white">Dailies &amp; Battle Pass:</strong> Finish quick tactical objectives for Red Originium income.</li>
              </ul>
            </section>
          </div>
        </div>
      </EndfieldShell>
    </>
  );
}
