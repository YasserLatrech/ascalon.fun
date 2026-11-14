import React from 'react';
import type { Metadata } from 'next';
import { getSilverPalaceDataset } from '@/di/container';
import { buildPageMetadata, buildSilverPalacePortalJsonLd } from '@/application/seo.service';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SilverPalacePortalMacro } from '@/components/macro/SilverPalacePortalMacro';
import { JsonLd } from '@/components/micro/JsonLd';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Wiki — Dec 14 Release, Characters, Pre-Reg & Parry Guide',
  description:
    'Complete Silver Palace English pre-launch strategy wiki (Global Launch: December 14, 2026): 14 Dichotomy CBT characters, 7 Reactor Attributes, Revelations gacha pity, 20M+ pre-reg rewards & PC/Mobile specs.',
  path: '/silver-palace',
  ogImage: '/banners/silver-palace/hero_silvernia.webp',
  ogImageAlt: 'Silver Palace Strategy Wiki and Release Countdown',
  type: 'website',
  keywords: [
    'Silver Palace wiki',
    'Silver Palace release date',
    'Silver Palace characters',
    'Silver Palace pre registration rewards',
    'Silver Palace gacha pity',
    'Silver Palace PC requirements',
  ],
});

export default function SilverPalacePortalPage() {
  const dataset = getSilverPalaceDataset();

  return (
    <>
      <JsonLd data={buildSilverPalacePortalJsonLd()} />
      <SilverPalaceShell dataset={dataset} activeNav="overview">
        <SilverPalacePortalMacro dataset={dataset} />
      </SilverPalaceShell>
    </>
  );
}
