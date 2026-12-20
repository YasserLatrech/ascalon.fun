import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameSubpageJsonLd,
  buildPageMetadata,
} from '@/application/seo.service';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SILVER_PALACE_CODES, SILVER_PALACE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Redeem Codes (Dec 20) — 7 Active Launch Rewards',
  description:
    'All 7 active Silver Palace global launch redeem codes: SILVERPALACE1214 (1,600 Reactor Crystals), JPOOH, SP777, SP888, SP1214, SILVERGIFT & SILVERPALACESPB plus PC, PS5 & iOS steps.',
  path: '/silver-palace/codes',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Redeem Codes & Launch Rewards',
  type: 'article',
  keywords: [
    'Silver Palace redeem codes',
    'SILVERPALACE1214',
    'JPOOH',
    'Silver Palace gift codes',
    'SP777 SP888',
  ],
});

export default function SilverPalaceCodesPage() {
  const active = SILVER_PALACE_CODES.filter((c) => c.status === 'Active');

  const jsonLd = buildGameSubpageJsonLd({
    gameName: 'Silver Palace',
    wikiTitle: 'Silver Palace Wiki',
    hubPath: '/silver-palace',
    path: '/silver-palace/codes',
    breadcrumbLabel: 'Redeem Codes',
    headline: 'Silver Palace Redeem Codes & Global Launch Gift Guide',
    description:
      'All active Silver Palace global launch redeem codes, Reactor Crystal rewards, and PC, PS5, Android, and iOS redemption instructions.',
    imageUrl: SILVER_PALACE_GAME.bannerUrl,
    howToName: 'How to Redeem Silver Palace Codes',
    howToSteps: [
      { name: 'Unlock Mailbox & Menu', text: 'Progress through Act 1 Scene 2 to unlock Mailbox and Menu features.' },
      { name: 'Open Settings -> Account', text: 'Open the main Menu, tap Settings (Gear Icon), and select Account -> Redeem Code.' },
      { name: 'Enter Code & Claim', text: 'Paste an active code cleanly, confirm, and collect rewards from your in-game Mailbox.' },
    ],
  });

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
