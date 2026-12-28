import React from 'react';
import type { Metadata, Viewport } from 'next';
import { SITE_NAME, SITE_URL } from '@/application/seo.service';
import { AnalyticsTelemetry } from '@/components/micro/AnalyticsAndAds';
import { ScrollToTopButton } from '@/components/micro/ScrollToTopButton';
import './globals.css';

const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-4836075351959840';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b0e14',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ascalon.fun — Mobile Game Rankings, Release Calendar & Strategy Wiki',
    template: '%s | Ascalon.fun',
  },
  description:
    'Mobile game rankings, upcoming gacha release calendar with 1-vote-per-IP reader polls, App Store charts, and complete English strategy wikis.',
  applicationName: SITE_NAME,
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      en: `${SITE_URL}/`,
      'x-default': `${SITE_URL}/`,
    },
    types: {
      'application/rss+xml': [
        {
          url: `${SITE_URL}/feed.xml`,
          title: 'Ascalon.fun — Gacha Strategy Wikis, Tier Lists & Meta Updates RSS',
        },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    url: `${SITE_URL}/`,
    title: 'Ascalon.fun — Mobile Game Rankings, Release Calendar & Strategy Wiki',
    description:
      'Mobile game rankings, upcoming gacha release calendar with 1-vote-per-IP reader polls, App Store charts, and complete English strategy wikis.',
    images: [
      {
        url: `${SITE_URL}/banners/games/endfield-hero.webp`,
        alt: 'Ascalon.fun Strategy Wiki Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ascalon.fun — Mobile Game Rankings, Release Calendar & Strategy Wiki',
    description:
      'Mobile game rankings, upcoming gacha release calendar with 1-vote-per-IP reader polls, App Store charts, and complete English strategy wikis.',
    images: [`${SITE_URL}/banners/games/endfield-hero.webp`],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/ascalon-logo.svg?v=2', type: 'image/svg+xml' },
      { url: '/brand/ascalon-favicon.png?v=2', sizes: '64x64', type: 'image/png' },
      { url: '/brand/ascalon-logo.png?v=2', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/brand/ascalon-logo.png?v=2',
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  other:
    ADSENSE_CLIENT_ID && ADSENSE_CLIENT_ID !== '0'
      ? { 'google-adsense-account': ADSENSE_CLIENT_ID }
      : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
        />
        {ADSENSE_CLIENT_ID && ADSENSE_CLIENT_ID !== '0' ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="font-sans antialiased">
        {children}
        <ScrollToTopButton />
        <AnalyticsTelemetry />
      </body>
    </html>
  );
}
