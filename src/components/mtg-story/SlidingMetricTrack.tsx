import { useCallback, useRef } from 'react';
import type { PointerEvent } from 'react';
import { clamp } from './StoryData';
import type { MetricRow } from './StoryData';

/* ============================================================================
   6. SCENE 3: DRAGGABLE FROSTED-GLASS ORB METRIC TRACK
============================================================================ */
type SlidingMetricTrackProps = {
  row: MetricRow;
  value: number;
  onChange: (value: number) => void;
  entered: boolean;
};

export function SlidingMetricTrack({ row, value, onChange, entered }: SlidingMetricTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pad = 28;
      const usable = Math.max(1, rect.width - pad * 2);
      onChange(clamp((clientX - rect.left - pad) / usable, 0, 1));
    },
    [onChange]
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const displayNum = entered ? Math.round(row.target * (0.45 + 0.55 * value)) : 0;
  const formatted = row.pad
    ? String(displayNum).padStart(row.pad, '0')
    : `${displayNum}${row.suffix}`;

  return (
    <div className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-[#111827]/10 bg-[#FAF7F2]/90 p-4 shadow-[0_12px_36px_-18px_rgba(17,24,39,0.14)] backdrop-blur-md md:grid-cols-[200px_1fr] md:gap-6 md:p-5">
      <div>
        <div
          className="text-3xl font-bold tracking-[-0.04em] text-[#111827] tabular-nums md:text-4xl"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Manrope', sans-serif" }}
        >
          {formatted}
        </div>
        <div className="mt-0.5 text-xs font-semibold text-[#111827]">{row.label}</div>
        <div className="text-[11px] text-[#64748B]">{row.sub}</div>
      </div>

      <div className="flex flex-col gap-2">
        <div
          ref={trackRef}
          role="slider"
          aria-label={row.label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(value * 100)}
          tabIndex={0}
          data-cursor="DRAG"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              onChange(clamp(value + 0.08, 0, 1));
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              onChange(clamp(value - 0.08, 0, 1));
            }
          }}
          className="relative flex h-14 cursor-ew-resize touch-none select-none items-center rounded-full border border-[#111827]/10 bg-gradient-to-r from-[#EDE6D8] via-[#F5F0E6] to-[#E9E0F5] px-2 shadow-inner"
        >
          <div
            className="pointer-events-none absolute left-2 top-2 bottom-2 rounded-full transition-[width] duration-75"
            style={{
              width: `calc(${value * 100}% - ${value * 16}px + 24px)`,
              maxWidth: 'calc(100% - 16px)',
              background: 'linear-gradient(90deg, rgba(118,83,166,0.16) 0%, rgba(91,61,133,0.3) 100%)',
            }}
          />

          <div
            className="pointer-events-none relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF7F2] bg-[#FAF7F2] shadow-[0_8px_22px_rgba(118,83,166,0.28)] backdrop-blur-md transition-[left] duration-75"
            style={{
              left: `calc(${value * 100}% - ${value * 40}px)`,
            }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#5B3D85] to-[#9675C6]" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-1">
          <span
            className="text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {row.leftLabel}
          </span>
          <span className="hidden truncate text-[11px] text-[#64748B] sm:inline">
            {row.insight(value)}
          </span>
          <span
            className="text-[10px] uppercase tracking-[0.16em] text-[#7653A6]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {row.rightLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
