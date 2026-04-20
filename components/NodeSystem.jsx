'use client';
import { useEffect, useRef } from 'react';

/* ── Node definitions ────────────────────────────────────────
   x,y = % of canvas W/H  r = base radius  depth: 0=fg 1=bg
   col: B=blue P=purple  phase: animation offset
   aS=activationStart aF=activationFull (scroll progress)
─────────────────────────────────────────────────────────── */
const NODES = [
  // S0 · Hero seeds
  { x:45, y:10, r:4.5, depth:0, col:'B', phase:0.0, aS:0.00, aF:0.08 },
  { x:72, y: 8, r:3.0, depth:1, col:'P', phase:0.7, aS:0.00, aF:0.10 },
  { x:88, y:18, r:5.0, depth:0, col:'B', phase:1.4, aS:0.02, aF:0.10 },
  { x:60, y:24, r:3.5, depth:1, col:'P', phase:2.1, aS:0.04, aF:0.12 },
  // S1 · About cluster
  { x:28, y:32, r:5.0, depth:0, col:'P', phase:0.3, aS:0.10, aF:0.22 },
  { x:55, y:28, r:6.0, depth:0, col:'B', phase:1.1, aS:0.12, aF:0.24 },
  { x:82, y:33, r:4.0, depth:0, col:'P', phase:1.8, aS:0.14, aF:0.26 },
  { x:38, y:40, r:3.0, depth:1, col:'B', phase:2.5, aS:0.16, aF:0.28 },
  { x:68, y:43, r:3.5, depth:1, col:'P', phase:0.8, aS:0.18, aF:0.30 },
  // S2 · Experience pipeline
  { x:22, y:52, r:5.5, depth:0, col:'B', phase:0.5, aS:0.28, aF:0.38 },
  { x:45, y:55, r:6.0, depth:0, col:'B', phase:1.3, aS:0.30, aF:0.40 },
  { x:68, y:50, r:5.0, depth:0, col:'B', phase:2.0, aS:0.32, aF:0.42 },
  { x:88, y:56, r:4.0, depth:0, col:'P', phase:0.9, aS:0.34, aF:0.44 },
  { x:33, y:62, r:3.0, depth:1, col:'P', phase:1.6, aS:0.36, aF:0.46 },
  { x:58, y:65, r:3.5, depth:1, col:'B', phase:2.3, aS:0.38, aF:0.48 },
  // S3 · Projects — Cluster A
  { x:18, y:71, r:5.0, depth:0, col:'B', phase:0.2, aS:0.45, aF:0.56 },
  { x:28, y:77, r:4.0, depth:0, col:'P', phase:1.0, aS:0.47, aF:0.58 },
  { x:22, y:83, r:3.0, depth:1, col:'B', phase:1.8, aS:0.49, aF:0.60 },
  // Cluster B
  { x:50, y:70, r:5.0, depth:0, col:'B', phase:0.6, aS:0.47, aF:0.58 },
  { x:62, y:76, r:4.0, depth:0, col:'P', phase:1.4, aS:0.49, aF:0.60 },
  { x:55, y:82, r:3.0, depth:1, col:'B', phase:2.2, aS:0.51, aF:0.62 },
  // Cluster C
  { x:80, y:72, r:5.0, depth:0, col:'P', phase:1.0, aS:0.49, aF:0.60 },
  { x:90, y:78, r:4.0, depth:0, col:'B', phase:1.8, aS:0.51, aF:0.62 },
  { x:82, y:84, r:3.0, depth:1, col:'P', phase:2.6, aS:0.53, aF:0.64 },
  // S4 · Skills
  { x:25, y:88, r:4.5, depth:0, col:'B', phase:0.4, aS:0.62, aF:0.72 },
  { x:48, y:90, r:5.5, depth:0, col:'P', phase:1.2, aS:0.64, aF:0.74 },
  { x:70, y:87, r:4.0, depth:0, col:'B', phase:2.0, aS:0.66, aF:0.76 },
  { x:88, y:92, r:3.0, depth:1, col:'P', phase:0.8, aS:0.68, aF:0.78 },
  // S5 · Contact
  { x:38, y:95, r:3.5, depth:1, col:'B', phase:1.5, aS:0.80, aF:0.90 },
  { x:62, y:97, r:3.0, depth:1, col:'P', phase:2.2, aS:0.82, aF:0.92 },
];

const CONNS = [
  // S0 internal
  {f:0,t:1,ph:0.0},{f:1,t:2,ph:0.3},{f:0,t:3,ph:0.6},{f:2,t:3,ph:0.9},
  // S0→S1
  {f:2,t:5,ph:0.15},{f:3,t:6,ph:0.45},
  // S1 internal
  {f:4,t:5,ph:0.1},{f:5,t:6,ph:0.4},{f:4,t:7,ph:0.7},{f:6,t:8,ph:1.0},
  // S1→S2
  {f:4,t:9,ph:0.2},{f:5,t:10,ph:0.5},{f:6,t:11,ph:0.8},
  // S2 internal
  {f:9,t:10,ph:0.3},{f:10,t:11,ph:0.6},{f:11,t:12,ph:0.9},
  {f:9,t:13,ph:0.2},{f:10,t:14,ph:0.5},
  // S2→S3
  {f:9,t:15,ph:0.1},{f:10,t:18,ph:0.4},{f:11,t:21,ph:0.7},
  // S3 cluster A
  {f:15,t:16,ph:0.2},{f:16,t:17,ph:0.5},{f:15,t:17,ph:0.8},
  // S3 cluster B
  {f:18,t:19,ph:0.3},{f:19,t:20,ph:0.6},{f:18,t:20,ph:0.9},
  // S3 cluster C
  {f:21,t:22,ph:0.4},{f:22,t:23,ph:0.7},{f:21,t:23,ph:1.0},
  // S3→S4
  {f:16,t:24,ph:0.2},{f:19,t:25,ph:0.5},{f:22,t:26,ph:0.8},
  // S4 internal
  {f:24,t:25,ph:0.3},{f:25,t:26,ph:0.6},{f:26,t:27,ph:0.9},
  // S4→S5
  {f:25,t:28,ph:0.2},{f:26,t:29,ph:0.5},
];

export default function NodeSystem({ scrollYProgress }) {
  const canvasRef = useRef(null);
  const progressRef = useRef(0);

  useEffect(() => {
    return scrollYProgress.on('change', v => { progressRef.current = v; });
  }, [scrollYProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width  = rect.width  * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const draw = () => {
      const p = progressRef.current;
      const t = Date.now() * 0.001;
      const dpr = window.devicePixelRatio || 1;
      const W = canvas.width  / dpr;
      const H = canvas.height / dpr;

      ctx.clearRect(0, 0, W, H);

      // Ambient bg glow
      const bg = ctx.createRadialGradient(W*.5, H*.35, 0, W*.5, H*.5, W*.9);
      bg.addColorStop(0, 'rgba(14,40,64,0.22)');
      bg.addColorStop(1, 'rgba(8,11,18,0)');
      ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);

      // Per-node opacity
      const nA = NODES.map(n => {
        if (p <= n.aS) return 0;
        if (p <= n.aF) return clamp((p - n.aS) / (n.aF - n.aS), 0, 1);
        return 1;
      });

      // Connections
      CONNS.forEach(c => {
        const alpha = Math.min(nA[c.f], nA[c.t]);
        if (alpha < 0.01) return;
        const n1 = NODES[c.f], n2 = NODES[c.t];
        const x1 = n1.x/100*W, y1 = n1.y/100*H;
        const x2 = n2.x/100*W, y2 = n2.y/100*H;
        const isBlue = n1.col === 'B' || n2.col === 'B';
        const fgLine = n1.depth===0 && n2.depth===0;
        const rgb = isBlue ? '34,211,238' : '139,92,246';

        ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
        ctx.strokeStyle = `rgba(${rgb},${alpha*(fgLine?0.18:0.08)})`;
        ctx.lineWidth = fgLine ? 0.8 : 0.4;
        ctx.stroke();

        // Flow particle
        const fp = ((t*0.22 + c.ph) % 1);
        const fx = x1+(x2-x1)*fp, fy = y1+(y2-y1)*fp;
        const gr = ctx.createRadialGradient(fx,fy,0,fx,fy,5);
        gr.addColorStop(0, `rgba(${rgb},${alpha*0.8})`);
        gr.addColorStop(1, `rgba(${rgb},0)`);
        ctx.beginPath(); ctx.arc(fx,fy,5,0,Math.PI*2);
        ctx.fillStyle = gr; ctx.fill();
      });

      // Nodes — background then foreground
      [1, 0].forEach(td => {
        NODES.forEach((n, i) => {
          if (n.depth !== td) return;
          const alpha = nA[i]; if (alpha < 0.005) return;
          const x = n.x/100*W, y = n.y/100*H;
          const pulse = 1 + Math.sin(t*1.4 + n.phase) * (td===0 ? 0.13 : 0.06);
          const r = n.r * pulse;
          const rgb = n.col==='B' ? '34,211,238' : '139,92,246';
          const baseA = td===0 ? 0.88 : 0.28;

          if (td===0) { ctx.shadowBlur=16; ctx.shadowColor=n.col==='B'?'#22d3ee':'#8b5cf6'; }

          const gr = ctx.createRadialGradient(x,y,0,x,y,r*1.8);
          gr.addColorStop(0, `rgba(${rgb},${alpha*baseA})`);
          gr.addColorStop(0.55,`rgba(${rgb},${alpha*baseA*0.45})`);
          gr.addColorStop(1,  `rgba(${rgb},0)`);
          ctx.beginPath(); ctx.arc(x,y,r*1.8,0,Math.PI*2);
          ctx.fillStyle = gr; ctx.fill();
          ctx.shadowBlur = 0;

          // Core dot
          ctx.beginPath(); ctx.arc(x,y,r*0.5,0,Math.PI*2);
          ctx.fillStyle = `rgba(${rgb},${alpha*(td===0?1:0.5)})`;
          ctx.fill();
        });
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} style={{ width:'100%', height:'100%', display:'block' }} />;
}
