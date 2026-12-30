import type { NextConfig } from 'next';
import path from 'path';

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // Adsterra Anti-Adblock loaders (bauval.org, abscloud.org) rotate creative/script CDN hosts and invoke dynamic eval wrappers.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.google-analytics.com https://bauval.org https://*.bauval.org https://abscloud.org https://*.abscloud.org https://cdn.cloudvideosa.com https://*.cloudvideosa.com https://*.highperformanceformat.com https://*.effectivegatecpm.com https://*.profitablecpmrate.com https://*.topcreativeformat.com https://*.adsterratech.com https:",
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https://tool.matomeroyal.com https://appmedia.jp https://cdn.cloudvideosa.com https://*.cloudvideosa.com https:",
  "font-src 'self' data: https:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://bauval.org https://*.bauval.org https://abscloud.org https://*.abscloud.org https://cdn.cloudvideosa.com https://*.cloudvideosa.com https:",
  "frame-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const SECURITY_HEADERS = [
  {
    key: 'Content-Security-Policy',
    value: CONTENT_SECURITY_POLICY,
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()',
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'appmedia.jp',
      },
      {
        protocol: 'https',
        hostname: 'is1-ssl.mzstatic.com',
      },
    ],
  },
  async headers() {
    const sitemapXmlHeaders = [
      {
        key: 'Content-Type',
        value: 'application/xml; charset=utf-8',
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'Cache-Control',
        value: 'public, max-age=3600, s-maxage=3600',
      },
    ];

    return [
      {
        source: '/((?!sitemap\\.xml$|sitemap-index\\.xml$|sitemaps/|feed\\.xml$|robots\\.txt$).*)',
        headers: SECURITY_HEADERS,
      },
      {
        source: '/banners/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'cross-origin',
          },
        ],
      },
      {
        source: '/brand/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'cross-origin',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: sitemapXmlHeaders,
      },
      {
        source: '/sitemap-index.xml',
        headers: sitemapXmlHeaders,
      },
      {
        source: '/sitemaps/:slug',
        headers: sitemapXmlHeaders,
      },
      {
        source: '/feed.xml',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/rss+xml; charset=utf-8',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, must-revalidate',
          },
        ],
      },
    ];
  },
  async redirects() {
    const standardWikiSlugs = [
      'blue-archive',
      'wizardry-daphne',
      'g-generation-eternal',
      'fate-grand-order',
      'arknights',
      'slime-isekai-memories',
      'puzzle-and-dragons',
      'pixel-heroes',
      'bang-dream-on',
    ];
    return [
      {
        source: '/apple-touch-icon-precomposed.png',
        destination: '/apple-touch-icon.png',
        permanent: true,
      },
      {
        source: '/sitemap-ascalon.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/sitemap-main.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/starsavior/characters/wedding-carmen',
        destination: '/starsavior/characters/bride-carmen',
        permanent: true,
      },
      ...standardWikiSlugs.map((slug) => ({
        source: `/${slug}/guides`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
