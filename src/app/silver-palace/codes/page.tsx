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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SILVER_PALACE_CODES, SILVER_PALACE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Redeem Codes (Dec 14) — Active Launch Rewards',
  description:
    'All 6 active Silver Palace global launch redeem codes: SILVERPALACE1214 (1,600 Reactor Crystals), SP777, SP888, SP1214, SILVERGIFT & SILVERPALACESPB plus PC, PS5 & iOS redemption steps.',
  path: '/silver-palace/codes',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Redeem Codes & Launch Rewards',
  type: 'article',
  keywords: [
    'Silver Palace redeem codes',
    'SILVERPALACE1214',
    'Silver Palace gift codes',
    'SP777 SP888',
  ],
});

export default function SilverPalaceCodesPage() {
  const active = SILVER_PALACE_CODES.filter((c) => c.status === 'Active');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Silver Palace Redeem Codes & Global Launch Gift Guide',
        url: `${SITE_URL}/silver-palace/codes`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Redeem Codes', path: '/silver-palace/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="codes" breadcrumbLabel="Redeem Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/silver-palace-wiki-hero.webp',
            bannerAlt: 'Silver Palace Redeem Codes',
            title: 'Silver Palace Redeem Codes',
            objectPositionClass: 'object-[50%_20%]',
          }}
          sectionTitle={`Active Launch Codes (${active.length})`}
          updatedAt={SILVER_PALACE_GAME.updatedAt}
          accentClass="text-amber-300 border-amber-400/40 hover:border-amber-300"
          codes={SILVER_PALACE_CODES}
          guideBoxes={[
            {
              title: 'PC, Android & PS5 Redemption',
              steps: [
                'Progress through Act 1 Scene 2 to unlock Mailbox and Menu features.',
                'Open the main Menu and tap the Gear Icon (Settings).',
                'Select the Account tab and open Redeem Code.',
                'Paste any code above, confirm, and claim items from your in-game Mailbox.',
              ],
            },
            {
              title: 'iOS Web Redemption Workflow',
              steps: [
                'If no input box appears in the iOS Settings menu, open the official Silver Palace Website Code Exchange page.',
                'Sign in with the same Elementa account bound to your mobile profile.',
                'Verify your server & Detective UID, submit the code, and collect rewards from your in-game Mailbox.',
              ],
            },
          ]}
        />
      </SilverPalaceShell>
    </>
  );
}
