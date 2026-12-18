import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameSubpageJsonLd,
  buildPageMetadata,
} from '@/application/seo.service';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { NteShell } from '@/components/NteShell';
import { NTE_CODES, NTE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Redeem Codes (Ver 1.4 Live) â€” Active Square Stone Gifts',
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

  const jsonLd = buildGameSubpageJsonLd({
    gameName: 'NTE (Neverness to Everness)',
    wikiTitle: 'NTE Wiki',
    hubPath: '/nte',
    path: '/nte/codes',
    breadcrumbLabel: 'Redeem Codes',
    headline: 'NTE (Neverness to Everness) Active Redeem Codes',
    description:
      'All active NTE (Neverness to Everness) serial codes, exact Square Stone rewards, and step-by-step in-game redemption instructions.',
    imageUrl: NTE_GAME.bannerUrl,
    howToName: 'How to Redeem Codes in NTE (Neverness to Everness)',
    howToSteps: [
      { name: 'Complete Hethereau Tutorial', text: 'Finish the opening Hethereau City tutorial to unlock the main Menu screen.' },
      { name: 'Open Redeem Code', text: 'Tap More (...) in the top-right corner of the Menu and select Redeem Code.' },
      { name: 'Submit & Claim Mail', text: 'Paste an active code without spaces, submit, and claim items from Mail.' },
    ],
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="codes" breadcrumbLabel="Redeem Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/nte-wiki-hero.webp',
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
