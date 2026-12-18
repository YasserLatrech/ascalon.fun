import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameSubpageJsonLd,
  buildPageMetadata,
} from '@/application/seo.service';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { StellaSoraShell } from '@/components/StellaSoraShell';
import { STELLA_SORA_CODES, STELLA_SORA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Serial Codes & How to Redeem (Official UID Guide)',
  description:
    'How to redeem serial codes in Stella Sora (official web UID portal) plus live code tracking and past campaign archive.',
  path: '/stella-sora/codes',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Serial Codes Guide',
  type: 'article',
  keywords: ['Stella Sora codes', 'Stella Sora serial code', 'Stella Sora redeem UID'],
});

export default function StellaSoraCodesPage() {
  const jsonLd = buildGameSubpageJsonLd({
    gameName: 'Stella Sora',
    wikiTitle: 'Stella Sora Wiki',
    hubPath: '/stella-sora',
    path: '/stella-sora/codes',
    breadcrumbLabel: 'Serial Codes',
    headline: 'Stella Sora Serial Codes & UID Portal Redemption Guide',
    description:
      'How to redeem serial codes in Stella Sora via the official web UID portal plus live code status and campaign archive.',
    imageUrl: STELLA_SORA_GAME.bannerUrl,
    howToName: 'How to Redeem Stella Sora Serial Codes',
    howToSteps: [
      { name: 'Open Official UID Portal', text: 'Visit the official Stella Sora portal website and open More -> Serial Code Exchange.' },
      { name: 'Enter Player UID & Code', text: 'Copy your in-game Player UID from your profile card and enter the active campaign code.' },
      { name: 'Collect Mailbox Rewards', text: 'Confirm submission and collect Star Shards and gift boxes from your in-game mailbox.' },
    ],
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="codes" breadcrumbLabel="Serial Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/stella-sora-wiki-hero.webp',
            bannerAlt: 'Stella Sora Serial Codes',
            title: 'Stella Sora Serial Codes & Redemption Guide',
            objectPositionClass: 'object-center',
          }}
          sectionTitle="Serial Code Status"
          introNote="No permanent common serial code is currently live. Watch official Yostar livestream announcements for the next drop."
          accentClass="text-rose-300 border-rose-400/40 hover:border-rose-300"
          codes={STELLA_SORA_CODES}
          expiredTitle="Past Campaign Archive"
          guideBoxes={[
            {
              title: 'How to Redeem Stella Sora Serial Codes',
              steps: [
                'Visit the official Stella Sora portal website and open More -> Serial Code Exchange.',
                'Copy your in-game Player UID from your profile card and enter the campaign code.',
                'Confirm submission and collect Star Shards and gift boxes from your in-game mailbox.',
              ],
            },
          ]}
        />
      </StellaSoraShell>
    </>
  );
}
