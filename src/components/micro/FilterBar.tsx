'use client';

import React from 'react';

export interface FilterOption {
  readonly value: string;
  readonly label: string;
}

export interface FilterBarProps {
  readonly options: ReadonlyArray<FilterOption>;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly secondaryOptions?: ReadonlyArray<FilterOption>;
  readonly secondaryValue?: string;
  readonly onSecondaryChange?: (value: string) => void;
  readonly searchQuery?: string;
  readonly onSearchChange?: (value: string) => void;
  readonly searchPlaceholder?: string;
  readonly compact?: boolean;
  readonly allowDeselect?: boolean;
}

export function FilterBar({
  options,
  value,
  onChange,
  secondaryOptions,
  secondaryValue,
  onSecondaryChange,
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Search...',
  compact = false,
  allowDeselect = true,
}: FilterBarProps) {
  const handleSelect = (
    optValue: string,
    currentValue: string | undefined,
    cb: (val: string) => void,
  ) => {
    if (allowDeselect && optValue === currentValue && optValue !== 'ALL') {
      cb('ALL');
      return;
    }
    cb(optValue);
  };

  const primaryButtons = (
    <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 min-w-0">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => handleSelect(opt.value, value, onChange)}
            className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] font-extrabold transition-colors ${
              active
                ? 'bg-[#2563eb] text-white border border-[#3b82f6]'
                : 'border border-[#243049] bg-[#161f33] text-[#cbd5e1] hover:bg-[#1e293b]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );

  const secondaryButtons =
    secondaryOptions && secondaryOptions.length > 0 && onSecondaryChange ? (
      <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 min-w-0 sm:border-l sm:border-[#243049] sm:pl-2">
        {secondaryOptions.map((opt) => {
          const active = secondaryValue === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSelect(opt.value, secondaryValue, onSecondaryChange)}
              className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] font-bold transition-colors ${
                active
                  ? 'bg-[#0ea5e9] text-slate-950 font-black border border-[#38bdf8]'
                  : 'border border-[#243049] bg-[#161f33] text-[#cbd5e1] hover:bg-[#1e293b]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    ) : null;

  if (compact) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
        {primaryButtons}
        {secondaryButtons}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-[#243049] bg-[#111726] p-2.5 sm:flex-row sm:items-center sm:justify-between min-w-0">
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 min-w-0">
        {primaryButtons}
        {secondaryButtons}
      </div>

      {onSearchChange !== undefined && (
        <input
          type="search"
          value={searchQuery ?? ''}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full sm:w-44 shrink-0 rounded-md border border-[#243049] bg-[#0b111e] px-2.5 py-1 text-xs text-white placeholder-[#7c8ea8] focus:border-[#3b82f6] focus:outline-none"
        />
      )}
    </div>
  );
}
