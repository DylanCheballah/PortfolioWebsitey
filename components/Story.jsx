'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Odometer from './Odometer';
import CursorTrail from './CursorTrail';

const EMAIL = 'cheballahdylan02@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/dylan-cheballah-0b8051249/';
const GITHUB = 'https://github.com/DylanCheballah';
const CV = '/DylanCheballahCv.pdf';

/* Every role at a glance, newest first. `to` is the chapter it opens. */
const TIMELINE = [
  { when: 'Nov 2026 – now', role: 'Agentic AI Engineer', org: 'Start-up client, Netherlands', logo: '/logos/convergenc3.png', to: '#ch-4', now: true },
  { when: 'Jul – Nov 2026', role: 'Business Engineer', org: 'WesBank', logo: '/logos/wesbank.png', to: '#ch-3' },
  { when: 'Jun 2026', role: 'Research and Development', org: 'Convergenc3', logo: '/logos/convergenc3.png', to: '#ch-2' },
  { when: 'Jan – May 2026', role: 'Data and Systems Analyst', org: 'Hollard', logo: '/logos/hollard.png', to: '#ch-2' },
  { when: 'Oct 2025 – Jan 2026', role: 'Software Engineer', org: 'Convergenc3', logo: '/logos/convergenc3.png', to: '#ch-2' },
  { when: 'Aug – Sep 2025', role: 'IT and Infrastructure Support', org: 'Embassy of Algeria', logo: '/logos/algeria.svg', flag: true, to: '#ch-1' },
];

/* One line of display type that rises out of a mask. */
function L({ children, className = '' }) {
  return (
    <span className={`m ${className}`}>
      <span>{children}</span>
    </span>
  );
}

/* Some company icons only exist as small favicons; never upscale those past their real size. */
const NATIVE = { '/logos/hollard.png': 48, '/logos/wesbank.png': 40, '/logos/belgiumcampus.png': 48 };

function Logo({ src, alt = '', size = 'md', flag = false }) {
  const native = NATIVE[src];
  return (
    <span className={`logo logo-${size} ${flag ? 'logo-flag' : ''}`}>
      <img src={src} alt={alt} style={native ? { '--native': `${native}px` } : undefined} />
    </span>
  );
}

function ChapterHead({ n, title, from, to }) {
  return (
    <header className="ch-head">
      <p className="ch-label">Chapter {n}<span>{title}</span></p>
      <h2 className="ch-years">
        <Odometer value={from} />
        {to && (
          <>
            <span className="ch-dash">–</span>
            {to === 'now' ? <span className="ch-now">Now</span> : <Odometer value={to} />}
          </>
        )}
      </h2>
    </header>
  );
}

/* A role: the left side (logo + company) stays pinned while the details scroll past.
   On phones the details fold away behind "Show details" so the page stays easy to skim. */
function Role({ logo, flag, company, role, dates, where, lead, children }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="role">
      <div className="role-aside">
        <Logo src={logo} size="lg" flag={flag} />
        <h3 className="role-company">{company}</h3>
        <p className="role-meta">
          <strong>{role}</strong>
          <br />
          {dates}
          {where && <><br />{where}</>}
        </p>
      </div>
      <div className={`role-body ${open ? 'is-open' : ''}`}>
        {lead && <p className="role-lead">{lead}</p>}
        <div className="role-more">{children}</div>
        <button type="button" className="role-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? 'Hide details' : 'Show details'}
        </button>
      </div>
    </article>
  );
}

/* Phone-only chapter bar, pinned to the bottom of the screen within thumb reach. */
const MOBILE_NAV = [
  { id: 'glance', label: 'Overview' },
  { id: 'ch-1', label: '2022' },
  { id: 'ch-2', label: '2025' },
  { id: 'ch-3', label: '2026' },
  { id: 'ch-4', label: 'Now' },
  { id: 'contact', label: 'Contact' },
];

function MobileNav({ active }) {
  const listRef = useRef(null);
  useEffect(() => {
    // Centre the current chapter inside the bar without ever scrolling the page itself.
    const list = listRef.current;
    const el = list?.querySelector(`[data-id="${active}"]`);
    if (list && el) list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);
  return (
    <nav className={`mnav ${active ? 'is-shown' : ''}`} aria-label="Chapters">
      <ul ref={listRef}>
        {MOBILE_NAV.map((n) => (
          <li key={n.id}>
            <a href={`#${n.id}`} data-id={n.id} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Story() {
  const root = useRef(null);
  const [chapter, setChapter] = useState('');
  const [active, setActive] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      // In-page links glide instead of jumping.
      document.querySelectorAll('a[href^="#"]').forEach((a) =>
        a.addEventListener('click', (e) => {
          const target = document.querySelector(a.getAttribute('href'));
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: -72 });
        })
      );
    }

    const ctx = gsap.context(() => {
      // The current chapter's name sits in the top bar.
      gsap.utils.toArray('[data-chapter]').forEach((sec) => {
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => {
            if (!self.isActive) return;
            setChapter(sec.dataset.chapter);
            setActive(sec.id);
          },
        });
      });
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom 50%',
        onToggle: (self) => {
          if (!self.isActive) return;
          setChapter('');
          setActive('');
        },
      });

      if (reduce) return;

      // The one orchestrated moment: name rises, portrait unmasks, the rest settles in.
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero .m > span', { yPercent: 110, duration: 1.3, stagger: 0.1 })
        .from('.hero-portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.3 }, '-=1.0')
        .from('.hero-foot > *', { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, '-=0.8');

      gsap.utils.toArray('.m').forEach((m) => {
        if (m.closest('.hero')) return;
        gsap.from(m.firstElementChild, {
          yPercent: 110,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: m, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray('.rise').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      // Timeline rows draw in one after another.
      gsap.from('.glance-row', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.glance', start: 'top 80%', once: true },
      });

      gsap.utils.toArray('.par img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }, root);

    return () => {
      ctx.revert();
      lenis?.destroy();
    };
  }, []);

  const copyEmail = async (e) => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      return; // fall through to the mailto link
    }
    e.preventDefault();
  };

  return (
    <div ref={root}>
      <CursorTrail />
      <MobileNav active={active === 'skills' ? 'ch-4' : active} />
      <header className="bar">
        <a href="#top" className="bar-name">Dylan Cheballah</a>
        <span className="bar-chapter" aria-live="polite">{chapter}</span>
        <nav className="bar-nav" aria-label="Main">
          <a href="#glance">Experience</a>
          <a href="#contact">Contact</a>
          <a href={CV} className="bar-cv" download>Download CV</a>
        </nav>
      </header>

      <main id="top">
        {/* ─── Hero ─────────────────────────────────────────── */}
        <section className="hero wrap">
          <div className="hero-top">
            <p>Technology consultant, Johannesburg</p>
            <p className="hero-now"><span className="dot" />Now: Agentic AI Engineer for a Netherlands start-up</p>
          </div>
          <div className="hero-main">
            <h1 className="hero-name">
              <L>Dylan</L>
              <L>Cheballah</L>
            </h1>
            <img className="hero-portrait" src="/photos/portrait.jpg" alt="Portrait of Dylan Cheballah" />
          </div>
          <div className="hero-foot">
            <p className="hero-intro">
              I sit with the people who run the business, find out what their data is really saying, and build what
              they need.
            </p>
            <a href="#glance" className="btn">See my experience</a>
          </div>
        </section>

        {/* ─── At a glance ──────────────────────────────────── */}
        <section className="glance theme-stone" id="glance" data-chapter="Experience at a glance">
          <div className="wrap">
            <div className="section-head">
              <h2 className="h2">Experience at a glance</h2>
              <p className="muted">Six roles in just over a year, across a bank, an insurer, an embassy and a start-up. Select one to read the full story.</p>
            </div>
            <ol className="glance-list">
              {TIMELINE.map((t) => (
                <li key={t.role + t.when} className="glance-row">
                  <a href={t.to}>
                    <span className="glance-when">{t.when}</span>
                    <Logo src={t.logo} size="sm" flag={t.flag} />
                    <span className="glance-role">{t.role}</span>
                    <span className="glance-org">
                      {t.org}
                      {t.now && <span className="tag">Now</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── Chapter 1 ──────────────────────────────────── */}
        <section className="chapter wrap" id="ch-1" data-chapter="Chapter 1  Foundations">
          <ChapterHead n="1" title="Foundations" from="2022" to="2025" />

          <div className="lede rise">
            <p className="lede-date">2022</p>
            <p>
              I started a Bachelor of Computing at Belgium Campus iTversity: data structures, statistics, databases,
              software engineering and machine learning.
            </p>
          </div>

          <div className="projects rise">
            <div className="project">
              <p className="lede-date">2024</p>
              <h3>Smart Energy Management System</h3>
              <p>A team project. We collected energy data from Arduino sensors and a solar panel, predicted usage with Python models, and built a Flutter app to monitor it live.</p>
            </div>
            <div className="project">
              <p className="lede-date">2025</p>
              <h3>Bedside Communication System</h3>
              <p>Some hospital patients can't speak or use a mouse. I built an offline app that lets them point a hand at a webcam to choose options like "pain", "water" or "call a nurse", and it reads the choice out loud.</p>
            </div>
            <div className="project">
              <p className="lede-date">2025</p>
              <h3>InterruptAI</h3>
              <p>A browser tool that learns how someone normally looks and behaves on camera, and suggests a break when that changes. Everything runs on the device, so no video leaves it.</p>
            </div>
          </div>

          <Role
            logo="/logos/algeria.svg"
            flag
            company="Embassy of Algeria"
            role="IT and Infrastructure Support"
            dates="Aug – Sep 2025, Pretoria"
          
            lead="My first full-time job: keeping an embassy's people and network running."
          >
            <ul>
              <li>Day-to-day IT support for embassy staff: hardware, software and user issues</li>
              <li>Looked after the network and IT infrastructure, from setup to troubleshooting</li>
              <li>I still help on weekends whenever they need IT, infrastructure or networking support</li>
            </ul>
          </Role>

          <figure className="moment rise">
            <div className="moment-img">
              <img src="/photos/reception.webp" alt="Dylan with Nkosazana Dlamini-Zuma at a diplomatic reception" />
            </div>
            <figcaption className="moment-cap">
              <p className="lede-date">1 November 2025</p>
              <p>
                The Algerian ambassador invited me to a reception for Algeria's Independence and Revolution Day, with
                ambassadors and officials from Africa, Europe and Latin America. Hearing how differently data shapes each
                country's priorities stayed with me. I also met Nkosazana Dlamini-Zuma.
              </p>
            </figcaption>
          </figure>
        </section>

        {/* ─── Chapter 2 ──────────────────────────────────── */}
        <section className="chapter theme-stone" id="ch-2" data-chapter="Chapter 2  Into industry">
          <div className="wrap">
            <ChapterHead n="2" title="Into industry" from="2025" to="2026" />

            <Role
              logo="/logos/convergenc3.png"
              company="Convergenc3"
              role="Junior Technology Consultant"
              dates="Oct 2025 – now, Johannesburg"
            
              lead="Convergenc3 places me with clients, and I build the company's own tools in between."
            >
              <h4>Software Engineer, internal products <span>Oct 2025 – Jan 2026</span></h4>
              <ul>
                <li>Built the onboarding platform the company uses for new graduates and experienced hires, so each person gets the tasks and content for their role</li>
                <li>React, Python and MongoDB, with Power Automate handling reminders, notifications and task tracking</li>
                <li>Created an internal search tool that answers staff questions from company documents and runs locally, so no data leaves the company</li>
              </ul>
              <h4>Research and Development <span>Jun 2026</span></h4>
              <ul>
                <li>Built and tested agents with open-source tools like Hermes, to see how well they plan and finish multi-step tasks</li>
                <li>Turned internal company documents into an organised knowledge base that staff and agents can both search</li>
              </ul>
            </Role>

            <Role logo="/logos/hollard.png" company="Hollard" role="Data and Systems Analyst" dates="Jan – May 2026"
              lead="Inside one of South Africa's largest insurers, finding out why reports didn't add up."
            >
              <ul>
                <li>Used SQL to pull, clean and check data across several of Hollard's systems</li>
                <li>Tracked down data problems that were affecting the accuracy of reports, and found where they came from</li>
                <li>Spotted gaps and inconsistencies in the data and helped get them fixed</li>
                <li>Drew ERDs so the team could see how data moved between connected systems</li>
                <li>Worked with business and technical teams, including the Head of Data</li>
              </ul>
            </Role>
          </div>
        </section>

        {/* ─── Chapter 3 ──────────────────────────────────── */}
        <section className="chapter wrap" id="ch-3" data-chapter="Chapter 3  Business engineering">
          <ChapterHead n="3" title="Business engineering" from="2026" />

          <Role logo="/logos/wesbank.png" company="WesBank" role="Business Engineer" dates="Jul – Nov 2026"
            lead="Helping a bank's leadership decide what to build, and what to build first."
          >
            <p className="teams-intro">I interviewed executives and ran workshops with</p>
            <ul className="teams" aria-label="Teams">
              <li>Operations</li>
              <li>Finance</li>
              <li>Risk</li>
              <li>Technology</li>
            </ul>
            <ul>
              <li>Mapped how key processes work today and how they should work in future. The team used those maps to design the solution</li>
              <li>Helped plan a step-by-step rollout and decide what to deliver first</li>
              <li>Built cost models showing what the solution would cost to build and run, including staffing</li>
              <li>Prepared and presented the findings and options to senior leadership</li>
            </ul>
          </Role>
        </section>

        {/* ─── Chapter 4 ──────────────────────────────────── */}
        <section className="chapter theme-stone" id="ch-4" data-chapter="Chapter 4  Now">
          <div className="wrap">
            <ChapterHead n="4" title="Now" from="2026" to="now" />

            <Role
              logo="/logos/convergenc3.png"
              company="Netherlands start-up"
              role="Agentic AI Engineer, through Convergenc3"
              dates="Nov 2026 – now"
              where="Client name is confidential"
            
              lead="I work with the client's team to understand how their product is used, then keep the engineering honest."
            >
              <ul>
                <li>Run workshops with the client's team to map how users move through their product</li>
                <li>Set up the Hermes agent harness, so coding agents work on the client's code in a controlled way</li>
                <li>Write clear instructions that point the agents at the right parts of the code and its tests</li>
                <li>Check that what's built matches what was asked, and flag where test coverage or time estimates fall short</li>
              </ul>
            </Role>

            <div className="creds rise">
              <div className="cred">
                <Logo src="/logos/anthropic.png" alt="" size="md" />
                <div>
                  <h3>Claude Certified Architect, Professional</h3>
                  <p>Anthropic, 2026</p>
                </div>
              </div>
              <div className="cred">
                <Logo src="/logos/belgiumcampus.png" alt="" size="md" />
                <div>
                  <h3>Bachelor of Computing, 2022 – 2026</h3>
                  <p>Belgium Campus iTversity. Final-year research on Random Forest, SVM and XGBoost for spotting anomalies in IoT networks.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Skills ─────────────────────────────────────── */}
        <section className="skills wrap" id="skills" data-chapter="Skills">
          <div className="section-head">
            <h2 className="h2">Skills</h2>
          </div>
          <dl className="skill-list">
            <div><dt>Business</dt><dd>Stakeholder workshops, process mapping, user journey mapping, cost modelling, presenting to executives</dd></div>
            <div><dt>Data</dt><dd>SQL, Python, SQL Server, MongoDB, data validation, data quality, ERDs</dd></div>
            <div><dt>Development</dt><dd>Java, C#, JavaScript, React, Power Automate, Git, Agile</dd></div>
            <div><dt>AI</dt><dd>Agents, RAG, vector databases, prompt engineering, LLMs</dd></div>
            <div><dt>IT</dt><dd>End-user support, networking, infrastructure troubleshooting</dd></div>
          </dl>
        </section>

        {/* ─── Contact ────────────────────────────────────── */}
        <section className="contact theme-stone" id="contact" data-chapter="Contact">
          <div className="wrap contact-inner">
            <p className="ch-label">Chapter 5<span>Your team?</span></p>
            <h2 className="contact-title"><L>Let's write the</L><L>next chapter.</L></h2>
            <p className="contact-copy">I'm looking for a full-time role in software, data or AI engineering, in Johannesburg or remote.</p>
            <a className="contact-email" href={`mailto:${EMAIL}`} onClick={copyEmail}>
              {copied ? 'Copied to clipboard' : (
                <>
                  {EMAIL.split('@')[0]}
                  <wbr />@{EMAIL.split('@')[1]}
                </>
              )}
            </a>
            <nav className="contact-links" aria-label="Elsewhere">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
              <a href={CV} download>Download CV</a>
            </nav>
            <footer className="foot">
              <span>© 2026 Dylan Cheballah</span>
              <a href="#top">Back to top</a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
