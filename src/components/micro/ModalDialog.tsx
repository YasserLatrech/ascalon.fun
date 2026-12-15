'use client';

import React, { useEffect } from 'react';

export interface ModalDialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly header: React.ReactNode;
  readonly footer?: React.ReactNode;
  readonly maxWidthClass?: string;
  readonly children: React.ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  header,
  footer,
  maxWidthClass = 'max-w-xl',
  children,
}: ModalDialogProps) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${maxWidthClass} max-h-[88dvh] overflow-y-auto overscroll-contain rounded-xl border border-[#3b82f6]/60 bg-[#111726] p-4 sm:p-5 shadow-2xl space-y-4`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#1e293b] pb-3">
          <div className="min-w-0 flex-1">{header}</div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg border border-[#334155] bg-[#1e293b] px-2.5 py-1 text-[12.5px] font-extrabold text-white hover:bg-[#334155] transition-colors"
          >
            ✕ Close
          </button>
        </div>

        <div className="space-y-4">{children}</div>

        {footer && (
          <div className="border-t border-[#1e293b] pt-3">{footer}</div>
        )}
      </div>
    </div>
  );
}
