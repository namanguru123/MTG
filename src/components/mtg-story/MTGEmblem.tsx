import { PALETTE } from './StoryData';

/* ============================================================================
   2. FLAT 2D MTG EMBLEM (Two architectural pillars bridging a negative-space gap)
============================================================================ */
export function MTGEmblem({ dark = false, size = 22 }) {
  const color = dark ? PALETTE.lavender : PALETTE.ink;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="5" height="16" rx="1" fill={color} />
      <rect x="16" y="4" width="5" height="16" rx="1" fill={color} />
      <rect
        x="8"
        y="10.5"
        width="8"
        height="3"
        rx="0.5"
        fill={dark ? PALETTE.violet : PALETTE.cobalt}
      />
    </svg>
  );
}
