'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  CAPABILITIES,
  CHAPTERS,
  METRIC_ROWS,
  PALETTE,
  clamp,
  easeOutCubic,
  lerp,
  smoothstep,
} from './mtg-story/StoryData';
import type { Capability, MetricId } from './mtg-story/StoryData';
import {
  CapabilitiesScene,
  ClosingScene,
  HeroScene,
  StandardsScene,
  TunnelScene,
} from './mtg-story/StoryScenes';

/* ============================================================================
   7. MAIN APPLICATION — BULLETPROOF POSITION: FIXED STAGE + 620VH SPACER
============================================================================ */
export default function MTGStory() {
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const marqueeViewportRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const mindTheGapRef = useRef<HTMLDivElement>(null);
  const [marqueeMetrics, setMarqueeMetrics] = useState({
    containerW: 1200,
    startX: 480,
    endX: 0,
    safeScale: 1,
  });

  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefScopes, setBriefScopes] = useState<string[]>(['Applied AI & GenAI']);
  const [briefName, setBriefName] = useState('');
  const [briefCompany, setBriefCompany] = useState('');
  const [briefEmail, setBriefEmail] = useState('');
  const [briefGap, setBriefGap] = useState('');
  const [briefCopied, setBriefCopied] = useState(false);
  const [selectedCard, setSelectedCard] = useState<Capability | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activePill, setActivePill] = useState('ai');
  const [cursorText, setCursorText] = useState('');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [orbValues, setOrbValues] = useState<Record<MetricId, number>>({
    custom: METRIC_ROWS[0].initial,
    pillars: METRIC_ROWS[1].initial,
    founders: METRIC_ROWS[2].initial,
  });

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Load Google Fonts cleanly (adds Anton + Great Vibes + Oswald for the poster typography pairing)
  useEffect(() => {
    const id = 'mtg-studio-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@1,400&family=Great+Vibes&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@500;600;700;800&family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
    setIsFinePointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  }, []);

  // Passive scroll progress reader + rAF lerp loop (ZERO scroll hijacking)
  useEffect(() => {
    const updateTarget = () => {
      const scrollTop =
        document.scrollingElement?.scrollTop ||
        window.scrollY ||
        window.pageYOffset ||
        0;
      const scrollHeight =
        document.scrollingElement?.scrollHeight ||
        document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, scrollHeight - window.innerHeight);
      targetRef.current = clamp(scrollTop / maxScroll, 0, 1);
    };

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });
    updateTarget();

    let rafId: number;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const delta = targetRef.current - progressRef.current;
      if (Math.abs(delta) < 0.0001 || reducedMotion) {
        progressRef.current = targetRef.current;
      } else {
        progressRef.current += delta * 0.085;
      }
      setProgress((prev) =>
        Math.abs(prev - progressRef.current) > 0.0006 ? progressRef.current : prev
      );
    };
    tick();

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Global cursor tracking & keyboard shortcuts
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current = { x: nx, y: ny };
      setCursorPos({ x: e.clientX, y: e.clientY });
      const el = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      setCursorText(el?.getAttribute('data-cursor') ?? '');
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setBriefOpen(false);
        setSelectedCard(null);
      } else if (e.key >= '1' && e.key <= '5' && !briefOpen) {
        scrollToProgress(CHAPTERS[parseInt(e.key, 10) - 1].t);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [briefOpen]);

  // Measure Scene 5 marquee dynamically so "MIND THE GAP" stops 100% visible & dead-center
  useEffect(() => {
    const measure = () => {
      const vp = marqueeViewportRef.current;
      const target = mindTheGapRef.current;
      if (!vp || !target) return;
      const containerW = vp.clientWidth;
      if (!containerW) return;
      const targetW = target.offsetWidth || 1;
      const targetCenterInTrack = target.offsetLeft + targetW / 2;
      const safeScale = Math.min(1, (containerW - 64) / targetW);
      const endX = containerW / 2 - targetCenterInTrack;
      const startX = containerW * 0.42;
      setMarqueeMetrics({ containerW, startX, endX, safeScale });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (marqueeViewportRef.current) ro.observe(marqueeViewportRef.current);
    if (mindTheGapRef.current) ro.observe(mindTheGapRef.current);
    window.addEventListener('resize', measure, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const scrollToProgress = useCallback((p: number) => {
    const scrollHeight =
      document.scrollingElement?.scrollHeight ||
      document.documentElement.scrollHeight;
    const maxScroll = Math.max(1, scrollHeight - window.innerHeight);
    window.scrollTo({ top: clamp(p, 0, 1) * maxScroll, behavior: 'smooth' });
    setMenuOpen(false);
  }, []);

  const openBriefWith = useCallback((scopeTitle?: string) => {
    if (scopeTitle) setBriefScopes([scopeTitle]);
    setSelectedCard(null);
    setMenuOpen(false);
    setBriefOpen(true);
  }, []);

  const copyBrief = () => {
    const md = [
      '# MTG (Mind The Gap) — Project Brief',
      briefName ? `- **Name:** ${briefName}` : null,
      briefCompany ? `- **Company:** ${briefCompany}` : null,
      briefEmail ? `- **Email:** ${briefEmail}` : null,
      `- **Capabilities:** ${briefScopes.join(', ') || 'To be defined'}`,
      `- **The Gap to Bridge:** ${briefGap.trim() || '[Describe your operational or product gap]'}`,
    ]
      .filter(Boolean)
      .join('\n');

    const ta = document.createElement('textarea');
    ta.value = md;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2400);
    } finally {
      document.body.removeChild(ta);
    }
  };

  // Scene opacities & choreography curves (0.0 -> 1.0)
  const s1Op = 1 - smoothstep(0.19, 0.24, progress);
  const s1HeadFade = 1 - smoothstep(0.08, 0.2, progress);
  const s1HeadScale = lerp(1, 0.88, smoothstep(0.0, 0.2, progress));

  const s2Op = smoothstep(0.22, 0.27, progress) * (1 - smoothstep(0.42, 0.46, progress));
  const s3Op = smoothstep(0.44, 0.49, progress) * (1 - smoothstep(0.6, 0.64, progress));
  const s4Op = smoothstep(0.62, 0.67, progress) * (1 - smoothstep(0.81, 0.85, progress));
  const s5Op = smoothstep(0.83, 0.88, progress);

  // Scene 5 exact marquee math: settles dead-center by p=0.965 and holds rock-solid to p=1.00
  const s5Local = clamp((progress - 0.84) / 0.16, 0, 1);
  const moveT = easeOutCubic(clamp(s5Local / 0.78, 0, 1));
  const marqueeX = lerp(marqueeMetrics.startX, marqueeMetrics.endX, moveT);
  const prefixOpacity = 1 - smoothstep(0.5, 0.8, s5Local);

  const isDarkNav = s2Op > 0.45;
  const tunnelWord =
    progress < 0.31 ? 'CLOUD-NATIVE' : progress < 0.38 ? 'ENGINEERING' : 'BUILT TO SCALE';
  const fanT = smoothstep(0.64, 0.78, progress);

  return (
    <>
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          overflow-x: clip;
          overflow-y: auto;
          background: ${PALETTE.ambient};
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        @keyframes mtgHaloPulse {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.09); opacity: 1; }
        }
        @keyframes mtgScrollDrop {
          0% { top: -60%; }
          100% { top: 120%; }
        }
      `}</style>

      {/* NORMAL-FLOW INVISIBLE SCROLL SPACER — Drives native window.scrollY cleanly */}
      <div style={{ height: '620vh', width: '100%', pointerEvents: 'none' }} aria-hidden="true" />

      {/* BULLETPROOF LOCKED VIEWPORT STAGE — ZERO position: sticky */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100vh',
          minHeight: '100dvh',
          padding: '12px',
          boxSizing: 'border-box',
          background: PALETTE.ambient,
          zIndex: 10,
          overflow: 'hidden',
        }}
      >
        {/* Floating Rounded Gallery Card — NEVER scrolls off screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-[#FAF7F2]/80 bg-[#F5F0E6] shadow-[0_24px_80px_rgba(17,24,39,0.12)]">

          {/* PERSISTENT TOP HEADER (Adapts cleanly to dark Scene 2) */}
          <header className="absolute left-5 right-5 top-5 z-40 flex items-center justify-between gap-3 md:left-7 md:right-7 md:top-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToProgress(0)}
                className="flex items-center pr-2 text-base font-extrabold tracking-tight transition-colors"
                style={{
                  color: isDarkNav ? '#FFFFFF' : PALETTE.ink,
                  fontFamily: "'Plus Jakarta Sans', 'Manrope', sans-serif",
                }}
              >
                MTG
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
                style={{
                  background: isDarkNav ? 'rgba(255,255,255,0.14)' : PALETTE.ink,
                  color: '#FFFFFF',
                  backdropFilter: isDarkNav ? 'blur(12px)' : 'none',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Menu
              </button>

              <button
                type="button"
                onClick={() => scrollToProgress(0.76)}
                className="hidden rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition hover:-translate-y-0.5 md:inline-flex"
                style={{
                  background: isDarkNav ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.8)',
                  borderColor: isDarkNav ? 'rgba(255,255,255,0.16)' : PALETTE.hairline,
                  color: isDarkNav ? '#E2E8F0' : PALETTE.ink,
                }}
              >
                Product Engineering
              </button>

              <button
                type="button"
                onClick={() => {
                  scrollToProgress(0.76);
                  setTimeout(() => setSelectedCard(CAPABILITIES[2]), 550);
                }}
                className="hidden rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition hover:-translate-y-0.5 md:inline-flex"
                style={{
                  background: isDarkNav ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.8)',
                  borderColor: isDarkNav ? 'rgba(255,255,255,0.16)' : PALETTE.hairline,
                  color: isDarkNav ? '#E2E8F0' : PALETTE.ink,
                }}
              >
                Applied AI
              </button>
            </div>

            <button
              type="button"
              onClick={() => openBriefWith()}
              className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition hover:-translate-y-0.5"
              style={{
                background: isDarkNav ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.9)',
                borderColor: isDarkNav ? 'rgba(255,255,255,0.2)' : PALETTE.hairline,
                color: isDarkNav ? '#FFFFFF' : PALETTE.ink,
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#7653A6] shadow-[0_0_8px_#9675C6]" />
              Start a Build
            </button>
          </header>

          {/* RIGHT-SIDE MINIMAL CHAPTER RAIL (01–05) */}
          <nav
            aria-label="Chapter progress"
            className="absolute right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex"
          >
            {CHAPTERS.map((ch) => {
              const isActive = Math.abs(progress - ch.t) < 0.12;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToProgress(ch.t)}
                  className="group flex items-center gap-2"
                >
                  <span
                    className={`text-[10px] uppercase tracking-[0.18em] transition ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
                    }`}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: isDarkNav ? '#E2E8F0' : PALETTE.ink,
                    }}
                  >
                    {ch.num}
                  </span>
                  <span
                    className="block rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 4 : 3,
                      height: isActive ? 22 : 12,
                      background: isActive
                        ? isDarkNav
                          ? PALETTE.lavender
                          : PALETTE.cobalt
                        : isDarkNav
                        ? 'rgba(255,255,255,0.25)'
                        : 'rgba(11,17,32,0.18)',
                    }}
                  />
                </button>
              );
            })}
          </nav>

          <HeroScene
            progress={progress}
            s1Op={s1Op}
            s1HeadFade={s1HeadFade}
            s1HeadScale={s1HeadScale}
            scrollToProgress={scrollToProgress}
            setSelectedCard={setSelectedCard}
          />

          <TunnelScene
            s2Op={s2Op}
            progressRef={progressRef}
            pointerRef={pointerRef}
            tunnelWord={tunnelWord}
          />

          <StandardsScene
            s3Op={s3Op}
            orbValues={orbValues}
            setOrbValues={setOrbValues}
          />

          <CapabilitiesScene
            s4Op={s4Op}
            fanT={fanT}
            hoveredCard={hoveredCard}
            setHoveredCard={setHoveredCard}
            setSelectedCard={setSelectedCard}
          />

          <ClosingScene
            s5Op={s5Op}
            marqueeViewportRef={marqueeViewportRef}
            marqueeTrackRef={marqueeTrackRef}
            mindTheGapRef={mindTheGapRef}
            marqueeX={marqueeX}
            marqueeMetrics={marqueeMetrics}
            prefixOpacity={prefixOpacity}
            activePill={activePill}
            setActivePill={setActivePill}
            openBriefWith={openBriefWith}
            scrollToProgress={scrollToProgress}
          />

        </div>
      </div>

      {/* CUSTOM MAGNETIC CURSOR (Fine-pointer desktop only) */}
      {isFinePointer && (
        <div
          className="pointer-events-none fixed left-0 top-0 z-[9999] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0B1120]/40 mix-blend-difference transition-all duration-150"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            width: cursorText ? 52 : 20,
            height: cursorText ? 52 : 20,
            background: cursorText ? '#FFFFFF' : 'transparent',
            color: '#000000',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '8px',
            letterSpacing: '0.12em',
          }}
        >
          {cursorText}
        </div>
      )}

      {/* FULL-SCREEN GLASS MENU OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#F5F0E6]/92 p-6 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <span
                className="text-[10px] uppercase tracking-[0.2em] text-[#64748B]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Navigation // MTG
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-[#0B1120]/10 bg-white px-4 py-1.5 text-xs font-medium text-[#0B1120]"
              >
                Close ×
              </button>
            </div>
            <div className="flex flex-col">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToProgress(ch.t)}
                  className="flex flex-col items-start justify-between gap-1 border-b border-[#0B1120]/10 py-4 text-left transition hover:pl-2 sm:flex-row sm:items-baseline"
                >
                  <span
                    className="text-2xl font-semibold text-[#0B1120] sm:text-3xl"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <span
                      className="mr-4 text-sm text-[#7653A6]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {ch.num}
                    </span>
                    {ch.label}
                  </span>
                  <span className="text-xs text-[#64748B]">{ch.note}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CAPABILITY DETAIL DRAWER */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#030612]/45 backdrop-blur-sm"
          onClick={() => setSelectedCard(null)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-7 shadow-2xl"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span
                  className="text-[10px] uppercase tracking-[0.2em] text-[#7653A6]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Capability {selectedCard.num}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="rounded-full border border-[#0B1120]/10 px-3 py-1 text-xs"
                >
                  Close ×
                </button>
              </div>
              <h2
                className="text-3xl font-bold text-[#0B1120]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {selectedCard.title}
              </h2>
              <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#64748B]">
                <strong className="text-[#0B1120]">The Gap:</strong> {selectedCard.problem}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                {selectedCard.overview}
              </p>
              <div
                className="mt-6 text-[10px] uppercase tracking-[0.18em] text-[#64748B]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                What Gets Built
              </div>
              <ul className="mt-3 flex flex-col gap-2.5 text-sm text-[#0B1120]">
                {selectedCard.useCases.map((u, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-2 shrink-0 bg-[#7653A6]" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {selectedCard.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[#0B1120]/10 bg-[#F8FAFC] px-3 py-1 text-[10px] text-[#0B1120]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => openBriefWith(selectedCard.title)}
              className="mt-8 w-full rounded-full bg-[#0B1120] py-3.5 text-sm font-semibold text-white transition hover:bg-[#7653A6]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Build with {selectedCard.title} →
            </button>
          </aside>
        </div>
      )}

      {/* PROJECT BRIEF BUILDER MODAL */}
      {briefOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030612]/50 p-4 backdrop-blur-md"
          onClick={() => setBriefOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#0B1120]/10 bg-white p-7 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <span
                className="text-[10px] uppercase tracking-[0.2em] text-[#7653A6]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Project Brief // MTG
              </span>
              <button
                type="button"
                onClick={() => setBriefOpen(false)}
                className="rounded-full border border-[#0B1120]/10 px-3 py-1 text-xs"
              >
                Close ×
              </button>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {CAPABILITIES.map((c) => {
                const active = briefScopes.includes(c.title);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setBriefScopes((prev) =>
                        active ? prev.filter((x) => x !== c.title) : [...prev, c.title]
                      )
                    }
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-[#0B1120] bg-[#0B1120] text-white'
                        : 'border-[#0B1120]/10 bg-white text-[#0B1120]'
                    }`}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>

            <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your name (optional)"
                value={briefName}
                onChange={(e) => setBriefName(e.target.value)}
                className="rounded-xl border border-[#0B1120]/10 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#2563EB]"
              />
              <input
                type="text"
                placeholder="Company (optional)"
                value={briefCompany}
                onChange={(e) => setBriefCompany(e.target.value)}
                className="rounded-xl border border-[#0B1120]/10 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#2563EB]"
              />
            </div>
            <input
              type="email"
              placeholder="Email (optional)"
              value={briefEmail}
              onChange={(e) => setBriefEmail(e.target.value)}
              className="mb-3 w-full rounded-xl border border-[#0B1120]/10 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#2563EB]"
            />
            <textarea
              rows={3}
              placeholder="Describe the gap you want to bridge..."
              value={briefGap}
              onChange={(e) => setBriefGap(e.target.value)}
              className="mb-4 w-full rounded-xl border border-[#0B1120]/10 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#2563EB]"
            />

            <button
              type="button"
              onClick={copyBrief}
              className="w-full rounded-full bg-[#7653A6] py-3 text-sm font-semibold text-white transition hover:bg-[#5B3D85]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {briefCopied ? 'Brief Copied to Clipboard ✓' : 'Copy Structured Brief'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}