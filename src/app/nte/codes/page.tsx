import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { NteShell } from '@/components/NteShell';
import { NTE_CODES, NTE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Redeem Codes (Ver 1.4 Live) — Active Square Stone Gifts',
  description:
    'All active NTE (Neverness to Everness) serial codes, exact Square Stone rewards, and step-by-step in-game redemption instructions.',
  path: '/nte/codes',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Redeem Codes',
  type: 'article',
  keywords: ['NTE redeem codes', 'Neverness to Everness codes', 'NTE gift codes', 'NTE Square Stones'],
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
        headline: 'NTE (Neverness to Everness) Active Redeem Codes',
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
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'video',
            bannerUrl: NTE_GAME.bannerUrl,
            bannerAlt: 'NTE Redeem Codes',
            title: 'NTE Redeem Codes & Serial Rewards',
            objectPositionClass: 'object-center',
          }}
          sectionTitle={`Active Gift Codes (${active.length})`}
          accentClass="text-purple-300 border-purple-400/40 hover:border-purple-300"
          codes={NTE_CODES}
          expiredTitle={`Expired Archive (${expired.length})`}
          guideBoxes={[
            {
              title: 'How to Redeem Codes in NTE',
              steps: [
                'Finish the opening Hethereau City tutorial to unlock the main Menu screen.',
                'Tap ... (More) in the top-right corner of the Menu and select Redeem Code.',
                'Paste an active code cleanly without spaces, submit, and claim items from the Mail button at the bottom of the Menu.',
              ],
            },
          ]}
        />
      </NteShell>
    </>
  );
}
