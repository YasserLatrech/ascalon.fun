import React from 'react';
import Link from 'next/link';
import { HomeHeader } from '@/components/medium/home/HomeHeader';
import { HomeFooter } from '@/components/medium/home/HomeFooter';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { JsonLd } from '@/components/micro/JsonLd';
import { SITE_LASTMOD_ISO, SITE_URL, buildBreadcrumbNode } from '@/application/seo.service';

export interface PolicySection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: ReadonlyArray<string>;
}

export interface PolicyDocumentViewProps {
  readonly path: string;
  readonly breadcrumbLabel: string;
  readonly title: string;
  readonly intro: string;
  readonly updatedLabel: string;
  readonly sections: ReadonlyArray<PolicySection>;
}

export function PolicyDocumentView({
  path,
  breadcrumbLabel,
  title,
  intro,
  updatedLabel,
  sections,
}: PolicyDocumentViewProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${path}`,
        url: `${SITE_URL}${path}`,
        name: title,
        description: intro,
        inLanguage: 'en',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: breadcrumbLabel, path },
      ]),
    ],
  };

  return (
    <div id="top" className="min-h-screen bg-[#080b12] text-[#e2e8f0]">
      <JsonLd data={jsonLd} />
      <HomeHeader isPortalHome={false} />

      <main className="mx-auto max-w-[900px] px-3 sm:px-4 py-6 space-y-5">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#9fb3d1] flex items-center gap-1.5">
          <Link prefetch={false} href="/" className="text-[#60a5fa] hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-white font-semibold">{breadcrumbLabel}</span>
        </nav>

        <section className="rounded-none border border-[#232e47] bg-[#0e1422] p-4 sm:p-5 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[#38bdf8]">
            Updated {updatedLabel}
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">{title}</h1>
          <p className="geo-summary text-[13.5px] leading-relaxed text-[#dbe7f7]">{intro}</p>
        </section>

        <div className="space-y-4">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="rounded-none border border-[#232e47] bg-[#0e1422] p-4 sm:p-5 space-y-2.5"
            >
              <AppMediaH2 id={`${section.id}-h2`}>{section.heading}</AppMediaH2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[13.5px] leading-[1.7] text-[#cbd5e1]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>

      <HomeFooter />
    </div>
  );
}
