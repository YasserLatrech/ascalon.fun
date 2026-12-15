import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { AZUR_PROMILIA_CODES, AZUR_PROMILIA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Active Redeem Codes (AZPR1126) & Rewards',
  description:
    'Active Azur Promilia V1.0 serial codes (AZPR1126), exact rewards & deadlines, and Menu -> Account -> Redeem Code walkthrough.',
  path: '/azur-promilia/codes',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Redeem Codes',
  type: 'article',
  keywords: ['Azur Promilia codes', 'AZPR1126', 'Azur Promilia redeem code'],
});

export default function AzurPromiliaCodesPage() {
  const active = AZUR_PROMILIA_CODES.filter((c) => c.status === 'Active');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia Active Redeem Codes & Rewards',
        url: `${SITE_URL}/azur-promilia/codes`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Redeem Codes', path: '/azur-promilia/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="codes" breadcrumbLabel="Redeem Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: AZUR_PROMILIA_GAME.bannerUrl,
            bannerAlt: 'Azur Promilia Redeem Codes',
            title: 'Azur Promilia Active Redeem Codes',
            objectPositionClass: 'object-[48%_18%]',
          }}
          sectionTitle={`Active Serial Codes (${active.length})`}
          updatedAt={AZUR_PROMILIA_GAME.updatedAt}
          accentClass="text-emerald-300 border-emerald-400/40 hover:border-emerald-300"
          codes={AZUR_PROMILIA_CODES}
          guideBoxes={[
            {
              title: 'How to Redeem Codes in Azur Promilia',
              steps: [
                'Open the main Menu (press ESC on PC).',
                'Tap the Gear Icon (Settings) in the top-left corner.',
                'Go to Account and select Redeem Code.',
                'Enter AZPR1126, confirm, and claim rewards from Mail.',
              ],
            },
            {
              title: 'Pre-Registration Launch Mail Bonus',
              paragraph:
                'Open your Mailbox icon from the main Menu after unlocking Exploration: all V1.0 accounts receive Innocent Traces (Observation pulls), upgrade materials, and free 4★ Anise directly via Mail.',
            },
          ]}
        />
      </AzurPromiliaShell>
    </>
  );
}
