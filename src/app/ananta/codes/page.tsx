import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { AnantaShell } from '@/components/AnantaShell';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { JsonLd } from '@/components/micro/JsonLd';
import { ANANTA_CODES, ANANTA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA Pre-Registration Rewards & Day-1 Launch Codes Tracker',
  description:
    'All ANANTA pre-registration campaign milestones, launch vehicle & outfit rewards ahead of Jan 15, 2027, plus Day-1 live gift code tracker.',
  path: '/ananta/codes',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Pre-Reg Rewards and Codes',
  type: 'article',
  keywords: [
    'ANANTA redeem codes',
    'ANANTA pre-registration rewards',
    'Project Mugen gift codes',
  ],
});

export default function AnantaCodesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'ANANTA Pre-Registration Milestones & Launch Codes',
        url: `${SITE_URL}/ananta/codes`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'Launch Rewards & Codes', path: '/ananta/codes' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="codes" breadcrumbLabel="Rewards & Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/ananta-wiki-hero.webp',
            bannerAlt: 'ANANTA Launch Rewards and Codes',
            title: 'ANANTA Launch Rewards & Codes',
            objectPositionClass: 'object-[55%_22%]',
          }}
          sectionTitle="Pre-Reg Milestones & Code Watch"
          updatedAt={ANANTA_GAME.updatedAt}
          accentClass="text-sky-300 border-sky-400/40 hover:border-sky-300"
          codes={ANANTA_CODES}
          guideBoxes={[
            {
              title: 'Launch Day Claiming Checklist',
              steps: [
                'Pre-register or wishlist ANANTA on Steam, PlayStation 5, iOS, or Google Play prior to Jan 15, 2027.',
                'Log in with your unified NetEase account so cross-platform cosmetic unlocks sync everywhere.',
                'Complete the opening Nova City ACD sequence to unlock Mailbox rewards and in-game code redemption.',
              ],
            },
          ]}
        />
      </AnantaShell>
    </>
  );
}
