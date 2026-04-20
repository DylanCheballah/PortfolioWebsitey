'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { href: '#about',      label: 'About'      },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects'   },
  { href: '#skills',     label: 'Skills'     },
  { href: '#contact',    label: 'Contact'    },
];

const BG    = '#0C0C0E';
const LINE  = 'rgba(255,255,255,0.07)';
const T1    = '#E2DFDA';
const T2    = '#8A8884';
const T3    = '#4C4A48';
const AMBER = '#C99040';

export default function Nav() {
  const [scrolled,  setScrolled]  = useState(false);
  const [active,    setActive]    = useState('');
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const ids = LINKS.map(l => l.href.slice(1));
      let found = '';
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 120 && bottom > 120) found = id;
        }
      });
      setActive(found);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '3.5rem',
          padding: '0 clamp(1.5rem, 4vw, 4rem)',
          background: scrolled
            ? 'rgba(12,12,14,0.97)'
            : 'transparent',
          borderBottom: scrolled
            ? `1px solid ${LINE}`
            : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background 0.35s, border-color 0.35s, backdrop-filter 0.35s',
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => go(e, '#hero')}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 700,
            fontSize: '1.25rem',
            color: T1,
            letterSpacing: '-0.02em',
          }}
        >
          DC
        </a>

        {/* Desktop links */}
        <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          {LINKS.map(({ href, label }) => {
            const isA = active === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={e => go(e, href)}
                className={`nav-link${isA ? ' active' : ''}`}
                style={{ color: isA ? AMBER : T3 }}
              >
                {label}
              </a>
            );
          })}
        </nav>

        {/* Right: resume + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href="/DylanCheballahCv.pdf"
            download
            className="btn hide-mobile"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', padding: '0.4rem 1.1rem', border: `1px solid ${LINE}`, color: T2, transition: 'color 0.2s, border-color 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = T1; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = T2; e.currentTarget.style.borderColor = LINE; }}
          >
            Resume ↓
          </a>

          {/* Hamburger */}
          <button
            className="show-mobile"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem', display: 'flex', flexDirection: 'column', gap: '5px' }}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 1
                      ? { opacity: 0, width: 0 }
                      : i === 0
                      ? { rotate: 45, y: 7 }
                      : { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0, opacity: 1, width: 20 }
                }
                style={{ display: 'block', height: 1.5, width: 20, background: T2, transformOrigin: 'center' }}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', top: '3.5rem', left: 0, right: 0,
              background: 'rgba(12,12,14,0.99)',
              borderBottom: `1px solid ${LINE}`,
              zIndex: 99,
              padding: '1.5rem clamp(1.5rem, 4vw, 4rem) 2rem',
              display: 'flex', flexDirection: 'column', gap: '1.5rem',
            }}
          >
            {LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={e => go(e, href)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: active === href.slice(1) ? AMBER : T2,
                }}
              >
                {label}
              </a>
            ))}
            <a
              href="/cv.pdf"
              download
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: T3,
                paddingTop: '1rem',
                borderTop: `1px solid ${LINE}`,
              }}
            >
              Resume ↓
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
