import React from 'react';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { CopyCodeButton } from '@/components/micro/CopyCodeButton';
import { GameHeaderBanner, type GameHeaderBannerProps } from '@/components/micro/GameHeaderBanner';

export interface RedeemCodeEntry {
  readonly code: string;
  readonly status: string;
  readonly rewards: string;
  readonly deadline: string;
  readonly platformNote?: string;
}

export interface RedeemGuideBox {
  readonly title: string;
  readonly steps?: ReadonlyArray<string>;
  readonly bullets?: ReadonlyArray<string>;
  readonly paragraph?: string;
}

export interface RedeemCodesViewProps {
  readonly banner: GameHeaderBannerProps;
  readonly sectionTitle: string;
  readonly updatedAt?: string;
  readonly introNote?: string;
  readonly accentClass?: string;
  readonly codes: ReadonlyArray<RedeemCodeEntry>;
  readonly expiredTitle?: string;
  readonly guideBoxes: ReadonlyArray<RedeemGuideBox>;
}

export function RedeemCodesView({
  banner,
  sectionTitle,
  updatedAt,
  introNote,
  accentClass = 'text-amber-300 border-amber-400/40 hover:border-amber-300',
  codes,
  expiredTitle,
  guideBoxes,
}: RedeemCodesViewProps) {
  const activeOrUpcoming = codes.filter((c) => c.status !== 'Expired');
  const expired = codes.filter((c) => c.status === 'Expired');

  return (
    <div className="space-y-5">
      <GameHeaderBanner {...banner} />

      <section className="space-y-3">
        <AppMediaH2>{sectionTitle}</AppMediaH2>
        <div className="space-y-1.5">
          {updatedAt && (
            <div className="text-[11.5px] font-semibold text-[#9fb3d1]">{updatedAt}</div>
          )}
          <p className="geo-summary text-[13px] text-[#cbd5e1] leading-relaxed">
            {introNote ||
              `Live status tracker, active rewards, and account redemption steps for ${banner.title}.`}
          </p>
        </div>

        {activeOrUpcoming.length > 0 && (
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
            {activeOrUpcoming.map((c) => (
              <div
                key={c.code}
                className="grid grid-cols-1 sm:grid-cols-[185px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#232e47] text-xs"
              >
                <div className="flex items-center justify-between sm:flex-col sm:items-start sm:justify-center gap-1.5 bg-[#12192b] p-2.5">
                  {c.status === 'Active' ? (
                    <CopyCodeButton code={c.code} accentClass={accentClass} />
                  ) : (
                    <span className="font-mono font-black text-sky-300">{c.code}</span>
                  )}
                  <span className="rounded-[2px] bg-[#161f33] border border-[#232e47] px-1.5 py-0.5 text-[10px] font-bold text-[#93c5fd]">
                    {c.status}
                  </span>
                </div>
                <div className="p-2.5 space-y-1">
                  <div className="text-[#e2e8f0] leading-relaxed font-medium">{c.rewards}</div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#9fb3d1]">
                    <span>{c.deadline}</span>
                    {c.platformNote && (
                      <span className="text-amber-300/90 font-semibold">{c.platformNote}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {guideBoxes.length > 0 && (
        <div className="space-y-3">
          {guideBoxes.map((box) => (
            <section
              key={box.title}
              className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2"
            >
              <h2 className="text-[13.5px] font-black text-white">{box.title}</h2>
              {box.paragraph && (
                <p className="text-[12.5px] text-[#cbd5e1] leading-relaxed">{box.paragraph}</p>
              )}
              {box.steps && (
                <ol className="list-decimal list-inside space-y-1.5 text-[12.5px] text-[#cbd5e1] leading-relaxed">
                  {box.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
              {box.bullets && (
                <ul className="space-y-1.5 text-[12.5px] text-[#cbd5e1] leading-relaxed">
                  {box.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}

      <section className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2">
        <h2 className="text-[13.5px] font-black text-white">
          Redemption Rules &amp; Common Error Fixes
        </h2>
        <ul className="space-y-1.5 text-[12.5px] text-[#cbd5e1] leading-relaxed">
          <li>
            • <strong className="text-white">Exact Case &amp; Whitespace:</strong> Enter codes
            verbatim without leading or trailing spaces; use the Copy button when available.
          </li>
          <li>
            • <strong className="text-white">One Redemption Per Account:</strong> Most launch and
            livestream gift codes can only be claimed once per game UID or regional server account.
          </li>
          <li>
            • <strong className="text-white">Mailbox Expiration Window:</strong> Claim delivered
            currencies and tickets from your in-game mail promptly before scheduled maintenance or
            event deadlines.
          </li>
          <li>
            • <strong className="text-white">Official Source Tracking &amp; Refresh:</strong> If a
            newly redeemed code returns no mailbox pop-up immediately after submission, restart the
            game client and re-open your in-game mail log; expired or region-locked livestream
            coupons automatically move to the archive section below once verified inactive.
          </li>
        </ul>
      </section>

      {expired.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-[13.5px] font-black text-[#9fb3d1]">
            {expiredTitle || 'Expired Archive'}
          </h2>
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0b111e] divide-y divide-[#1e293b]">
            {expired.map((c) => (
              <div
                key={c.code}
                className="grid grid-cols-1 sm:grid-cols-[185px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#1e293b] text-xs text-[#9fb3d1]"
              >
                <div className="p-2.5 font-mono font-bold line-through">{c.code}</div>
                <div className="p-2.5 space-y-0.5">
                  <div>{c.rewards}</div>
                  <div className="text-[11px]">{c.deadline}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
