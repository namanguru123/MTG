import { useEffect, useRef } from 'react';
import { PALETTE } from './StoryData';

/* ============================================================================
   4. SCENE 2: DARK OPTICAL-FIBER HYPERSPACE DATA TUNNEL (High-DPI Canvas)
============================================================================ */
type OpticalTunnelCanvasProps = {
  progressRef: { current: number };
  pointerRef: { current: { x: number; y: number } };
};

export function OpticalTunnelCanvas({ progressRef, pointerRef }: OpticalTunnelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId: number;
    let zOffset = 0;

    // Bokeh orbs in Monday Blue & Oat Milk palette
    const bokeh = Array.from({ length: 58 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.16 + Math.random() * 0.96,
      z: Math.random(),
      size: 6 + Math.random() * 24,
      hue:
        Math.random() > 0.65
          ? '245,240,230' // Oat Milk #F5F0E6
          : Math.random() > 0.35
          ? '96,165,250' // Soft Monday Blue #60A5FA
          : '37,99,235', // Monday Blue #2563EB
    }));

    // Fiber streak trails in Monday Blue / Oat Milk
    const streaks = Array.from({ length: 42 }, () => ({
      angle: Math.random() * Math.PI * 2,
      z: Math.random(),
      len: 0.06 + Math.random() * 0.14,
      color:
        Math.random() > 0.72
          ? '245,240,230'
          : Math.random() > 0.42
          ? '147,197,253'
          : '37,99,235',
    }));

    const resize = () => {
      if (!canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let lastP = progressRef.current;

    const render = () => {
      rafId = requestAnimationFrame(render);
      const t = progressRef.current;
      if (t < 0.2 || t > 0.5) return;

      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      const ptr = pointerRef.current;
      const vel = Math.abs(t - lastP) * 22;
      lastP = t;

      zOffset = (zOffset + 0.0052 + vel) % 1;

      const cx = w * 0.5 + ptr.x * 40;
      const cy = h * 0.5 + ptr.y * 24;

      // Deep Obsidian void background
      ctx.fillStyle = PALETTE.obsidian;
      ctx.fillRect(0, 0, w, h);

      // Atmospheric Muted Violet & Lavender core glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h) * 0.58);
      glow.addColorStop(0, 'rgba(217,204,233,0.28)'); // Lavender Mist core
      glow.addColorStop(0.18, 'rgba(150,117,198,0.22)'); // Soft Violet
      glow.addColorStop(0.42, 'rgba(118,83,166,0.16)'); // Muted Violet
      glow.addColorStop(0.74, 'rgba(27,21,40,0.3)'); // Deep Aubergine fog
      glow.addColorStop(1, 'rgba(11,9,17,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Architectural corridor ribs
      const ribCount = 18;
      for (let i = 0; i < ribCount; i++) {
        const z = ((i / ribCount) + zOffset) % 1;
        const scale = Math.pow(z, 2.08);
        const rw = w * scale * 1.18;
        const rh = h * scale * 1.18;
        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(150,117,198,${(scale * 0.42).toFixed(3)})`
            : `rgba(48,38,61,${(scale * 0.85).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, scale * 2.2);
        ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
      }

      // Perspective vanishing lines
      ctx.strokeStyle = 'rgba(217,204,233,0.12)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * h);
        ctx.stroke();
      }

      // Streaking optical-fiber light trails
      streaks.forEach((st) => {
        st.z = (st.z + 0.0085 + vel * 0.85) % 1;
        const s1 = Math.pow(st.z, 2.15);
        const s0 = Math.pow(Math.max(0, st.z - st.len), 2.15);
        const rMax = Math.max(w, h) * 0.72;
        ctx.strokeStyle = `rgba(${st.color},${(0.55 * s1).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, s1 * 1.9);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(st.angle) * rMax * s0, cy + Math.sin(st.angle) * rMax * s0);
        ctx.lineTo(cx + Math.cos(st.angle) * rMax * s1, cy + Math.sin(st.angle) * rMax * s1);
        ctx.stroke();
      });

      // Signature vertical central data-spine / light shaft (Muted Violet -> Lavender core)
      const shaftGrad = ctx.createLinearGradient(cx - 28, 0, cx + 28, 0);
      shaftGrad.addColorStop(0, 'rgba(118,83,166,0)');
      shaftGrad.addColorStop(0.5, 'rgba(150,117,198,0.22)');
      shaftGrad.addColorStop(1, 'rgba(118,83,166,0)');
      ctx.fillStyle = shaftGrad;
      ctx.fillRect(cx - 28, 0, 56, h);

      const spineGrad = ctx.createLinearGradient(cx, 0, cx, h);
      spineGrad.addColorStop(0, 'rgba(118,83,166,0.08)');
      spineGrad.addColorStop(0.5, 'rgba(217,204,233,0.95)');
      spineGrad.addColorStop(1, 'rgba(118,83,166,0.08)');
      ctx.strokeStyle = spineGrad;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      // Out-of-focus depth-of-field bokeh orbs strictly in violet/lavender/lilac
      bokeh.forEach((b) => {
        b.z = (b.z + 0.004 + vel * 0.6) % 1;
        const s = Math.pow(b.z, 2);
        const bx = cx + Math.cos(b.angle) * b.radius * w * 0.65 * s;
        const by = cy + Math.sin(b.angle) * b.radius * h * 0.65 * s;
        const br = b.size * s + 1.5;
        const bg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        bg.addColorStop(0, `rgba(${b.hue},${(0.75 * s).toFixed(3)})`);
        bg.addColorStop(1, `rgba(${b.hue},0)`);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [progressRef, pointerRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}
