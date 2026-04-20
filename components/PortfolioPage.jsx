'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── Tokens ──────────────────────────────────────────────── */
const BG    = '#0C0C0E';
const BGCARD= '#101012';
const LINE  = 'rgba(255,255,255,0.07)';
const LINE2 = 'rgba(255,255,255,0.035)';
const T1    = '#E4E1DB';
const T2    = '#89877F';
const T3    = '#44413E';
const AMBER = '#C08B38';
const A2    = 'rgba(192,139,56,';

/* ── Scroll reveal ───────────────────────────────────────── */
function FadeUp({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.06 });
  return (
    <motion.div
      ref={ref} style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* ── Section divider with ghost watermark ───────────────── */
function Divider({ num, title }) {
  return (
    <div style={{ marginBottom: '3.5rem', position: 'relative', overflow: 'hidden' }}>
      {/* Ghost number — editorial depth */}
      <span aria-hidden="true" style={{
        position: 'absolute', right: '-0.5rem', top: '-1.5rem',
        fontFamily: 'var(--font-mono)', fontWeight: 700,
        fontSize: 'clamp(5rem, 14vw, 9rem)',
        color: 'rgba(255,255,255,0.028)',
        letterSpacing: '-0.06em', lineHeight: 1,
        userSelect: 'none', pointerEvents: 'none',
      }}>
        {num}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', position: 'relative' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.26em', color: AMBER, flexShrink: 0 }}>
          {num}
        </span>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
          fontSize: 'clamp(2rem,3.8vw,3.2rem)', letterSpacing: '-0.025em', lineHeight: 1, color: T1, flexShrink: 0,
        }}>
          {title}
        </h2>
        <div style={{ flex: 1, height: 1, background: LINE }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO — with photo portrait
   ═══════════════════════════════════════════════════════════ */
function Hero() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      style={{
        background: BG,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.016) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.016) 1px,transparent 1px)`,
        backgroundSize: '80px 80px',
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        padding: '0 var(--pad)', paddingTop: '7rem', paddingBottom: '5rem',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Low-key ambient bottom-left glow */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '30%', height: '30%',
        background: `radial-gradient(ellipse at 0% 100%,${A2}0.07) 0%,transparent 65%)`,
        pointerEvents: 'none' }} />

      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* ── Availability pill ── */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '3rem' }}
        >
          <motion.span animate={{ opacity: [1, 0.25, 1] }} transition={{ duration: 2.2, repeat: Infinity }}
            style={{ width: 6, height: 6, borderRadius: '50%', background: AMBER, flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: T3 }}>
            Open to opportunities
          </span>
        </motion.div>

        {/* ── Two-column: text LEFT, portrait RIGHT ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'end', marginBottom: '3.5rem' }}>
          {/* Left: name + info */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
                fontSize: 'var(--text-hero)', lineHeight: 0.86, letterSpacing: '-0.035em',
                color: T1, marginBottom: '0.9rem',
              }}
            >
              Dylan<br />Cheballah
            </motion.h1>

            {/* Amber draw line */}
            <div style={{ overflow: 'hidden', marginBottom: '2.2rem' }}>
              <motion.div
                initial={{ width: 0 }} animate={{ width: '100%' }}
                transition={{ delay: 1.0, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: 1, background: `linear-gradient(to right,${AMBER},${A2}0.12))` }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.75 }}
              style={{ color: T2, fontSize: 'clamp(0.95rem,1.5vw,1.08rem)', fontWeight: 300, lineHeight: 1.82, maxWidth: '50ch', marginBottom: '2.75rem' }}
            >
              Data Engineer & System Analyst. Technology Consultant with hands-on
              experience in enterprise data environments and client delivery at Hollard Insurance,
              one of South Africa's largest insurers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82, duration: 0.65 }}
              style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}
            >
              <button
                onClick={() => go('experience')}
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.63rem', letterSpacing: '0.18em',
                  textTransform: 'uppercase', padding: '0.85rem 2rem', cursor: 'pointer',
                  background: `${A2}0.1)`, border: `1px solid ${A2}0.3)`, color: AMBER,
                  transition: 'background 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = `${A2}0.18)`; e.currentTarget.style.borderColor = `${A2}0.5)`; }}
                onMouseLeave={e => { e.currentTarget.style.background = `${A2}0.1)`; e.currentTarget.style.borderColor = `${A2}0.3)`; }}
              >
                View Work ↓
              </button>
              <a
                href="/DylanCheballahCv.pdf" download
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.63rem', letterSpacing: '0.18em',
                  textTransform: 'uppercase', padding: '0.85rem 2rem',
                  border: `1px solid ${LINE}`, color: T2, transition: 'color 0.2s, border-color 0.2s',
                  display: 'inline-flex', alignItems: 'center',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = T1; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = T2; e.currentTarget.style.borderColor = LINE; }}
              >
                Resume ↓
              </a>
            </motion.div>
          </div>

          {/* Right: portrait */}
          <motion.div
            className="hide-mobile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', flexShrink: 0 }}
          >
            {/* Offset decorative frame */}
            <div style={{
              position: 'absolute', top: 14, right: -14, bottom: -14, left: 14,
              border: `1px solid ${A2}0.3)`,
              pointerEvents: 'none', zIndex: 0,
            }} />
            {/* Photo */}
            <div style={{
              width: 'clamp(180px, 18vw, 240px)',
              aspectRatio: '3/4',
              overflow: 'hidden',
              position: 'relative', zIndex: 1,
            }}>
              <img
                src="/dylan.jpg"
                alt="Dylan Cheballah"
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  filter: 'grayscale(10%) contrast(1.04)',
                  display: 'block',
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* ── Scrolling skills ticker ── */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 0.7 }}
          style={{ overflow: 'hidden', borderTop: `1px solid ${LINE2}`, padding: '0.7rem 0', marginBottom: '0' }}
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'flex', gap: '3rem', whiteSpace: 'nowrap', alignItems: 'center' }}
          >
            {[
              'SQL', 'Data Analysis', 'Python', 'React', 'MongoDB', 'Power Automate',
              'Data Validation', 'ERDs', 'ETL', 'SQL Server', 'JavaScript', 'C#', 'RAG', 'Vector DB',
              'SQL', 'Data Analysis', 'Python', 'React', 'MongoDB', 'Power Automate',
              'Data Validation', 'ERDs', 'ETL', 'SQL Server', 'JavaScript', 'C#', 'RAG', 'Vector DB',
            ].map((s, i) => (
              <span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: T3, flexShrink: 0 }}>
                {i % 14 === 0 && i > 0 ? null : null}{s}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Meta strip ── */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.7 }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`,
          }}
        >
          {[
            { l: 'Company',  v: 'Convergenc3'           },
            { l: 'Client',   v: 'Hollard Insurance'     },
            { l: 'Degree',   v: 'B.Computing · 2026'    },
            { l: 'Location', v: 'Johannesburg, ZA'      },
          ].map((m, i) => (
            <div key={m.l} style={{
              padding: '1rem 0', borderRight: i < 3 ? `1px solid ${LINE}` : 'none',
              paddingLeft: i === 0 ? 0 : '1.5rem', paddingRight: i < 3 ? '1.5rem' : 0,
            }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.56rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: T3, marginBottom: '0.28rem' }}>{m.l}</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: T2 }}>{m.v}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ABOUT — personal voice, not a repeat of experience
   ═══════════════════════════════════════════════════════════ */
function About() {
  return (
    <section id="about" style={{ background: BG, padding: '0 var(--pad)' }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', borderTop: `1px solid ${LINE}`, paddingTop: '6rem', paddingBottom: '6rem' }}>
        <FadeUp><Divider num="01" title="About" /></FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          <FadeUp>
            <div>
              <p style={{ color: T2, fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.88, marginBottom: '1.3rem' }}>
                Technology Consultant and final-year computing student with hands-on experience
                working across data and systems in a real business environment.
                Comfortable using SQL, working across multiple databases, and understanding
                how data is structured and used within organisations.
              </p>
              <p style={{ color: T2, fontSize: '0.93rem', fontWeight: 300, lineHeight: 1.85, marginBottom: '1.3rem' }}>
                My experience spans internal product development and client work at Hollard Insurance,
                with direct exposure to real-world data challenges, stakeholder environments,
                and the day-to-day realities of enterprise delivery.
              </p>
              <p style={{ color: T2, fontSize: '0.93rem', fontWeight: 300, lineHeight: 1.82 }}>
                I can work across both technical and business contexts — whether that's
                writing SQL to investigate a data issue or translating a business requirement
                into something actionable.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div>
              {[
                { k: 'Role',     v: 'Technology Consultant'           },
                { k: 'Company',  v: 'Convergenc3'                     },
                { k: 'Client',   v: 'Hollard Insurance Group'         },
                { k: 'Focus',    v: 'Data Engineering · Systems'      },
                { k: 'Degree',   v: 'B.Computing — Belgium Campus'    },
                { k: 'Year',     v: 'Final year, graduating 2026'     },
                { k: 'Location', v: 'Johannesburg, ZA'                },
                { k: 'Status',   v: 'Open to opportunities'           },
              ].map((row, i) => (
                <div key={row.k} style={{
                  display: 'grid', gridTemplateColumns: '6rem 1fr', gap: '1rem',
                  padding: '0.72rem 0', borderBottom: `1px solid ${LINE2}`,
                  ...(i === 0 ? { borderTop: `1px solid ${LINE2}` } : {}),
                }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: T3, paddingTop: '0.08rem' }}>{row.k}</span>
                  <span style={{ color: T2, fontSize: '0.87rem', lineHeight: 1.5 }}>{row.v}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE — exact CV content
   ═══════════════════════════════════════════════════════════ */
function Experience() {
  const items = [
    {
      period: 'Jan 2026 – Present',
      company: 'Hollard Insurance',
      role: 'Client Work — Data Engineering',
      via: 'via Convergenc3',
      bullets: [
        'SQL to query, clean, and analyse data across multiple enterprise databases',
        'Identified and investigated data issues affecting reporting and system outputs',
        'Validated data and analysed datasets to find gaps, inconsistencies, and missing information',
        'Investigated root causes of data issues and identified ways to improve data quality',
        'Created and worked with ERDs to map data structures across systems',
        'Assisted in gathering business requirements and translating them into data-related work',
        'Worked with senior members of the data team, including the Head of Data',
      ],
      tags: ['SQL', 'Data Analysis', 'Data Validation', 'ERDs', 'Enterprise Systems'],
    },
    {
      period: 'Aug 2025 – Present',
      company: 'Convergenc3',
      role: 'Internal Product Development',
      via: 'Internal',
      bullets: [
        'Built an employee onboarding system used across the business for graduates and experienced hires',
        'Created role-based onboarding flows to deliver relevant tasks and content per user',
        'Developed frontend components using React with a focus on usability',
        'Used Power Automate to automate workflows, notifications, and task tracking',
        'Worked with MongoDB to store and manage application data',
        'Built an internal document search tool using a RAG approach, allowing users to query company documents in plain language',
        'Used a vector database to improve search accuracy over keyword-based approaches',
        'Ran the model locally to keep company data secure — no external exposure',
      ],
      tags: ['React', 'MongoDB', 'Power Automate', 'Python', 'RAG', 'Vector DB'],
    },
  ];

  return (
    <section id="experience" style={{ background: BG, padding: '0 var(--pad)' }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', borderTop: `1px solid ${LINE}`, paddingTop: '6rem', paddingBottom: '6rem' }}>
        <FadeUp><Divider num="02" title="Experience" /></FadeUp>
        {items.map((item, i) => (
          <FadeUp key={item.company + item.period} delay={i * 0.06}>
            <div style={{
              borderBottom: i < items.length - 1 ? `1px solid ${LINE2}` : 'none',
              paddingBottom: i < items.length - 1 ? '2.75rem' : 0,
              marginBottom: i < items.length - 1 ? '2.75rem' : 0,
              borderLeft: `1px solid ${A2}0.25)`,
              paddingLeft: '2rem',
              position: 'relative',
            }}>
              {/* Timeline dot */}
              <div style={{
                position: 'absolute', left: -4, top: '0.38rem',
                width: 7, height: 7, borderRadius: '50%',
                background: AMBER,
                boxShadow: `0 0 8px ${A2}0.55)`,
              }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.75rem 2rem', marginBottom: '1.1rem', alignItems: 'start' }}>
                <div>
                  <h3 style={{ fontWeight: 600, fontSize: '0.98rem', color: T1, letterSpacing: '-0.01em', marginBottom: '0.2rem' }}>
                    {item.company}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: T2 }}>{item.role}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: T3, marginTop: '0.12rem' }}>{item.via}</p>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: T2, whiteSpace: 'nowrap', textAlign: 'right' }}>
                  {item.period}
                </span>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.2rem' }}>
                {item.bullets.map((b, j) => (
                  <li key={j} style={{ color: T2, fontSize: '0.91rem', lineHeight: 1.74, paddingLeft: '1.15rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: AMBER, fontSize: '0.78em', top: '0.06em' }}>—</span>
                    {b}
                  </li>
                ))}
              </ul>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: T3, letterSpacing: '0.08em' }}>
                {item.tags.join(' · ')}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS — 3 from CV (pipeline + EMS + Healthcare)
   ═══════════════════════════════════════════════════════════ */
function Projects() {
  const projects = [
    {
      year: '2025',
      title: 'Data Pipeline & Reporting Project',
      summary: 'End-to-end data pipeline for processing and reporting.',
      bullets: [
        'Extracted and transformed raw data into a clean, usable format for reporting',
        'Used SQL and scripting to automate data preparation steps',
        'Structured datasets to make them easier to analyse and work with',
        'Improved data reliability and usability across reporting workflows',
      ],
      tags: ['SQL', 'Python', 'ETL', 'Automation', 'Reporting'],
    },
    {
      year: '2024',
      title: 'Employee Management System',
      summary: 'Desktop application for managing employee records.',
      bullets: [
        'Built with C# and SQL Server — full CRUD with proper database integration',
        'Designed clean, user-friendly forms for managing and inputting data',
        'Added validation, search, and filtering to improve usability and data accuracy',
        'Maintained clean structure across both code and database schema',
      ],
      tags: ['C#', '.NET', 'SQL Server', 'Desktop App'],
    },
    {
      year: '2024',
      title: 'Healthcare Contract Management',
      summary: 'System for managing contracts and reports across clinical teams.',
      bullets: [
        'Worked across frontend and backend components of the system',
        'Implemented filtering, sorting, and role-based access control',
        'Participated in Agile development, collaborated using GitHub',
        'Built modular, maintainable components across the system',
      ],
      tags: ['Full-Stack', 'RBAC', 'Agile', 'GitHub'],
    },
  ];

  return (
    <section id="projects" style={{ background: BG, padding: '0 var(--pad)' }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', borderTop: `1px solid ${LINE}`, paddingTop: '6rem', paddingBottom: '6rem' }}>
        <FadeUp><Divider num="03" title="Projects" /></FadeUp>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', background: LINE }}>
          {projects.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.06}>
              <div
                style={{
                  background: BGCARD, padding: '2rem', height: '100%',
                  display: 'flex', flexDirection: 'column', position: 'relative',
                  transition: 'background 0.25s', cursor: 'default', overflow: 'hidden',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#141416'}
                onMouseLeave={e => e.currentTarget.style.background = BGCARD}
              >
                {/* Ghost index watermark */}
                <span aria-hidden="true" style={{
                  position: 'absolute', bottom: '-0.5rem', right: '0.75rem',
                  fontFamily: 'var(--font-mono)', fontWeight: 700,
                  fontSize: '5.5rem', letterSpacing: '-0.06em', lineHeight: 1,
                  color: 'rgba(255,255,255,0.032)',
                  userSelect: 'none', pointerEvents: 'none',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: AMBER, letterSpacing: '0.1em' }}>{p.year}</span>
                </div>
                <h3 style={{ fontWeight: 600, fontSize: '0.97rem', color: T1, letterSpacing: '-0.01em', lineHeight: 1.3, marginBottom: '0.5rem' }}>
                  {p.title}
                </h3>
                <p style={{ color: T3, fontSize: '0.82rem', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '1.1rem' }}>
                  {p.summary}
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1, marginBottom: '1.25rem' }}>
                  {p.bullets.map((b, j) => (
                    <li key={j} style={{ color: T2, fontSize: '0.87rem', lineHeight: 1.7, paddingLeft: '1.15rem', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: T3, fontSize: '0.78em' }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: T3, letterSpacing: '0.08em' }}>
                  {p.tags.join(' · ')}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SKILLS — exact CV content
   ═══════════════════════════════════════════════════════════ */
function Skills() {
  const rows = [
    { l: 'Data',      v: 'SQL (data querying, cleaning, validation) · Data Analysis · Data Validation · Entity Relationship Diagrams' },
    { l: 'Languages', v: 'SQL · Python · Java · C# · JavaScript' },
    { l: 'Frontend',  v: 'React · HTML · CSS' },
    { l: 'Databases', v: 'SQL Server · MongoDB' },
    { l: 'Tools',     v: 'Power Automate · Vector Databases · GitHub' },
  ];

  return (
    <section id="skills" style={{ background: BG, padding: '0 var(--pad)' }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', borderTop: `1px solid ${LINE}`, paddingTop: '6rem', paddingBottom: '6rem' }}>
        <FadeUp><Divider num="04" title="Skills" /></FadeUp>
        <FadeUp delay={0.04}>
          <div>
            {rows.map((row, i) => (
              <div key={row.l} style={{
                display: 'grid', gridTemplateColumns: 'minmax(6rem,8rem) 1fr', gap: '2rem',
                padding: '1.05rem 0',
                borderBottom: i < rows.length - 1 ? `1px solid ${LINE2}` : 'none',
                borderTop: i === 0 ? `1px solid ${LINE2}` : 'none',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: AMBER, paddingTop: '0.1rem' }}>
                  {row.l}
                </span>
                <span style={{ color: T2, fontSize: '0.9rem', lineHeight: 1.75 }}>{row.v}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   EDUCATION + CONTACT — with phone number
   ═══════════════════════════════════════════════════════════ */
function Contact() {
  return (
    <section id="contact" style={{ background: BG, padding: '0 var(--pad)', paddingBottom: 0 }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', borderTop: `1px solid ${LINE}`, paddingTop: '6rem' }}>

        {/* Education */}
        <FadeUp><Divider num="05" title="Education" /></FadeUp>
        <FadeUp>
          <div style={{ marginBottom: '6rem' }}>
            <div style={{ padding: '1.6rem 0', borderTop: `1px solid ${LINE2}`, borderBottom: `1px solid ${LINE2}` }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem 3rem' }}>
                <div>
                  <h3 style={{ fontWeight: 600, fontSize: '0.96rem', color: T1, marginBottom: '0.25rem' }}>
                    Bachelor of Computing
                  </h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: T3, marginBottom: '0.5rem' }}>Belgium Campus iTversity</p>
                  {/* Average — verified accurate */}
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    background: `${A2}0.1)`, border: `1px solid ${A2}0.25)`,
                    padding: '0.3rem 0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: T3 }}>Average</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, color: AMBER }}>75%</span>
                  </div>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: AMBER, marginBottom: '0.45rem' }}>2022 – 2026 (expected)</p>
                  <p style={{ color: T2, fontSize: '0.87rem', lineHeight: 1.65 }}>
                    Data Structures · Mathematics · Statistics · Database Management · Software Engineering · Web Development · Project Management · Machine Learning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Contact */}
        <FadeUp><Divider num="06" title="Get In Touch" /></FadeUp>
        <FadeUp>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '3rem 5rem', paddingBottom: '6rem',
          }}>
            <div>
              <p style={{ color: T2, fontSize: '0.93rem', lineHeight: 1.85, marginBottom: '2.5rem', maxWidth: '42ch' }}>
                Open to data engineering roles and consultant positions at firms where
                technical rigour and business context are both valued.
                Johannesburg-based, available immediately.
              </p>

              {/* Contact details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                <a href="mailto:cheballahdylan02@gmail.com"
                  style={{ fontSize: 'clamp(0.95rem, 1.7vw, 1.22rem)', fontWeight: 600, color: T1, letterSpacing: '-0.01em', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = AMBER}
                  onMouseLeave={e => e.currentTarget.style.color = T1}>
                  cheballahdylan02@gmail.com
                </a>
                <a href="tel:+27678630353"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: T2, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = T1}
                  onMouseLeave={e => e.currentTarget.style.color = T2}>
                  067 863 0353
                </a>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                {[
                  { l: 'LinkedIn ↗', h: 'https://www.linkedin.com/in/dylan-cheballah-0b8051249/' },
                  { l: 'GitHub ↗',   h: 'https://github.com/DylanCheballah'                       },
                ].map(s => (
                  <a key={s.l} href={s.h} target="_blank" rel="noreferrer"
                    style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.18em',
                      textTransform: 'uppercase', padding: '0.72rem 1.6rem',
                      border: `1px solid ${LINE}`, color: T2, transition: 'color 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = T1; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = T2; e.currentTarget.style.borderColor = LINE; }}>
                    {s.l}
                  </a>
                ))}
              </div>
            </div>

            {/* Profile JSON panel */}
            <div style={{
              background: BGCARD, border: `1px solid ${LINE}`,
              borderLeft: `2px solid ${AMBER}`, padding: '1.75rem',
            }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: AMBER, marginBottom: '1.25rem' }}>
                profile.json
              </p>
              {[
                ['name',     'Dylan Cheballah'           ],
                ['role',     'Data Engineer & Analyst'   ],
                ['company',  'Convergenc3'               ],
                ['client',   'Hollard Insurance'         ],
                ['phone',    '067 863 0353'              ],
                ['location', 'Johannesburg, ZA'          ],
                ['degree',   'B.Computing (2026)'        ],
                ['status',   'Open to opportunities'     ],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'grid', gridTemplateColumns: '5.5rem 1fr', gap: '0.5rem', padding: '0.35rem 0', borderBottom: `1px solid ${LINE2}` }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: T3 }}>{k}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: T2 }}>"{v}"</span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Footer */}
        <div style={{
          borderTop: `1px solid ${LINE}`, padding: '1.75rem 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700, fontSize: '1.35rem', color: T3 }}>DC</span>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: T3, letterSpacing: '0.08em' }}>
            © 2026 Dylan Cheballah · Data Engineer · Johannesburg
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Root ────────────────────────────────────────────────── */
export default function PortfolioPage() {
  return (
    <div style={{ background: BG }}>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
