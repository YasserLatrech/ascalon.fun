import React from 'react';
import Link from 'next/link';
import type { WikiGuideArticle, WikiGuideBlock } from '@/domain/wiki-guide';
import { AppMediaEyecatchBanner, AppMediaH2, AppMediaH3 } from '@/components/micro/AppMediaHeadings';
import { AdSlotBox } from '@/components/micro/AdSlotBox';

export interface WikiGuideArticleViewProps {
  readonly article: WikiGuideArticle;
  readonly backHref: string;
  readonly backLabel: string;
  readonly accentClass?: string;
}

function GuideBlock({ block }: { readonly block: WikiGuideBlock }) {
  switch (block.type) {
    case 'p':
      return <p className="text-[14px] leading-[1.75] text-[#dbe7f7]">{block.text}</p>;
    case 'note':
      return (
        <p className="rounded-none border-l-[3px] border-[#fbbf24] bg-[#161f33] px-3 py-2 text-[13.5px] leading-relaxed text-[#f1f5f9]">
          {block.text}
        </p>
      );
    case 'list':
      return (
        <div className="rounded-none border border-[#232e47] bg-[#0e1422]">
          {block.title && (
            <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[13px] font-black text-[#f8fafc]">
              {block.title}
            </div>
          )}
          <ul className="divide-y divide-[#1e293b]">
            {block.items.map((item, i) => (
              <li key={`${i}-${item.slice(0, 24)}`} className="flex gap-2 px-3 py-2 text-[13.5px] leading-relaxed text-[#dbe7f7]">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'table':
      return (
        <div className="w-full overflow-x-auto rounded-none border border-[#232e47]">
          <table className="w-full table-fixed border-collapse text-[12px] sm:text-[13px]">
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-[#1e293b] last:border-b-0">
                  {row.map((cell, c) => {
                    const Tag = cell.header ? 'th' : 'td';
                    const inner = (
                      <span className="flex flex-col items-center gap-1 sm:flex-row sm:items-center sm:gap-2">
                        {cell.img && (
                          <img
                            src={cell.img}
                            alt={cell.text}
                            className="h-[50px] w-[50px] shrink-0 rounded-[3px] object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        {cell.text && <span>{cell.text}</span>}
                      </span>
                    );
                    return (
                      <Tag
                        key={c}
                        className={
                          cell.header
                            ? 'bg-[#161f33] px-2.5 py-2 text-left text-[12.5px] font-black text-[#f8fafc] align-middle'
                            : 'bg-[#0e1422] px-2.5 py-2 text-left leading-relaxed text-[#dbe7f7] align-middle'
                        }
                      >
                        {cell.href ? (
                          <Link prefetch={false} href={cell.href} className="text-[#60a5fa] hover:underline">
                            {inner}
                          </Link>
                        ) : (
                          inner
                        )}
                      </Tag>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'img': {
      const maxW = block.width && block.width > 0 ? Math.min(block.width, 600) : 600;
      return (
        <figure className="mx-auto w-full" style={{ maxWidth: `${maxW}px` }}>
          <img
            src={block.src}
            alt={block.alt}
            width={block.width || undefined}
            height={block.height || undefined}
            className="block h-auto w-full rounded-none border border-[#232e47] bg-[#080b12]"
            loading="lazy"
            decoding="async"
          />
        </figure>
      );
    }
    default:
      return null;
  }
}

export function WikiGuideArticleView({ article, backHref, backLabel }: WikiGuideArticleViewProps) {
  const toc = article.sections.filter((s) => s.level === 2);
  const midSectionIdx = article.sections.length >= 4 ? Math.floor(article.sections.length / 2) - 1 : -1;

  return (
    <article className="space-y-4">
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-bold">
          <span className="rounded-[2px] border border-[#334155] bg-[#1e293b] px-1.5 py-0.5 text-[#38bdf8]">
            {article.category}
          </span>
          <span className="text-[#94a3b8]">Updated {article.updatedAt}</span>
        </div>
        <h1 className="text-[19px] sm:text-[21px] font-black leading-snug tracking-tight text-white">{article.title}</h1>
        {article.eyecatch && <AppMediaEyecatchBanner src={article.eyecatch.src} alt={article.eyecatch.alt} />}
        <p className="geo-summary text-[14px] leading-[1.75] text-[#cbd5e1]">{article.lead}</p>
      </header>

      {toc.length > 2 && (
        <nav aria-label="Contents" className="rounded-none border border-[#232e47] bg-[#0e1422]">
          <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[13px] font-black text-[#f8fafc]">
            Contents
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 px-3 py-2">
            {toc.map((s, i) => (
              <li key={s.id} className="py-1 text-[13px]">
                <a href={`#${s.id}`} className="text-[#60a5fa] hover:text-[#93c5fd] hover:underline">
                  {i + 1}. {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <AdSlotBox variant="midbanner" />

      {article.sections.map((section, sectionIdx) => (
        <React.Fragment key={section.id}>
          <section className="space-y-3">
            {section.level === 2 ? (
              <AppMediaH2 id={section.id}>{section.heading}</AppMediaH2>
            ) : (
              <AppMediaH3 id={section.id}>{section.heading}</AppMediaH3>
            )}
            {section.blocks.map((block, i) => (
              <GuideBlock key={`${section.id}-${i}`} block={block} />
            ))}
          </section>
          {sectionIdx === midSectionIdx && <AdSlotBox variant="native" />}
        </React.Fragment>
      ))}

      <div className="pt-1">
        <Link
          prefetch={false}
          href={backHref}
          className="inline-flex items-center text-[13px] font-bold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
        >
          ← {backLabel}
        </Link>
      </div>
    </article>
  );
}
