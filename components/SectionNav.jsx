'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/*
 * Floating right-edge section indicator — appears after the hero,
 * tracks the active section, works over both dark and light backgrounds.
 */

const SECTIONS = [
  { id: 'about',      num: '01', label: 'Profile'    },
  { id: 'experience', num: '02', label: 'Work'        },
  { id: 'projects',   num: '03', label: 'Projects'   },
  { id: 'skills',     num: '04', label: 'Stack'       },
  { id: 'contact',    num: '05', label: 'Contact'     },
];

const C     = '#22d3ee';
const V     = '#8b5cf6';
const TRACK = 'rgba(255,255,255,0.08)';

export default function SectionNav() {
  const [active,  setActive]  = useState('');
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState('');

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="snav"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Section navigation"
          className="hide-mobile"
          style={{
            position: 'fixed',
            right: 'clamp(1rem, 2.5vw, 2.5rem)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '1.5rem',
          }}
        >
          {/* Vertical rail */}
          <div style={{
            position: 'absolute',
            right: '3.5px', top: 0, bottom: 0, width: 1,
            background: `linear-gradient(to bottom,transparent,${C}40,${V}30,transparent)`,
          }} />

          {SECTIONS.map(({ id, num, label }) => {
            const isActive  = active === id;
            const isHovered = hovered === id;

            return (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                onMouseEnter={() => setHovered(id)}
                onMouseLeave={() => setHovered('')}
                aria-label={`Go to ${label}`}
                style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0, position: 'relative' }}
              >
                {/* Label — slides in on hover / active */}
                <AnimatePresence>
                  {(isHovered || isActive) && (
                    <motion.span
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.18 }}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.54rem',
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                        color: isActive ? C : 'rgba(238,236,234,0.5)',
                        whiteSpace: 'nowrap',
                        /* Dark pill so it's readable on cream sections too */
                        background: 'rgba(6,6,6,0.7)',
                        padding: '0.2rem 0.55rem',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      {num} · {label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Dot */}
                <motion.div
                  animate={{
                    width:     isActive ? 8 : isHovered ? 6 : 4,
                    height:    isActive ? 8 : isHovered ? 6 : 4,
                    background: isActive
                      ? C
                      : isHovered
                      ? 'rgba(238,236,234,0.55)'
                      : 'rgba(238,236,234,0.18)',
                    boxShadow: isActive
                      ? `0 0 12px ${C}, 0 0 4px ${C}80`
                      : isHovered
                      ? '0 0 0 1px rgba(238,236,234,0.35)'
                      : '0 0 0 1px rgba(238,236,234,0.16)',
                  }}
                  transition={{ duration: 0.22 }}
                  style={{ borderRadius: '50%', flexShrink: 0 }}
                />
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
