import React from 'react';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';

export interface FaqEntry {
  readonly q: string;
  readonly a: string;
}

export function FaqAccordion({ items }: { readonly items: ReadonlyArray<FaqEntry> }) {
  if (items.length === 0) return null;
  return (
    <section className="space-y-3">
      <AppMediaH2 id="faq">FAQ</AppMediaH2>
      <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
        {items.map((faq) => (
          <details key={faq.q} className="group px-3 py-2.5 text-[13px]">
            <summary className="cursor-pointer font-bold text-[#60a5fa] group-open:text-[#93c5fd] hover:underline">
              {faq.q}
            </summary>
            <p className="mt-2 text-[#cbd5e1] leading-[1.6]">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
