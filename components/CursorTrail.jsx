'use client';

import { useEffect, useRef } from 'react';

const TRAIL_MS = 600; // how long a point of the ribbon lives
const COLOR = '37, 65, 217'; // the site's cobalt accent

/**
 * A soft cobalt ribbon that follows the mouse and fades, plus a dot that
 * eases after the pointer and opens into a ring over anything clickable.
 * Only for fine pointers (mouse/trackpad) and only when motion is allowed.
 */
export default function CursorTrail() {
  const canvasRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const canvas = canvasRef.current;
    const dot = dotRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let points = [];
    let mouse = { x: -100, y: -100 };
    let pos = { x: -100, y: -100 };
    let hovering = false;
    let visible = false;
    let raf;

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (!visible) {
        visible = true;
        pos = { ...mouse };
        dot.style.opacity = '1';
      }
      hovering = !!e.target.closest?.('a, button, [role="button"]');
    };
    const onLeave = () => {
      visible = false;
      dot.style.opacity = '0';
    };

    const draw = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.t < TRAIL_MS);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Tapered ribbon: each segment gets thinner and fainter with age.
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const life = 1 - (now - b.t) / TRAIL_MS;
        ctx.strokeStyle = `rgba(${COLOR}, ${0.7 * life * life})`;
        ctx.lineWidth = 1.5 + 8 * life;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // The dot eases after the pointer for a slightly weighted feel.
      pos.x += (mouse.x - pos.x) * 0.22;
      pos.y += (mouse.y - pos.y) * 0.22;
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) scale(${hovering ? 6 : 1})`;
      dot.classList.toggle('is-hover', hovering);

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="trail-canvas" aria-hidden="true" />
      <span ref={dotRef} className="trail-dot" aria-hidden="true" />
    </>
  );
}
