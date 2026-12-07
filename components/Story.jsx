'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Odometer from './Odometer';

const EMAIL = 'cheballahdylan02@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/dylan-cheballah-0b8051249/';
const GITHUB = 'https://github.com/DylanCheballah';
const CV = '/DylanCheballahCv.pdf';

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
      <p className="ch-label">
        <span>{n}.</span> {title}
      </p>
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

/* A role: the left side (logo + company) stays pinned while the details scroll past. */
function Role({ logo, flag, company, role, dates, where, children }) {
  return (
    <article className="role">
      <div className="role-aside">
        <Logo src={logo} size="lg" flag={flag} />
        <h3 className="role-company">
          <L>{company}</L>
        </h3>
        <p className="role-meta">
          <strong>{role}</strong>
          <br />
          {dates}
          {where && <><br />{where}</>}
        </p>
      </div>
      <div className="role-body">{children}</div>
    </article>
  );
}

export default function Story() {
  const root = useRef(null);
  const [chapter, setChapter] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Chapter name in the top bar follows the reader.
      gsap.utils.toArray('[data-chapter]').forEach((sec) => {
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => self.isActive && setChapter(sec.dataset.chapter),
        });
      });
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom 50%',
        onToggle: (self) => self.isActive && setChapter(''),
      });

      if (reduce) return;

      // Page-load moment: the name rises, the portrait unmasks.
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      intro
        .from('.hero .m > span', { yPercent: 110, duration: 1.4, stagger: 0.12 })
        .from('.hero-portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.4 }, '-=1.1')
        .from('.hero-foot > *', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, '-=0.9');

      // Every other masked line rises as it enters.
      gsap.utils.toArray('.m').forEach((m) => {
        if (m.closest('.hero')) return;
        gsap.from(m.firstElementChild, {
          yPercent: 110,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: m, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray('.rise').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      // Photos drift inside their frames.
      gsap.utils.toArray('.par img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      // Giant stacked words slide apart sideways as you scroll through them.
      gsap.utils.toArray('.slide-l').forEach((el) => {
        gsap.fromTo(el, { xPercent: 6 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } });
      });
      gsap.utils.toArray('.slide-r').forEach((el) => {
        gsap.fromTo(el, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } });
      });

      // The four teams at WesBank light up one by one.
      gsap.utils.toArray('.teams span').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.12 },
          { opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 45%', scrub: true } }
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
      /* fall through to the mailto link */
      return;
    }
    e.preventDefault();
  };

  return (
    <div ref={root}>
      <header className="bar">
        <a href="#top" className="bar-name">Dylan Cheballah</a>
        <span className="bar-chapter" aria-live="polite">{chapter}</span>
        <nav className="bar-nav" aria-label="Main">
          <a href="#story">Experience</a>
          <a href="#contact">Contact</a>
          <a href={CV} className="bar-cv" download>Download CV</a>
        </nav>
      </header>

      <main id="top">
        {/* ─── Hero ─────────────────────────────────────────── */}
        <section className="hero theme-bone">
          <div className="hero-top">
            <p>Technology consultant, Johannesburg</p>
            <p className="hero-now"><span className="dot" />Now: Agentic AI Engineer for a start-up client</p>
          </div>
          <h1 className="hero-name">
            <span className="hero-row">
              <L>Dylan</L>
              <img className="hero-portrait" src="/photos/portrait.png" alt="Portrait of Dylan Cheballah" />
            </span>
            <L>Cheballah</L>
          </h1>
          <div className="hero-foot">
            <p className="hero-intro">
              I sit with the people who run the business, find out what their data is really saying, and build what
              they need. Final year of a Bachelor of Computing.
            </p>
            <ul className="hero-logos" aria-label="Where I've worked">
              <li><Logo src="/logos/convergenc3.png" alt="" size="sm" />Convergenc3</li>
              <li><Logo src="/logos/hollard.png" alt="" size="sm" />Hollard</li>
              <li><Logo src="/logos/wesbank.png" alt="" size="sm" />WesBank</li>
              <li><Logo src="/logos/algeria.svg" alt="" size="sm" flag />Embassy of Algeria</li>
            </ul>
          </div>
        </section>

        {/* ─── Statement ────────────────────────────────────── */}
        <section className="statement theme-red">
          <p className="giant">
            <L className="slide-l">Business.</L>
            <L className="slide-r indent">Data.</L>
            <L className="slide-l">Code.</L>
          </p>
          <p className="statement-copy rise">
            Three things I work across every day. Here's how I got here, chapter by chapter.
          </p>
        </section>

        <div id="story">
          {/* ─── Chapter 1 ──────────────────────────────────── */}
          <section className="chapter theme-bone" data-chapter="1. Foundations">
            <ChapterHead n="1" title="Foundations" from="2022" to="2025" />

            <div className="lede rise">
              <p className="lede-date">2022</p>
              <p>
                I started a Bachelor of Computing at Belgium Campus iTversity: data structures, statistics, databases,
                software engineering and machine learning. I wanted to build things people actually use.
              </p>
            </div>

            <div className="split rise">
              <p className="lede-date">2024</p>
              <div>
                <h3 className="split-title">Smart Energy Management System</h3>
                <p>
                  A team project. We collected energy data from Arduino sensors and a solar panel, predicted usage with
                  Python models, and built a Flutter app to monitor it live.
                </p>
              </div>
            </div>

            <p className="giant giant-ink">
              <L>Hands-</L>
              <L className="indent">free.</L>
            </p>
            <div className="split rise">
              <p className="lede-date">2025</p>
              <div>
                <h3 className="split-title">Bedside Communication System</h3>
                <p>
                  Some hospital patients can't speak or use a mouse. I built an offline app that lets them point a hand
                  at a webcam to choose large options like "pain", "water" or "call a nurse", and it reads the choice out
                  loud.
                </p>
                <h3 className="split-title">InterruptAI</h3>
                <p>
                  A browser tool that learns how someone normally looks and behaves on camera, and suggests a break when
                  that changes, explaining why. Everything runs on the device, so no video leaves it.
                </p>
              </div>
            </div>

            <Role
              logo="/logos/algeria.svg"
              flag
              company="Embassy of Algeria"
              role="IT and Infrastructure Support"
              dates="Aug – Sep 2025, Pretoria"
            >
              <p className="role-lead">My first full-time job: keeping an embassy's people and network running.</p>
              <ul>
                <li>Day-to-day IT support for embassy staff: hardware, software and user issues</li>
                <li>Looked after the network and IT infrastructure, from setup to troubleshooting</li>
                <li>I still help on weekends whenever they need IT, infrastructure or networking support</li>
              </ul>
            </Role>
          </section>

          {/* ─── Moment: reception ──────────────────────────── */}
          <figure className="moment theme-bone">
            <div className="moment-img par">
              <img src="/photos/reception-dlamini-zuma.webp" alt="Dylan with Nkosazana Dlamini-Zuma at a diplomatic reception" />
            </div>
            <figcaption className="moment-cap">
              <p className="lede-date">1 November 2025</p>
              <p>
                The Algerian ambassador invited me to a reception for Algeria's Independence and Revolution Day.
                Ambassadors and officials from Africa, Europe and Latin America were in the room. Hearing how differently
                data shapes each country's priorities stayed with me. I also met Nkosazana Dlamini-Zuma.
              </p>
            </figcaption>
          </figure>

          {/* ─── Chapter 2 ──────────────────────────────────── */}
          <section className="chapter theme-ink" data-chapter="2. Into industry">
            <ChapterHead n="2" title="Into industry" from="2025" to="2026" />

            <Role
              logo="/logos/convergenc3.png"
              company="Convergenc3"
              role="Junior Technology Consultant"
              dates="Oct 2025 – now, Johannesburg"
            >
              <p className="role-lead">
                Convergenc3 places me with clients, and I build the company's own tools in between.
              </p>
              <h4>Software Engineer, internal products</h4>
              <p className="role-dates">Oct 2025 – Jan 2026</p>
              <ul>
                <li>Built the onboarding platform the company uses for new graduates and experienced hires, so each person gets the tasks and content for their role</li>
                <li>React, Python and MongoDB, with Power Automate handling reminders, notifications and task tracking</li>
                <li>Created an internal search tool that answers staff questions from company documents and runs locally, so no data leaves the company</li>
              </ul>
            </Role>

            <p className="giant giant-bone">
              <L className="slide-r">Hollard.</L>
            </p>

            <Role
              logo="/logos/hollard.png"
              company="Hollard"
              role="Data and Systems Analyst"
              dates="Jan – May 2026"
            >
              <p className="role-lead">
                Inside one of South Africa's largest insurers, finding out why reports didn't add up.
              </p>
              <ul>
                <li>Used SQL to pull, clean and check data across several of Hollard's systems</li>
                <li>Tracked down data problems that were affecting the accuracy of reports, and found where they came from</li>
                <li>Spotted gaps and inconsistencies in the data and helped get them fixed</li>
                <li>Drew ERDs so the team could see how data moved between connected systems</li>
              </ul>
              <p className="callout">
                <span>Worked with the</span> Head of Data
              </p>
            </Role>

            <Role
              logo="/logos/convergenc3.png"
              company="Convergenc3"
              role="Research and Development"
              dates="Jun 2026"
            >
              <ul>
                <li>Built and tested agents with open-source tools like Hermes, to see how well they plan and finish multi-step tasks</li>
                <li>Turned internal company documents into an organised knowledge base that staff and agents can both search</li>
              </ul>
            </Role>
          </section>

          {/* ─── Chapter 3 ──────────────────────────────────── */}
          <section className="chapter theme-bone" data-chapter="3. Business engineering">
            <ChapterHead n="3" title="Business engineering" from="2026" />

            <Role
              logo="/logos/wesbank.png"
              company="WesBank"
              role="Business Engineer"
              dates="Jul – Nov 2026"
            >
              <p className="role-lead">
                Helping a bank's leadership decide what to build, and what to build first.
              </p>
              <p>I interviewed executives and ran workshops with four teams:</p>
              <p className="teams">
                <span>Operations</span>
                <span>Finance</span>
                <span>Risk</span>
                <span>Technology</span>
              </p>
              <ul>
                <li>Mapped how key processes work today and how they should work in future. The team used those maps to design the solution</li>
                <li>Helped plan a step-by-step rollout and decide what to deliver first</li>
                <li>Built cost models showing what the solution would cost to build and run, including staffing</li>
              </ul>
              <p className="callout">
                <span>Presented the options to</span> Senior leadership
              </p>
            </Role>

            <figure className="inline-photo rise">
              <div className="par">
                <img src="/photos/first-workshop.jpg" alt="Dylan on a video call just before his first workshop as facilitator" />
              </div>
              <figcaption>The first workshop I facilitated. I took this just before it started.</figcaption>
            </figure>
          </section>

          {/* ─── Chapter 4 ──────────────────────────────────── */}
          <section className="chapter theme-red" data-chapter="4. Now">
            <ChapterHead n="4" title="Now" from="2026" to="now" />

            <Role
              logo="/logos/convergenc3.png"
              company="Start-up client"
              role="Agentic AI Engineer, through Convergenc3"
              dates="Nov 2026 – now"
              where="Client is confidential"
            >
              <p className="role-lead">
                Same approach, newest tools: understand the people first, then make the engineering accountable.
              </p>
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
                  <p>Belgium Campus iTversity. Final-year research: Random Forest, SVM and XGBoost for spotting anomalies in IoT networks.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ─── Skills ─────────────────────────────────────── */}
        <section className="skills theme-bone" data-chapter="Skills">
          <h2 className="giant giant-ink"><L>Toolkit</L></h2>
          <dl className="skill-list">
            <div className="rise"><dt>Business</dt><dd>Stakeholder workshops, process mapping, user journey mapping, cost modelling, presenting to executives</dd></div>
            <div className="rise"><dt>Data</dt><dd>SQL, Python, SQL Server, MongoDB, data validation, data quality, ERDs</dd></div>
            <div className="rise"><dt>Development</dt><dd>Java, C#, JavaScript, React, Power Automate, Git, Agile</dd></div>
            <div className="rise"><dt>AI</dt><dd>Agents, RAG, vector databases, prompt engineering, LLMs</dd></div>
            <div className="rise"><dt>IT</dt><dd>End-user support, networking, infrastructure troubleshooting</dd></div>
          </dl>
        </section>

        {/* ─── Contact ────────────────────────────────────── */}
        <section className="contact theme-ink" id="contact" data-chapter="5. Your team?">
          <p className="ch-label"><span>5.</span> Your team?</p>
          <p className="giant giant-red">
            <L>Next</L>
            <L className="indent">chapter.</L>
          </p>
          <p className="contact-copy rise">
            I'm looking for a full-time role in software, data or AI engineering, in Johannesburg or remote.
          </p>
          <a className="contact-email rise" href={`mailto:${EMAIL}`} onClick={copyEmail}>
            {copied ? 'Copied to clipboard' : (
              <>
                {EMAIL.split('@')[0]}
                <wbr />@{EMAIL.split('@')[1]}
              </>
            )}
          </a>
          <nav className="contact-links rise" aria-label="Elsewhere">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            <a href={CV} download>Download CV</a>
          </nav>
          <footer className="foot">
            <span>© 2026 Dylan Cheballah</span>
            <a href="#top">Back to top</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
