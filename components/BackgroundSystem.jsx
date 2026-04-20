'use client';
import { useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────────────────
   Node definitions — spread across full scrollable height
   x/y in 0-100 percent of viewport.
   c: 'C'=cyan (live/deployed), 'V'=violet (internal/built)
   d: 0=foreground (brighter), 1=background (subtle)
   aS/aF: scroll progress at which node fades in/out
   ───────────────────────────────────────────────────────── */
const N = [
  // HERO zone
  { x:10, y:8,  r:3,   d:1, c:'C', ph:0.0, aS:0.00, aF:0.08 },
  { x:58, y:5,  r:4,   d:0, c:'V', ph:0.8, aS:0.00, aF:0.09 },
  { x:84, y:14, r:3.5, d:1, c:'C', ph:1.5, aS:0.01, aF:0.10 },
  { x:72, y:22, r:5,   d:0, c:'C', ph:2.2, aS:0.02, aF:0.11 },
  { x:32, y:18, r:3,   d:1, c:'V', ph:0.4, aS:0.03, aF:0.12 },
  { x:91, y:36, r:4,   d:0, c:'V', ph:1.1, aS:0.04, aF:0.13 },

  // ABOUT zone
  { x:12, y:38, r:5,   d:0, c:'C', ph:0.3, aS:0.12, aF:0.22 },
  { x:38, y:32, r:4,   d:0, c:'V', ph:1.0, aS:0.13, aF:0.23 },
  { x:60, y:38, r:5.5, d:0, c:'C', ph:1.7, aS:0.14, aF:0.24 },
  { x:80, y:30, r:3,   d:1, c:'V', ph:2.4, aS:0.15, aF:0.25 },
  { x:22, y:45, r:3.5, d:1, c:'C', ph:0.6, aS:0.17, aF:0.27 },
  { x:48, y:48, r:4,   d:1, c:'V', ph:1.3, aS:0.18, aF:0.28 },
  { x:90, y:44, r:4.5, d:0, c:'C', ph:2.0, aS:0.19, aF:0.29 },

  // EXPERIENCE zone
  { x:5,  y:55, r:5.5, d:0, c:'C', ph:0.2, aS:0.30, aF:0.40 },
  { x:28, y:52, r:6,   d:0, c:'C', ph:0.9, aS:0.31, aF:0.41 },
  { x:50, y:58, r:5,   d:0, c:'C', ph:1.6, aS:0.32, aF:0.42 },
  { x:72, y:53, r:4.5, d:0, c:'V', ph:2.3, aS:0.33, aF:0.43 },
  { x:88, y:60, r:4,   d:0, c:'C', ph:0.5, aS:0.34, aF:0.44 },
  { x:15, y:63, r:3,   d:1, c:'V', ph:1.2, aS:0.36, aF:0.46 },
  { x:62, y:66, r:3.5, d:1, c:'C', ph:1.9, aS:0.37, aF:0.47 },

  // PROJECTS zone
  { x:10, y:72, r:5,   d:0, c:'C', ph:0.1, aS:0.47, aF:0.57 },
  { x:22, y:78, r:4,   d:0, c:'V', ph:0.8, aS:0.48, aF:0.58 },
  { x:16, y:83, r:3,   d:1, c:'C', ph:1.5, aS:0.49, aF:0.59 },
  { x:42, y:70, r:5,   d:0, c:'C', ph:0.3, aS:0.49, aF:0.59 },
  { x:55, y:76, r:4,   d:0, c:'V', ph:1.0, aS:0.50, aF:0.60 },
  { x:48, y:82, r:3,   d:1, c:'C', ph:1.7, aS:0.51, aF:0.61 },
  { x:74, y:72, r:5,   d:0, c:'V', ph:0.5, aS:0.51, aF:0.61 },
  { x:85, y:78, r:4,   d:0, c:'C', ph:1.2, aS:0.52, aF:0.62 },
  { x:78, y:84, r:3,   d:1, c:'V', ph:1.9, aS:0.53, aF:0.63 },

  // SKILLS zone
  { x:20, y:88, r:4.5, d:0, c:'C', ph:0.4, aS:0.64, aF:0.74 },
  { x:40, y:90, r:5.5, d:0, c:'V', ph:1.1, aS:0.65, aF:0.75 },
  { x:60, y:87, r:4,   d:0, c:'C', ph:1.8, aS:0.66, aF:0.76 },
  { x:78, y:91, r:3,   d:1, c:'V', ph:2.5, aS:0.67, aF:0.77 },
  { x:92, y:86, r:4,   d:0, c:'C', ph:0.7, aS:0.68, aF:0.78 },

  // CONTACT zone
  { x:35, y:95, r:3.5, d:1, c:'C', ph:1.4, aS:0.82, aF:0.92 },
  { x:65, y:97, r:3,   d:1, c:'V', ph:2.1, aS:0.83, aF:0.93 },
];

const CONN = [
  // Hero
  {f:0,t:1,ph:0.0},{f:1,t:2,ph:0.3},{f:1,t:3,ph:0.6},{f:3,t:4,ph:0.9},{f:2,t:5,ph:0.2},
  // Hero→About
  {f:3,t:8,ph:0.15},{f:5,t:12,ph:0.45},
  // About
  {f:6,t:7,ph:0.1},{f:7,t:8,ph:0.4},{f:8,t:9,ph:0.7},{f:6,t:10,ph:0.2},{f:8,t:11,ph:0.5},{f:9,t:12,ph:0.8},
  // About→Exp
  {f:6,t:13,ph:0.2},{f:8,t:15,ph:0.5},{f:12,t:16,ph:0.8},
  // Exp
  {f:13,t:14,ph:0.3},{f:14,t:15,ph:0.6},{f:15,t:16,ph:0.9},{f:16,t:17,ph:0.2},{f:17,t:18,ph:0.5},
  {f:13,t:19,ph:0.1},{f:15,t:20,ph:0.4},
  // Exp→Projects
  {f:13,t:21,ph:0.2},{f:15,t:24,ph:0.5},{f:17,t:27,ph:0.8},
  // Cluster A
  {f:21,t:22,ph:0.2},{f:22,t:23,ph:0.5},{f:21,t:23,ph:0.8},
  // Cluster B
  {f:24,t:25,ph:0.3},{f:25,t:26,ph:0.6},{f:24,t:26,ph:0.9},
  // Cluster C
  {f:27,t:28,ph:0.4},{f:28,t:29,ph:0.7},{f:27,t:29,ph:1.0},
  // Projects→Skills
  {f:22,t:30,ph:0.2},{f:25,t:31,ph:0.5},{f:28,t:32,ph:0.8},
  // Skills
  {f:30,t:31,ph:0.3},{f:31,t:32,ph:0.6},{f:32,t:33,ph:0.9},{f:33,t:34,ph:0.2},
  // Skills→Contact
  {f:31,t:35,ph:0.2},{f:33,t:35,ph:0.5},
];

export default function BackgroundSystem({ scrollYProgress }) {
  const canvasRef = useRef(null);
  const pRef = useRef(0);

  useEffect(
    () => scrollYProgress.on('change', v => { pRef.current = v; }),
    [scrollYProgress]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = window.innerWidth  * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', resize);
    resize();

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const draw = () => {
      const p = pRef.current;
      const t = Date.now() * 0.001;
      const W = window.innerWidth;
      const H = window.innerHeight;

      ctx.clearRect(0, 0, W, H);

      // Per-node alpha based on scroll progress — NO drift/parallax offset
      const nA = N.map(n => {
        if (p <= n.aS) return 0;
        if (p <= n.aF) return clamp((p - n.aS) / (n.aF - n.aS), 0, 1);
        return 1;
      });

      // ── Connection lines ─────────────────────────────────
      CONN.forEach(c => {
        const a = Math.min(nA[c.f], nA[c.t]);
        if (a < 0.01) return;
        const n1 = N[c.f], n2 = N[c.t];
        const x1 = n1.x / 100 * W;
        const y1 = n1.y / 100 * H;
        const x2 = n2.x / 100 * W;
        const y2 = n2.y / 100 * H;

        const isFg = n1.d === 0 && n2.d === 0;
        const rgb  = (n1.c === 'C' || n2.c === 'C') ? '34,211,238' : '139,92,246';

        // Connection line
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(${rgb},${a * (isFg ? 0.18 : 0.07)})`;
        ctx.lineWidth   = isFg ? 0.8 : 0.4;
        ctx.stroke();

        // Travelling flow packet
        const fp = ((t * 0.18 + c.ph) % 1);
        const fx = x1 + (x2 - x1) * fp;
        const fy = y1 + (y2 - y1) * fp;
        const gr = ctx.createRadialGradient(fx, fy, 0, fx, fy, 5);
        gr.addColorStop(0, `rgba(${rgb},${a * 0.75})`);
        gr.addColorStop(1, `rgba(${rgb},0)`);
        ctx.beginPath();
        ctx.arc(fx, fy, 5, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();
      });

      // ── Nodes ────────────────────────────────────────────
      // Background tier first
      [1, 0].forEach(tier => {
        N.forEach((n, i) => {
          if (n.d !== tier) return;
          const a = nA[i];
          if (a < 0.005) return;

          const x = n.x / 100 * W;
          const y = n.y / 100 * H;
          const pulse = 1 + Math.sin(t * 1.2 + n.ph) * (tier === 0 ? 0.14 : 0.06);
          const r = n.r * pulse;
          const rgb = n.c === 'C' ? '34,211,238' : '139,92,246';
          const brightness = tier === 0 ? 0.90 : 0.28;

          // Glow halo
          if (tier === 0) {
            ctx.shadowBlur  = 16;
            ctx.shadowColor = n.c === 'C' ? '#22d3ee' : '#8b5cf6';
          }

          // Radial gradient node
          const gr = ctx.createRadialGradient(x, y, 0, x, y, r * 2);
          gr.addColorStop(0,   `rgba(${rgb},${a * brightness})`);
          gr.addColorStop(0.45,`rgba(${rgb},${a * brightness * 0.4})`);
          gr.addColorStop(1,   `rgba(${rgb},0)`);
          ctx.beginPath();
          ctx.arc(x, y, r * 2, 0, Math.PI * 2);
          ctx.fillStyle = gr;
          ctx.fill();

          ctx.shadowBlur = 0;

          // Core dot
          ctx.beginPath();
          ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb},${a * (tier === 0 ? 1 : 0.5)})`;
          ctx.fill();
        });
      });

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
