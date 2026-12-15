'use client';

import React, { useState } from 'react';

interface CopyCodeButtonProps {
  readonly code: string;
  readonly accentClass?: string;
  readonly compact?: boolean;
}

export function CopyCodeButton({
  code,
  accentClass = 'text-emerald-300 border-emerald-400/35 hover:border-emerald-400/80',
  compact = false,
}: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else if (typeof document !== 'undefined') {
        const el = document.createElement('textarea');
        el.value = code;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={`Copy redeem code ${code}`}
      className={`inline-flex items-center gap-2 rounded-lg border bg-[#0b111e] font-mono font-black transition-colors ${
        compact ? 'min-h-[32px] px-2.5 py-1 text-[11px]' : 'min-h-[36px] px-3 py-1.5 text-xs'
      } ${
        copied
          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
          : accentClass
      }`}
    >
      <span>{code}</span>
      <span
        aria-live="polite"
        className={`rounded px-1.5 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-wide ${
          copied
            ? 'bg-emerald-400 text-slate-950'
            : 'bg-[#1a2438] text-[#cbd5e1]'
        }`}
      >
        {copied ? 'Copied!' : 'Copy'}
      </span>
    </button>
  );
}
