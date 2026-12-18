import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameSubpageJsonLd,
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

  const jsonLd = buildGameSubpageJsonLd({
    gameName: 'Azur Promilia',
    wikiTitle: 'Azur Promilia Wiki',
    hubPath: '/azur-promilia',
    path: '/azur-promilia/codes',
    breadcrumbLabel: 'Redeem Codes',
    headline: 'Azur Promilia Active Redeem Codes & Rewards',
    description:
      'Active Azur Promilia V1.0 serial codes (AZPR1126), exact rewards & deadlines, and Menu -> Account -> Redeem Code walkthrough.',
    imageUrl: AZUR_PROMILIA_GAME.bannerUrl,
    howToName: 'How to Redeem Codes in Azur Promilia',
    howToSteps: [
      { name: 'Open Main Menu', text: 'Open the main Menu (press ESC on PC) and tap Settings (Gear Icon).' },
      { name: 'Select Account -> Redeem Code', text: 'Open the Account section and choose Redeem Code.' },
      { name: 'Enter Code & Claim Mail', text: 'Enter AZPR1126, confirm redemption, and collect rewards from your in-game Mail.' },
    ],
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="codes" breadcrumbLabel="Redeem Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/azur-promilia-wiki-hero.webp',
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
                'Open your Mailbox icon from the main Menu after unlocking Exploration: all V1.0 accounts receive Innocent Traces (Observation pulls), upgrade materials, and free 4â˜… Anise directly via Mail.',
            },
          ]}
        />
      </AzurPromiliaShell>
    </>
  );
}
