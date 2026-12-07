'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * A year (or any number) whose digits roll into place like an odometer
 * when it scrolls into view. Screen readers get the plain value.
 */
export default function Odometer({ value, className = '' }) {
  const ref = useRef(null);
  const chars = String(value).split('');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const columns = el.querySelectorAll('[data-digit]');

    const ctx = gsap.context(() => {
      columns.forEach((col, i) => {
        const target = Number(col.dataset.digit);
        // The server-rendered inline transform shows the right year without JS; hand control to GSAP.
        col.style.transform = '';
        if (reduce) {
          gsap.set(col, { yPercent: -(10 + target) * (100 / 20) });
          return;
        }
        // Roll through one full turn plus the target digit, so every column visibly spins.
        gsap.fromTo(
          col,
          { yPercent: 0 },
          {
            yPercent: -(10 + target) * (100 / 20),
            duration: 1.6 + i * 0.25,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        );
      });
    }, el);
    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={ref} className={`odo ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="odo-row">
        {chars.map((c, i) =>
          /\d/.test(c) ? (
            <span key={i} className="odo-window">
              <span
                className="odo-col"
                data-digit={c}
                style={{ transform: `translateY(${-(10 + Number(c)) * 5}%)` }}
              >
                {[...DIGITS, ...DIGITS].map((d, j) => (
                  <span key={j}>{d}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className="odo-sep">{c}</span>
          )
        )}
      </span>
    </span>
  );
}
