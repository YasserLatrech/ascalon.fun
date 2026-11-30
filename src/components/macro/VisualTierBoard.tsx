'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface VisualBoardGroup {
  readonly id: string;
  readonly label: string;
  readonly badgeClass: string;
  readonly accentBorderClass?: string;
}

export interface VisualBoardMeta {
  readonly label: string;
  readonly value: string;
}

export interface VisualBoardItem {
  readonly slug: string;
  readonly name: string;
  readonly group: string;
  readonly tag: string;
  readonly tagClass?: string;
  readonly shortRole: string;
  readonly portraitUrl?: string;
  readonly fullArtUrl?: string;
  readonly accentGradient?: string;
  readonly summary: string;
  readonly detailHref?: string;
  readonly meta?: ReadonlyArray<VisualBoardMeta>;
}

interface VisualTierBoardProps {
  readonly groups: ReadonlyArray<VisualBoardGroup>;
  readonly items: ReadonlyArray<VisualBoardItem>;
  readonly searchPlaceholder?: string;
  readonly filterLabel?: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.5;
const WHEEL_STEP = 0.25;

function clampZoom(value: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(value.toFixed(2))));
}

function clampPan(
  x: number,
  y: number,
  zoom: number,
  maxRadius: number
): { x: number; y: number } {
  if (zoom <= MIN_ZOOM) return { x: 0, y: 0 };
  const limit = Math.round((zoom - MIN_ZOOM) * maxRadius);
  return {
    x: Math.max(-limit, Math.min(limit, x)),
    y: Math.max(-limit, Math.min(limit, y)),
  };
}

function getInitials(name: string): string {
  const parts = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

interface ZoomableArtStageProps {
  readonly item: VisualBoardItem;
  readonly zoom: number;
  readonly pan: { readonly x: number; readonly y: number };
  readonly isFullscreen: boolean;
  readonly onZoomChange: (nextZoom: number) => void;
  readonly onPanChange: (nextPan: { x: number; y: number }) => void;
  readonly onToggleFullscreen: () => void;
}

function ZoomableArtStage({
  item,
  zoom,
  pan,
  isFullscreen,
  onZoomChange,
  onPanChange,
  onToggleFullscreen,
}: ZoomableArtStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragOriginRef = useRef<{ pointerX: number; pointerY: number; panX: number; panY: number } | null>(
    null
  );
  const dragMovedRef = useRef<boolean>(false);

  const artSrc = item.fullArtUrl || item.portraitUrl;
  const maxPanRadius = isFullscreen ? 360 : 190;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY < 0 ? WHEEL_STEP : -WHEEL_STEP;
      const nextZoom = clampZoom(zoom + delta);
      onZoomChange(nextZoom);
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [zoom, onZoomChange]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || zoom <= MIN_ZOOM) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragMovedRef.current = false;
    dragOriginRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    if (!isDragging || !origin) return;
    const dx = event.clientX - origin.pointerX;
    const dy = event.clientY - origin.pointerY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragMovedRef.current = true;
    }
    onPanChange(clampPan(origin.panX + dx, origin.panY + dy, zoom, maxPanRadius));
  };

  const endDrag = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const handleStageClick = () => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    onZoomChange(zoom <= MIN_ZOOM ? 2 : MIN_ZOOM);
  };

  return (
    <div
      className={`relative flex flex-col overflow-hidden bg-gradient-to-b from-[#131d33] via-[#0c1425] to-[#080d18] ${
        isFullscreen ? 'flex-1 min-h-0 w-full' : 'h-[290px] sm:h-[470px] w-full'
      }`}
    >
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={handleStageClick}
        title={zoom > MIN_ZOOM ? 'Drag to pan · Click to reset' : 'Click or scroll to zoom'}
        className={`relative flex flex-1 items-center justify-center overflow-hidden p-3 touch-none select-none ${
          zoom > MIN_ZOOM
            ? isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab'
            : 'cursor-zoom-in'
        }`}
      >
        {artSrc ? (
          <img
            src={artSrc}
            alt={item.name}
            draggable={false}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
            className={`max-h-full max-w-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)] ${
              isDragging ? '' : 'transition-transform duration-150 ease-out'
            }`}
          />
        ) : (
          <div
            className={`flex h-40 w-40 items-center justify-center rounded-2xl bg-gradient-to-br ${
              item.accentGradient || 'from-slate-800 via-slate-900 to-slate-950'
            }`}
          >
            <span className="text-4xl font-black text-white/90">{getInitials(item.name)}</span>
          </div>
        )}
      </div>

      {/* Floating Zoom & Fullscreen Toolbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="pointer-events-auto absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#2d3c5c] bg-slate-950/90 px-2 py-1 shadow-xl backdrop-blur-md"
      >
        <button
          type="button"
          disabled={zoom <= MIN_ZOOM}
          onClick={() => onZoomChange(clampZoom(zoom - ZOOM_STEP))}
          aria-label="Zoom out"
          className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-slate-200 transition-colors hover:bg-[#1e2a44] disabled:opacity-35 disabled:hover:bg-transparent"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => onZoomChange(MIN_ZOOM)}
          aria-label="Reset zoom"
          className="min-w-[46px] rounded-full px-1.5 py-0.5 text-center text-[11px] font-extrabold text-amber-300 transition-colors hover:bg-[#1e2a44]"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          disabled={zoom >= MAX_ZOOM}
          onClick={() => onZoomChange(clampZoom(zoom + ZOOM_STEP))}
          aria-label="Zoom in"
          className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-slate-200 transition-colors hover:bg-[#1e2a44] disabled:opacity-35 disabled:hover:bg-transparent"
        >
          +
        </button>
        <span className="mx-0.5 h-3.5 w-px bg-[#2d3c5c]" />
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
          className="rounded-full px-2 py-0.5 text-[11px] font-bold text-sky-300 transition-colors hover:bg-[#1e2a44]"
        >
          {isFullscreen ? 'Exit Full' : 'Fullscreen'}
        </button>
      </div>
    </div>
  );
}

export function VisualTierBoard({
  groups,
  items,
  searchPlaceholder = 'Filter character...',
  filterLabel = 'All',
}: VisualTierBoardProps) {
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [activeItem, setActiveItem] = useState<VisualBoardItem | null>(null);
  const [zoom, setZoom] = useState<number>(MIN_ZOOM);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const availableTags = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of items) {
      if (!seen.has(item.tag)) {
        seen.add(item.tag);
        list.push(item.tag);
      }
    }
    return list;
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedTag !== 'ALL' && item.tag !== selectedTag) return false;
      if (!normalized) return true;
      return (
        item.name.toLowerCase().includes(normalized) ||
        item.shortRole.toLowerCase().includes(normalized) ||
        item.tag.toLowerCase().includes(normalized) ||
        (item.meta?.some((m) => m.value.toLowerCase().includes(normalized)) ?? false)
      );
    });
  }, [items, selectedTag, query]);

  const resetViewport = useCallback(() => {
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  }, []);

  const handleZoomChange = useCallback(
    (nextZoom: number) => {
      const clamped = clampZoom(nextZoom);
      setZoom(clamped);
      if (clamped <= MIN_ZOOM) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan((prev) => clampPan(prev.x, prev.y, clamped, isFullscreen ? 360 : 190));
      }
    },
    [isFullscreen]
  );

  const openItem = useCallback(
    (item: VisualBoardItem) => {
      resetViewport();
      setIsFullscreen(false);
      setActiveItem(item);
    },
    [resetViewport]
  );

  const closeModal = useCallback(() => {
    setIsFullscreen(false);
    resetViewport();
    setActiveItem(null);
  }, [resetViewport]);

  const activeIndex = useMemo(() => {
    if (!activeItem) return -1;
    const idx = filteredItems.findIndex((entry) => entry.slug === activeItem.slug);
    return idx >= 0 ? idx : items.findIndex((entry) => entry.slug === activeItem.slug);
  }, [activeItem, filteredItems, items]);

  const navList = useMemo(() => {
    if (filteredItems.some((entry) => entry.slug === activeItem?.slug)) return filteredItems;
    return items;
  }, [filteredItems, items, activeItem]);

  const stepCharacter = useCallback(
    (delta: number) => {
      if (navList.length <= 1 || activeIndex < 0) return;
      const nextIndex = (activeIndex + delta + navList.length) % navList.length;
      resetViewport();
      setActiveItem(navList[nextIndex]);
    },
    [navList, activeIndex, resetViewport]
  );

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
          resetViewport();
        } else {
          closeModal();
        }
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepCharacter(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepCharacter(1);
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        handleZoomChange(zoom + ZOOM_STEP);
      } else if (event.key === '-') {
        event.preventDefault();
        handleZoomChange(zoom - ZOOM_STEP);
      } else if (event.key === '0') {
        event.preventDefault();
        resetViewport();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, isFullscreen, zoom, closeModal, stepCharacter, handleZoomChange, resetViewport]);

  return (
    <div className="space-y-3">
      {/* Compact filter bar */}
      <div className="flex flex-col gap-2 rounded-lg border border-[#243049] bg-[#111726] p-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setSelectedTag('ALL')}
            style={selectedTag === 'ALL' ? { color: '#020617' } : undefined}
            className={`rounded-md px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
              selectedTag === 'ALL'
                ? 'bg-amber-400 border border-amber-300'
                : 'border border-[#26334d] bg-[#1a2235] text-[#cbd5e1] hover:bg-[#232f48]'
            }`}
          >
            {filterLabel} ({items.length})
          </button>
          {availableTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(active ? 'ALL' : tag)}
                style={active ? { color: '#020617' } : undefined}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-sky-400 border border-sky-300'
                    : 'border border-[#26334d] bg-[#1a2235] text-[#cbd5e1] hover:bg-[#232f48]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full sm:w-44 rounded-md border border-[#2a3854] bg-[#0b111e] px-2.5 py-1 text-xs text-white placeholder-[#7c8ea8] focus:border-sky-400 focus:outline-none"
          />
          <span className="text-[11px] font-medium text-[#9fb3d1] whitespace-nowrap">
            {filteredItems.length}/{items.length}
          </span>
        </div>
      </div>

      {/* Tier / Status Bands */}
      <div className="space-y-2.5">
        {groups.map((group) => {
          const bandItems = filteredItems.filter((item) => item.group === group.id);
          if (bandItems.length === 0) return null;
          return (
            <section
              key={group.id}
              className="overflow-hidden rounded-xl border border-[#243049] bg-[#111726]"
            >
              <div className="flex flex-col sm:flex-row">
                <div
                  className={`flex items-center justify-between sm:w-20 sm:shrink-0 sm:flex-col sm:justify-center px-3 py-1.5 sm:py-3 font-black tracking-tight ${group.badgeClass}`}
                >
                  <span className="text-sm sm:text-xl leading-none">{group.label}</span>
                  <span className="text-[10px] font-bold opacity-80 sm:mt-1">
                    {bandItems.length}
                  </span>
                </div>

                <div className="flex-1 p-2 sm:p-2.5">
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7">
                    {bandItems.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => openItem(item)}
                        className="group flex flex-col overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] text-left transition-colors hover:border-sky-400/70 focus:outline-none focus:ring-2 focus:ring-sky-400"
                      >
                        <div className="relative aspect-square w-full overflow-hidden bg-[#0b111e]">
                          {item.portraitUrl ? (
                            <img
                              src={item.portraitUrl}
                              alt={item.name}
                              loading="eager"
                              decoding="sync"
                              className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                            />
                          ) : (
                            <div
                              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${
                                item.accentGradient || 'from-slate-800 via-slate-900 to-slate-950'
                              }`}
                            >
                              <span
                                className={`absolute left-1 top-1 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                                  item.tagClass || 'bg-slate-950/80 text-slate-100 border border-white/15'
                                }`}
                              >
                                {item.tag}
                              </span>
                              <span className="text-xl sm:text-2xl font-black tracking-tighter text-white/85">
                                {getInitials(item.name)}
                              </span>
                            </div>
                          )}

                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              className="h-3 w-3"
                            >
                              <circle cx="9" cy="9" r="5" />
                              <path d="M16 16l-3.5-3.5M9 7v4M7 9h4" strokeLinecap="round" />
                            </svg>
                          </span>
                        </div>

                        <div className="border-t border-[#1e293b] bg-[#0e1526] px-1.5 py-1">
                          <div className="truncate text-[11px] font-extrabold leading-tight text-white">
                            {item.name}
                          </div>
                          <div className="truncate text-[9.5px] font-medium leading-tight text-[#9fb3d1]">
                            {item.shortRole}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="rounded-xl border border-[#243049] bg-[#111726] p-6 text-center text-xs text-[#9fb3d1]">
            No characters match that filter.
          </div>
        )}
      </div>

      {/* HD Showcase & Interactive Zoom Modal */}
      {activeItem && !isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.name}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-2.5 sm:p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#2d3c5c] bg-[#111726] shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              {/* Left / Top: HD Artwork Stage */}
              <div className="border-b border-[#1e293b] sm:border-b-0 sm:border-r">
                <ZoomableArtStage
                  item={activeItem}
                  zoom={zoom}
                  pan={pan}
                  isFullscreen={false}
                  onZoomChange={handleZoomChange}
                  onPanChange={setPan}
                  onToggleFullscreen={() => {
                    resetViewport();
                    setIsFullscreen(true);
                  }}
                />
              </div>

              {/* Right / Bottom: Character Info Panel */}
              <div className="flex flex-col justify-between p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-black text-white">
                        {activeItem.name}
                      </h3>
                      <div className="text-xs font-semibold text-sky-300">
                        {activeItem.shortRole}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => stepCharacter(-1)}
                        aria-label="Previous character"
                        className="rounded-md border border-[#2a3854] bg-[#192236] px-2 py-1 text-xs font-bold text-slate-200 hover:bg-[#232f48]"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => stepCharacter(1)}
                        aria-label="Next character"
                        className="rounded-md border border-[#2a3854] bg-[#192236] px-2 py-1 text-xs font-bold text-slate-200 hover:bg-[#232f48]"
                      >
                        →
                      </button>
                      <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Close character details"
                        className="rounded-md border border-[#2a3854] bg-[#192236] px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-[#232f48]"
                      >
                        Close
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <span
                      style={{ color: '#020617' }}
                      className="rounded bg-amber-400 px-2 py-0.5 text-[10.5px] font-black"
                    >
                      {activeItem.group}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10.5px] font-bold ${
                        activeItem.tagClass || 'bg-[#1a2235] text-slate-200'
                      }`}
                    >
                      {activeItem.tag}
                    </span>
                  </div>

                  {activeItem.meta && activeItem.meta.length > 0 && (
                    <div className="grid grid-cols-2 gap-1.5">
                      {activeItem.meta.map((entry) => (
                        <div
                          key={entry.label}
                          className="rounded-md border border-[#222d44] bg-[#0b111e] px-2.5 py-1.5"
                        >
                          <div className="text-[10px] font-semibold uppercase tracking-wide text-[#8fa3bf]">
                            {entry.label}
                          </div>
                          <div className="truncate text-xs font-bold text-white">
                            {entry.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs leading-relaxed text-[#cfd9e8]">{activeItem.summary}</p>
                  {activeItem.detailHref && (
                    <Link
                      prefetch={false}
                      href={activeItem.detailHref}
                      style={{ color: '#020617' }}
                      className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-amber-400 hover:bg-amber-300 px-3.5 py-2 text-xs font-black transition-colors"
                    >
                      Open Full Build Guide →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox View */}
      {activeItem && isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.name} Fullscreen Artwork`}
          className="fixed inset-0 z-[60] flex flex-col bg-slate-950/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#243049] bg-[#0b111e]/90 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <span
                style={{ color: '#020617' }}
                className="shrink-0 rounded bg-amber-400 px-2 py-0.5 text-[10.5px] font-black"
              >
                {activeItem.group}
              </span>
              <span className="truncate text-sm font-black text-white">{activeItem.name}</span>
              <span className="hidden sm:inline truncate text-xs text-sky-300">
                {activeItem.shortRole}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => stepCharacter(-1)}
                aria-label="Previous character"
                className="rounded-md border border-[#2a3854] bg-[#192236] px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-[#232f48]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepCharacter(1)}
                aria-label="Next character"
                className="rounded-md border border-[#2a3854] bg-[#192236] px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-[#232f48]"
              >
                →
              </button>
              <button
                type="button"
                onClick={() => {
                  resetViewport();
                  setIsFullscreen(false);
                }}
                className="rounded-md border border-[#2a3854] bg-[#192236] px-2.5 py-1 text-xs font-bold text-sky-300 hover:bg-[#232f48]"
              >
                Exit Fullscreen
              </button>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="rounded-md border border-[#2a3854] bg-[#192236] px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-[#232f48]"
              >
                Close
              </button>
            </div>
          </div>

          <ZoomableArtStage
            item={activeItem}
            zoom={zoom}
            pan={pan}
            isFullscreen={true}
            onZoomChange={handleZoomChange}
            onPanChange={setPan}
            onToggleFullscreen={() => {
              resetViewport();
              setIsFullscreen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
