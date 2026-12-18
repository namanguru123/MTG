import type { Dispatch, SetStateAction } from 'react';
import {
  CAPABILITIES,
  METRIC_ROWS,
  PALETTE,
  PHILOSOPHY_PILLS,
  lerp,
  type Capability,
  type MetricId,
} from './StoryData';
import { CardVisualArt } from './CardVisualArt';
import { OpticalTunnelCanvas } from './OpticalTunnelCanvas';
import { RobotGapStage } from './RobotGapStage';
import { SlidingMetricTrack } from './SlidingMetricTrack';

type ProgressRef = { current: number };
type PointerRef = { current: { x: number; y: number } };
type ElementRef = { current: HTMLDivElement | null };

type HeroSceneProps = {
  progress: number;
  s1Op: number;
  s1HeadFade: number;
  s1HeadScale: number;
  scrollToProgress: (progress: number) => void;
  setSelectedCard: Dispatch<SetStateAction<Capability | null>>;
};

type TunnelSceneProps = {
  s2Op: number;
  progressRef: ProgressRef;
  pointerRef: PointerRef;
  tunnelWord: string;
};

type StandardsSceneProps = {
  s3Op: number;
  orbValues: Record<MetricId, number>;
  setOrbValues: Dispatch<SetStateAction<Record<MetricId, number>>>;
};

type CapabilitiesSceneProps = {
  s4Op: number;
  fanT: number;
  hoveredCard: string | null;
  setHoveredCard: Dispatch<SetStateAction<string | null>>;
  setSelectedCard: Dispatch<SetStateAction<Capability | null>>;
};

type ClosingSceneProps = {
  s5Op: number;
  marqueeViewportRef: ElementRef;
  marqueeTrackRef: ElementRef;
  mindTheGapRef: ElementRef;
  marqueeX: number;
  marqueeMetrics: { safeScale: number };
  prefixOpacity: number;
  activePill: string;
  setActivePill: Dispatch<SetStateAction<string>>;
  openBriefWith: (scopeTitle?: string) => void;
  scrollToProgress: (progress: number) => void;
};

export function HeroScene({ progress, s1Op, s1HeadFade, s1HeadScale, scrollToProgress, setSelectedCard }: HeroSceneProps) {
  return (
    <>
      {/* ================================================================
              SCENE 1: DUAL-TONE HERO & INTERACTIVE "WE + YOU -> US" ROBOTS (0.00 – 0.24)
          ================================================================ */}
          <section
            className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FAF7F2] via-[#F5F0E6] to-[#EDE6D8]"
            style={{ opacity: s1Op, pointerEvents: s1Op > 0.2 ? 'auto' : 'none' }}
          >
            {/* Soft breathing radial halo */}
            {/* Dual-tone MTG Hero Headline — Condensed Poster Display + Sweeping Script in Monday Blue & Oat Milk */}
            <div
              className="pointer-events-none relative z-10 flex flex-col items-center px-6 text-center"
              style={{
                opacity: s1HeadFade,
                transform: `scale(${s1HeadScale})`,
                transformOrigin: 'center center',
              }}
            >
              <span
                className="mb-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#111827]/75 sm:text-xs"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                SOFTWARE{' '}
                <span className="border-b-2 border-[#7653A6] pb-0.5 text-[#111827]">
                  BUILT TO
                </span>{' '}
                BRIDGE
              </span>
              <h1
                className="text-6xl uppercase leading-[0.86] tracking-[-0.02em] text-[#7653A6] sm:text-8xl md:text-[7.2rem]"
                style={{ fontFamily: "'Anton', sans-serif" }}
              >
                MTG
              </h1>
              <p
                className="-mt-4 text-4xl font-normal text-[#111827] sm:-mt-6 sm:text-6xl md:-mt-7 md:text-7xl"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                that bridges
              </p>
            </div>

            {/* Interactive cartoon robots replacing the old 3D objects & waves */}
            <RobotGapStage progress={progress} />

            {/* Bottom Scroll Pop-Up Pill guiding the user */}
            <div
              className="pointer-events-none absolute bottom-16 left-1/2 z-20 -translate-x-1/2 transition-all duration-300 md:bottom-8"
              style={{
                opacity: progress < 0.14 ? 1 : 0,
                transform: `translate(-50%, ${progress < 0.14 ? 0 : 10}px)`,
              }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#111827]/10 bg-[#FAF7F2]/90 px-4 py-1.5 text-xs font-semibold text-[#111827] shadow-[0_10px_28px_-8px_rgba(118,83,166,0.3)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#7653A6] animate-pulse" />
                <span>Scroll to bridge the gap ↓</span>
              </div>
            </div>

            {/* Bottom bar inside Scene 1 */}
            <div className="absolute bottom-6 left-5 right-5 z-20 flex flex-col items-start justify-between gap-4 md:bottom-7 md:left-8 md:right-8 md:flex-row md:items-end">
              <div>
                <div
                  className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-[#8A94A6]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Digital Product Engineering
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-[#64748B] md:text-[13px]">
                  Bridging the gap between new ideas and scalable software systems for modern teams.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Custom Software', cap: CAPABILITIES[0] },
                  { label: 'AI Systems', cap: CAPABILITIES[2] },
                  { label: 'Automation', cap: CAPABILITIES[4] },
                ].map((tag) => (
                  <button
                    key={tag.label}
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => {
                      scrollToProgress(0.76);
                      setTimeout(() => setSelectedCard(tag.cap), 550);
                    }}
                    className="rounded-full border border-[#0B1120]/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#0B1120] backdrop-blur-md transition hover:border-[#7653A6] hover:text-[#7653A6]"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>
          </section>
    </>
  );
}

export function TunnelScene({ s2Op, progressRef, pointerRef, tunnelWord }: TunnelSceneProps) {
  return (
    <>
      {/* ================================================================
              SCENE 2: DARK MTG VIOLET OPTICAL-FIBER DATA TUNNEL (0.22 – 0.46)
          ================================================================ */}
          <section
            className="absolute inset-0 flex items-center justify-center bg-[#0B0911]"
            style={{ opacity: s2Op, pointerEvents: s2Op > 0.2 ? 'auto' : 'none' }}
          >
            <OpticalTunnelCanvas progressRef={progressRef} pointerRef={pointerRef} />

            {/* Subtle top-left & top-right corner telemetry micro-tags */}
            <div
              className="pointer-events-none absolute left-6 bottom-6 z-10 flex flex-col gap-1 text-[10px] uppercase tracking-[0.18em] text-[#A69AB7]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span>02 / Infrastructure &amp; AI</span>
              <span className="text-[#9675C6]">Optical Core</span>
            </div>

            {/* Bottom-right editorial statement */}
            <p className="pointer-events-none absolute bottom-6 right-6 z-10 max-w-xs text-right text-xs leading-relaxed text-[#A69AB7] md:max-w-sm">
              At MTG, we engineer systems that don&apos;t just ship on a checklist — they{' '}
              <span className="font-medium text-[#D9CCE9]">
                close the gap between what exists and what your team truly needs.
              </span>
            </p>

            {/* Centered morphing display typography in Lavender Mist #D9CCE9 */}
            <div
              className="pointer-events-none relative z-10 px-6 text-center text-4xl uppercase tracking-[0.14em] text-[#D9CCE9] sm:text-6xl md:text-7xl"
              style={{
                fontFamily: "'Anton', sans-serif",
                textShadow: '0 0 36px rgba(118, 83, 166, 0.55)',
              }}
            >
              {tunnelWord}
            </div>
          </section>
    </>
  );
}

export function StandardsScene({ s3Op, orbValues, setOrbValues }: StandardsSceneProps) {
  return (
    <>
      {/* ================================================================
              SCENE 3: PRECISION STANDARDS & DRAGGABLE ORB TRACKS (0.44 – 0.64)
          ================================================================ */}
          <section
            className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FAF7F2] via-[#F5F0E6] to-[#EDE6D8] px-5 md:px-10"
            style={{ opacity: s3Op, pointerEvents: s3Op > 0.25 ? 'auto' : 'none' }}
          >
            <div className="w-full max-w-5xl pt-12">
              <div
                className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#7653A6]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                03 / Our Standards
              </div>
              <h2
                className="mb-6 text-4xl uppercase leading-[0.95] tracking-[-0.01em] text-[#111827] md:mb-8 md:text-6xl"
                style={{ fontFamily: "'Anton', sans-serif" }}
              >
                Engineered{' '}
                <span
                  className="mx-1 font-normal normal-case tracking-normal text-[#7653A6] md:mx-2"
                  style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.18em' }}
                >
                  around
                </span>{' '}
                the gap.
              </h2>

              <div className="flex flex-col gap-4 md:gap-6">
                {METRIC_ROWS.map((row) => (
                  <SlidingMetricTrack
                    key={row.id}
                    row={row}
                    value={orbValues[row.id]}
                    onChange={(v: number) => setOrbValues((prev) => ({ ...prev, [row.id]: v }))}
                    entered={s3Op > 0.35}
                  />
                ))}
              </div>
            </div>
          </section>
    </>
  );
}

export function CapabilitiesScene({ s4Op, fanT, hoveredCard, setHoveredCard, setSelectedCard }: CapabilitiesSceneProps) {
  return (
    <>
      {/* ================================================================
              SCENE 4: 3D EXPLODED STACK -> FANNED 5-CARD ARC (0.62 – 0.85)
          ================================================================ */}
          <section
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#F5F0E6] px-4"
            style={{ opacity: s4Op, pointerEvents: s4Op > 0.2 ? 'auto' : 'none' }}
          >
            <div className="mb-6 text-center">
              <div
                className="mb-1.5 text-[10px] uppercase tracking-[0.2em] text-[#64748B]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                04 / Capabilities
              </div>
              <h2
                className="text-4xl uppercase leading-[0.96] tracking-[-0.01em] text-[#111827] md:text-6xl"
                style={{ fontFamily: "'Anton', sans-serif" }}
              >
                Building{' '}
                <span
                  className="mx-1 font-normal normal-case tracking-normal text-[#7653A6]"
                  style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.16em' }}
                >
                  tomorrow,
                </span>{' '}
                <span className="text-[#5B3D85]">today</span>
              </h2>
            </div>

            <div
              className="relative flex h-[300px] w-full max-w-5xl items-center justify-center md:h-[380px]"
              style={{ perspective: '1400px' }}
            >
              {CAPABILITIES.map((cap, idx) => {
                const off = idx - 2;
                const stackX = off * 26;
                const stackY = off * -20;
                const stackZ = off * 32;
                const fanX = off * (typeof window !== 'undefined' && window.innerWidth < 768 ? 58 : 172);
                const fanY = Math.abs(off) * Math.abs(off) * 14;
                const fanZ = -Math.abs(off) * 52;
                const fanRotY = off * -8;
                const fanRotZ = off * 4.5;

                const tx = lerp(stackX, fanX, fanT);
                const ty = lerp(stackY, fanY, fanT);
                const tz = lerp(stackZ, fanZ, fanT);
                const rx = lerp(54, 0, fanT);
                const ry = lerp(0, fanRotY, fanT);
                const rz = lerp(-32, fanRotZ, fanT);
                const isHovered = hoveredCard === cap.id;

                return (
                  <button
                    key={cap.id}
                    type="button"
                    data-cursor="OPEN"
                    onMouseEnter={() => setHoveredCard(cap.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => setSelectedCard(cap)}
                    className="absolute aspect-[3/4.2] w-[142px] overflow-hidden rounded-[18px] border border-white/15 bg-[#0B1120] text-left shadow-[0_24px_60px_-18px_rgba(11,17,32,0.45)] transition-shadow duration-300 md:w-[206px]"
                    style={{
                      zIndex: isHovered ? 30 : 5 - Math.abs(off),
                      borderColor: isHovered ? PALETTE.cyan : 'rgba(255,255,255,0.15)',
                      transform: `translate3d(${tx}px, ${isHovered ? ty - 14 : ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${isHovered ? 1.04 : 1})`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <CardVisualArt id={cap.id} />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030612]/95 via-[#030612]/70 to-transparent p-3.5 md:p-4">
                      <div
                        className="text-[10px] text-[#38BDF8]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {cap.num}
                      </div>
                      <div
                        className="mt-0.5 text-sm font-bold text-white md:text-[15px]"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {cap.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
    </>
  );
}

export function ClosingScene({ s5Op, marqueeViewportRef, marqueeTrackRef, mindTheGapRef, marqueeX, marqueeMetrics, prefixOpacity, activePill, setActivePill, openBriefWith, scrollToProgress }: ClosingSceneProps) {
  return (
    <>
      {/* ================================================================
              SCENE 5: KINETIC MARQUEE, EDITORIAL PILLS & CLOSE (0.83 – 1.00)
          ================================================================ */}
          <section
            className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#EDE6D8] to-[#FAF7F2] px-5"
            style={{ opacity: s5Op, pointerEvents: s5Op > 0.2 ? 'auto' : 'none' }}
          >
            <div
              ref={marqueeViewportRef}
              className="mb-10 w-full overflow-hidden whitespace-nowrap md:mb-14"
            >
              <div
                ref={marqueeTrackRef}
                className="inline-flex items-center flex-nowrap whitespace-nowrap gap-8 md:gap-12 font-semibold tracking-[-0.03em]"
                style={{
                  width: 'max-content',
                  fontFamily: "'Plus Jakarta Sans', 'Manrope', sans-serif",
                  fontSize: 'clamp(2.2rem, 8.6vw, 7.6rem)',
                  lineHeight: 1.04,
                  transform: `translate3d(${marqueeX}px, 0, 0) scale(${marqueeMetrics.safeScale})`,
                  transformOrigin: 'center center',
                  willChange: 'transform',
                }}
              >
                <span
                  className="inline-flex items-center gap-8 md:gap-12 transition-opacity duration-200"
                  style={{ opacity: prefixOpacity }}
                >
                  <span
                    className="uppercase text-[#111827]"
                    style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '0.01em' }}
                  >
                    BRIDGING WHAT&apos;S MISSING
                  </span>
                  <span className="text-[#64748B]">—</span>
                </span>
                <span
                  ref={mindTheGapRef}
                  className="inline-block uppercase tracking-[0.01em] text-[#7653A6]"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  MIND THE GAP
                </span>
              </div>
            </div>

            <div className="w-full max-w-3xl text-center">
              <h2
                className="text-2xl uppercase tracking-[0.04em] text-[#111827] md:text-4xl"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Ideas deserve more than{' '}
                <span
                  className="ml-1 inline-block font-normal normal-case tracking-normal text-[#7653A6]"
                  style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.45em' }}
                >
                  ordinary execution.
                </span>
              </h2>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {PHILOSOPHY_PILLS.map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setActivePill(pill.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                      activePill === pill.id
                        ? 'border-[#0B1120] bg-[#0B1120] text-white'
                        : 'border-[#0B1120]/10 bg-white text-[#0B1120] hover:border-[#7653A6]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              <p className="mx-auto mt-4 min-h-[2.8rem] max-w-xl text-sm leading-relaxed text-[#64748B]">
                {PHILOSOPHY_PILLS.find((p) => p.id === activePill)?.text}
              </p>

              <button
                type="button"
                onClick={() => openBriefWith()}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#7653A6] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(118,83,166,0.45)] transition hover:-translate-y-0.5 hover:bg-[#5B3D85]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Start a Conversation →
              </button>
            </div>

            <footer className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
              <div style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                MTG — Mind The Gap · Bridging What&apos;s Missing.
              </div>
              <button
                type="button"
                onClick={() => scrollToProgress(0)}
                className="font-medium text-[#0B1120] underline underline-offset-4 transition hover:text-[#7653A6]"
              >
                Back to Top ↑
              </button>
            </footer>
          </section>
    </>
  );
}
