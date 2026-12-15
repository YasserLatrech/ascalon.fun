import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_CODES, ENDFIELD_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Active Redeem Codes & Rewards (ver1.7)',
  description:
    'All active Arknights: Endfield serial codes (ENDFIELD4PC, ENDFIELDGIFT, RETURNOFALL, ALLFIELD), exact rewards & expiry dates, plus Valley IV redemption instructions.',
  path: '/arknights-endfield/codes',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Active Codes',
  type: 'article',
  keywords: [
    'Arknights Endfield codes',
    'ENDFIELDGIFT ENDFIELD4PC',
    'Endfield redeem code',
  ],
});

export default function EndfieldCodesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Active Redeem Codes & How to Redeem',
        url: `${SITE_URL}/arknights-endfield/codes`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Redeem Codes', path: '/arknights-endfield/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="codes" breadcrumbLabel="Redeem Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: ENDFIELD_GAME.bannerUrl,
            bannerAlt: 'Arknights: Endfield Codes',
            title: 'Active Serial Codes & Redeem Guide',
            objectPositionClass: 'object-[50%_22%]',
          }}
          sectionTitle="Serial Codes Tracker"
          updatedAt={ENDFIELD_GAME.updatedAt}
          accentClass="text-yellow-300 border-yellow-400/40 hover:border-yellow-300"
          codes={ENDFIELD_CODES}
          guideBoxes={[
            {
              title: 'How to Redeem Codes',
              steps: [
                'Progress story into the Valley IV region to unlock Mailbox & Exchange features.',
                'Open Settings (3-line Menu -> Gear) from the main hub on Talos-II.',
                'Select Platform & Account -> Exchange Code (note: ENDFIELD4PC must be entered on the Windows PC client).',
                'Enter the uppercase serial code cleanly and claim rewards from your in-game Mailbox within 30 days.',
              ],
            },
            {
              title: 'Daily Progression Checklist',
              bullets: [
                'Sanity / Stamina Spend: Clear promotion/skill material stages before cap overflow.',
                'AIC Factory Collect: Harvest refined ore, power output & workshop crafting batches.',
                'FP Shop Exchange: Grab discounted Headhunting tickets & growth mats via Friendship Credits.',
                'Dailies & Battle Pass: Finish quick tactical objectives for Red Originium income.',
              ],
            },
          ]}
        />
      </EndfieldShell>
    </>
  );
}
