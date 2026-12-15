import React from 'react';
import { AdsterraSlot, type AdsterraSlotVariant } from '@/components/micro/AnalyticsAndAds';

const ADS_ENABLED = process.env.NEXT_PUBLIC_ADSTERRA_ENABLED !== '0';

const RESERVED_BOX_STYLES: Record<AdsterraSlotVariant, string> = {
  leaderboard: 'w-full min-h-[60px] md:min-h-[90px]',
  midbanner: 'w-full min-h-[70px] sm:min-h-[90px]',
  sidebar: 'w-full min-h-[250px]',
  native: 'w-full min-h-[110px]',
  'duo-box': 'w-full min-h-[250px]',
  skyscraper: 'w-[164px] min-h-[600px]',
  'half-skyscraper': 'w-[164px] min-h-[300px]',
};

export interface AdSlotBoxProps {
  readonly variant: AdsterraSlotVariant;
  readonly className?: string;
  readonly minViewportWidth?: number;
}

export function AdSlotBox({
  variant,
  className = '',
  minViewportWidth,
}: AdSlotBoxProps) {
  if (ADS_ENABLED) {
    return (
      <div className={className}>
        <AdsterraSlot variant={variant} minViewportWidth={minViewportWidth} />
      </div>
    );
  }

  return (
    <div
      data-reserved-ad={variant}
      aria-hidden="true"
      className={`relative rounded-none border border-[#1a2234] bg-[#0b0f19]/60 ${RESERVED_BOX_STYLES[variant]} ${className}`}
    >
      <span className="select-none absolute bottom-1 right-1.5 text-[9px] font-medium uppercase tracking-widest text-[#2a364f]">
        SPONSORED
      </span>
    </div>
  );
}
