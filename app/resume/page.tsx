"use client";
import "./MoinResume.css";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { CinematicAudioControl } from "@/components/audio/CinematicAudio";
import { CommandPalette } from "@/components/reimagine/CommandPalette";
import { Terminal } from "@/components/reimagine/Terminal";
import { CustomCursor } from "@/components/reimagine/CustomCursor";

/* Single point of contact — the same address the footer, palette and console
   use, so the page ships no placeholder channels. */
const EMAIL = "mohammadmoin.tech@gmail.com";

const CONTACT = {
  email: EMAIL,
  linkedin: "https://www.linkedin.com/in/mohammadmoin/",
  github: "https://github.com/mdmoin7",
  cvPdf: "/assets/resume.pdf",
};

/* -------------------------------------------------------------------------- */
/* Content. Edit freely — nothing here is derived from anything but what's     */
/* already true of the work; dates left as ranges where exact start dates      */
/* weren't on hand.                                                            */
/* -------------------------------------------------------------------------- */
const record = [
  {
    year: "2012 — Present",
    span: "2012",
    role: "Full Stack Engineer",
    org: "Independent / Freelance",
    body: "Fourteen-plus years across the JavaScript ecosystem — Angular, React, Vue, Node.js, React Native, TypeScript, NestJS. Recent builds include a water consumption and billing platform for apartment societies, and an internal email-automation API pairing templated content with AI-generated sections.",
    tags: ["React", "Angular", "Vue", "Node.js", "TypeScript", "NestJS"],
  },
  {
    year: "Ongoing · alongside the above",
    span: "15K+",
    role: "Corporate Trainer",
    org: "Freelance — enterprise clients",
    body: "Design and deliver engineering curricula for enterprise teams: frontend frameworks, backend architecture, DevOps tooling, and cross-stack bridge courses. 15K+ engineers trained across 350+ sessions.",
    tags: ["IBM", "Amazon", "Walmart", "SAP", "Dell"],
  },
] as const;

const curriculum = [
  {
    group: "Frontend",
    items: [
      "Angular (standalone + signals)",
      "React",
      "Vue → Angular migration",
      "Next.js",
      "TypeScript",
    ],
  },
  {
    group: "Backend & platform",
    items: ["Node.js", "NestJS", "Azure & .NET", "GenAI-powered .NET apps"],
  },
  {
    group: "DevOps & tooling",
    items: [
      "GitHub Actions",
      "Ansible",
      "Nx monorepos",
      "Code quality & standards",
    ],
  },
  {
    group: "Bridge courses",
    items: ["JS/TS → Python", "Java → Frontend engineering"],
  },
] as const;

const projects = [
  {
    id: "aquatrack",
    no: "01",
    name: "AquaTrack",
    tag: "Product & engineering",
    problem:
      "Apartment societies tracked tanker deliveries, resident billing, and exceptions in separate tools.",
    system: "Readings → billing → analytics",
    outcome:
      "A water consumption and cost-recovery platform the society can operate day to day.",
    stack: "React · TypeScript · Vite · Tailwind · Firebase",
  },
  {
    id: "email",
    no: "02",
    name: "Email Automation API",
    tag: "Backend build",
    problem:
      "Routine proposals and tables of contents were assembled by hand for every send.",
    system: "Templates → AI sections → SMTP",
    outcome:
      "An API that sends routine business email from fixed templates plus generated sections.",
    stack: "Node.js · Supabase · Nodemailer",
  },
  {
    id: "portfolio",
    no: "03",
    name: "Portfolio",
    tag: "Design & build",
    problem:
      "Consulting and training were presented as one undifferentiated page.",
    system: "Engineering work → training work → proof",
    outcome:
      "A personal site that separates the two practices, with performance and SEO passes.",
    stack: "React · Next.js",
  },
] as const;

const skills = [
  {
    group: "Frontend",
    items:
      "React · Angular (standalone, signals, NgRx) · AngularJS · Vue · Next.js · React Native · TypeScript · JavaScript · HTML5 · CSS3 · Tailwind · Recharts",
  },
  {
    group: "Backend",
    items:
      "Node.js · NestJS · Supabase · Firebase and Firestore · JWT authentication · REST APIs · .NET · PHP · Nodemailer · Python · FastAPI",
  },
  {
    group: "Identity and enterprise",
    items: "Microsoft Entra ID · MSAL · Dataverse · role-based access control",
  },
  {
    group: "Cloud and DevOps",
    items: "Azure · Terraform · GitHub Actions · Ansible · Nx monorepos · CI/CD · Vercel",
  },
  {
    group: "AI",
    items:
      "LLM applications · RAG · embeddings · vector search · prompt engineering · multi-provider LLM routing",
  },
  {
    group: "Quality",
    items: "ESLint · Prettier · Git hooks · Jest · React Testing Library",
  },
  {
    group: "Platforms and CMS",
    items: "WordPress · WooCommerce · AEM (client delivery) · Android · Windows (UWP, .NET)",
  },
] as const;

/* Section spy drives the rail dots, the status-bar act crumb, and the toon's
   per-act walkthrough narration. */
const ACTS = [
  {
    id: "title",
    no: "01",
    label: "TITLE",
    tour: "Hi — I'm Moin's guide. Scroll on, I'll fly you through the record.",
  },
  {
    id: "record",
    no: "02",
    label: "RECORD",
    tour: "Fourteen-plus years in production: full stack engineering, end to end.",
  },
  {
    id: "stack",
    no: "03",
    label: "STACK",
    tour: "The tools he ships with, from the frontend through AI and delivery.",
  },
  {
    id: "academy",
    no: "04",
    label: "ACADEMY",
    tour: "He trains too — 15K+ engineers across 350+ enterprise sessions.",
  },
  {
    id: "work",
    no: "05",
    label: "CASE FILES",
    tour: "Selected builds. AquaTrack, the email API, this site — shipped.",
  },
  {
    id: "file",
    no: "06",
    label: "FILE",
    tour: "The formal record, plus every direct way to reach him.",
  },
  {
    id: "contact",
    no: "07",
    label: "CHANNEL",
    tour: "That's the walkthrough. Open a channel whenever you're ready.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Motion helpers — same choreography as the home page title sequence.         */
/* -------------------------------------------------------------------------- */
function enter(reduce: boolean | null, delay: number) {
  return {
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: {
      duration: 0.9,
      delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  };
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

/* -------------------------------------------------------------------------- */
/* Page — MOIN.OS frame (status bar + left rail) with the CV acts behind it.   */
/* -------------------------------------------------------------------------- */
export default function MoinResume() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroRef = useRef<HTMLElement | null>(null);

  const [active, setActive] = useState<string>("title");
  const [pct, setPct] = useState(0);
  const [clock, setClock] = useState("--:--:--");

  /* Live clock in the status bar. */
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(d.toLocaleTimeString("en-GB", { hour12: false }));
    };
    tick();
    const id = globalThis.setInterval(tick, 1000);
    return () => globalThis.clearInterval(id);
  }, []);

  /* Section spy drives the rail dots and the status-bar act crumb. */
  useEffect(() => {
    const els = ACTS.map((a) => document.getElementById(a.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setPct(Math.round(v * 100));
  });

  const [caseId, setCaseId] = useState<(typeof projects)[number]["id"]>(
    projects[0].id,
  );

  /* Live clock in the status bar. */
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reduce) return;
    let raf = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--mo-mx", `${px}px`);
      el.style.setProperty("--mo-my", `${py}px`);
    };
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      if (!raf) raf = globalThis.requestAnimationFrame(apply);
    };
    el.addEventListener("mousemove", onMove);
    return () => {
      el.removeEventListener("mousemove", onMove);
      if (raf) globalThis.cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const activeMeta =
    ACTS.find((a) => a.id === active) ?? (ACTS[0] as (typeof ACTS)[number]);

  /* Jump helper shared by the launcher, terminal and rail. */
  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  /* Hero role line cycles through the three practices. */
  const activeCase = projects.find((item) => item.id === caseId) ?? projects[0];
  const heroBase = 0.05;

  return (
    <div className="reimagine mo resume-page">
      {/* ---------------------------------------------------------------- */}
      {/* Status bar                                                        */}
      {/* ---------------------------------------------------------------- */}
      <header className="mo-status">
        <Link className="mo-status-brand" href="/">
          MOIN<i>.OS</i>
          <small>v3.0</small>
        </Link>
        <p className="mo-crumb">
          ACT {activeMeta.no} / {activeMeta.label}
        </p>
        <div className="mo-status-right">
          <button
            type="button"
            className="mo-launcher"
            data-cursor="⌘K"
            onClick={() =>
              globalThis.dispatchEvent(
                new KeyboardEvent("keydown", { key: "k", metaKey: true }),
              )
            }
            aria-label="Open command launcher"
          >
            <span aria-hidden="true">⌘</span>
            <span className="mo-launcher-kbd">K</span>
            <span className="mo-launcher-text">LAUNCHER</span>
          </button>
          <button
            type="button"
            className="mo-console-btn"
            data-cursor=">_"
            onClick={() =>
              globalThis.dispatchEvent(new KeyboardEvent("keydown", { key: "`" }))
            }
            aria-label="Open console"
          >
            &gt;_
          </button>
          <span className="mo-led">ALL SYSTEMS NOMINAL</span>
          <time className="mo-clock">{clock}</time>
          <a className="mo-cta" href={`mailto:${EMAIL}`}>
            <span className="mo-cta-long">START A TRANSMISSION</span>
            <span className="mo-cta-short">TRANSMIT</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>
      <motion.div
        className="mo-progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* ---------------------------------------------------------------- */}
      {/* Left rail — section spy                                           */}
      {/* ---------------------------------------------------------------- */}
      <aside className="mo-rail" aria-label="Section navigator">
        <span className="mo-rail-brand">
          MOIN<i>.OS</i> — RESUME
        </span>
        <span className="mo-rail-line" aria-hidden="true" />
        <nav className="mo-rail-dots">
          {ACTS.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className={`mo-dot ${active === a.id ? "is-active" : ""}`}
              aria-label={`${a.no} ${a.label}`}
            >
              <span className="mo-dot-label">
                {a.no} · {a.label}
              </span>
            </a>
          ))}
        </nav>
        <span className="mo-rail-pct">{pct}%</span>
      </aside>

      <main>
        {/* ================================================================ */}
        {/* ACT 01 — title card                                              */}
        {/* ================================================================ */}
        <section className="mo-hero" id="title" ref={heroRef}>
          <div className="mo-hero-inner">
            <div>
              <motion.p className="mo-slug" {...enter(reduce, heroBase)}>
                Opening statement · Act 01
              </motion.p>
              <motion.h1 className="mo-h1" {...enter(reduce, heroBase + 0.08)}>
                Mohammad Moin.
              </motion.h1>
              <motion.p className="cv-brief" {...enter(reduce, heroBase + 0.16)}>
                I build
                <br />
                the system.
                <em>
                  Then I leave a team
                  <br />
                  that can run it.
                </em>
              </motion.p>
              <motion.ol className="cv-brief-index" {...enter(reduce, heroBase + 0.24)}>
                <li>
                  <span>01</span>
                  <p>
                    <b>The build.</b> Fourteen years shipping Angular, React, and Node in production.
                  </p>
                </li>
                <li>
                  <span>02</span>
                  <p>
                    <b>The room after.</b> 15k engineers trained across IBM, Amazon, Walmart, SAP, and Dell.
                  </p>
                </li>
                <li>
                  <span>03</span>
                  <p>
                    <b>The point.</b> Capability that stays when the engagement ends.
                  </p>
                </li>
              </motion.ol>
              <motion.div className="mo-actions" {...enter(reduce, heroBase + 0.32)}>
                <a className="mo-btn mo-btn--solid" href={CONTACT.cvPdf}>
                  Download the CV <Arrow />
                </a>
                <Link className="mo-btn mo-btn--ghost" href="/#work">
                  See the work <Arrow />
                </Link>
              </motion.div>
            </div>
            <motion.aside
              className="mo-portrait cv-intro"
              aria-label="Introduction"
              {...enter(reduce, heroBase + 0.2)}
            >
              <figure className="mo-frame">
                <Image
                  src="/assets/profile.webp"
                  alt="Mohammad Moin, software engineering consultant and corporate trainer"
                  width={680}
                  height={680}
                  preload
                  sizes="(max-width: 860px) 90vw, 350px"
                />
                <figcaption>
                  <span>Subject · Bengaluru</span>
                  <i>File open</i>
                </figcaption>
              </figure>
              <p className="cv-intro-line">
                Two practices. <em>One standard:</em> what ships, and who can keep shipping it.
              </p>
            </motion.aside>
          </div>
        </section>

        <div className="mo-band">
          <p className="mo-clients">
            <span>Engineers trained at</span>
            {["IBM", "Amazon", "Walmart", "SAP", "Dell"].map((name) => (
              <b key={name}>{name}</b>
            ))}
          </p>
        </div>

        {/* ================================================================ */}
        {/* ACT 02 — the record                                              */}
        {/* ================================================================ */}
        <section className="mo-act mo-act--dark" id="record">
          <div className="mo-wrap">
            <Reveal>
              <p className="mo-kicker">
                The Record <span className="mo-act-no">ACT 02</span>
              </p>
              <div className="mo-head-row">
                <h2 className="mo-h2">
                  The record,
                  <br />
                  <em>end to end.</em>
                </h2>
                <p className="mo-lede">
                  Engineering work runs the whole way through; the training
                  practice runs alongside it.
                </p>
              </div>
            </Reveal>

            <Reveal className="cv-roles" delay={0.08}>
              {record.map((r, index) => (
                <article className="cv-role" key={r.role}>
                  <span className="cv-role-no">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="cv-role-meta">
                      {r.year} · {r.org}
                    </span>
                    <strong>{r.role}</strong>
                    <p>{r.body}</p>
                    <div className="resume-tags">
                      {r.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="mo-act mo-act--paper" id="stack">
          <div className="mo-wrap">
            <Reveal>
              <p className="mo-kicker">
                Stack <span className="mo-act-no">ACT 03</span>
              </p>
              <div className="mo-head-row">
                <h2 className="mo-h2">
                  The tools,
                  <br />
                  <em>as practiced.</em>
                </h2>
                <p className="mo-lede">
                  What the production work and the training curricula are
                  actually built with.
                </p>
              </div>
            </Reveal>
            <Reveal className="cv-skills" delay={0.08}>
              {skills.map((group) => (
                <article key={group.group}>
                  <h3>{group.group}</h3>
                  <p>{group.items}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 04 — academy (what I teach)                                  */}
        {/* ================================================================ */}
        <section className="mo-act mo-act--gold" id="academy">
          <div className="mo-wrap">
            <Reveal>
              <p className="mo-kicker">
                Academy <span className="mo-act-no">ACT 04</span>
              </p>
              <div className="mo-head-row">
                <h2 className="mo-h2">
                  Curricula built for
                  <br />
                  <em>enterprise teams.</em>
                </h2>
                <p className="mo-lede">
                  Frontend, backend, DevOps and bridge courses — most delivered
                  as structured, formatted courseware.
                </p>
              </div>
            </Reveal>

            <Reveal className="mo-lattice mo-lattice--academy" delay={0.08}>
              <article className="mo-lattice-thesis">
                <p>The measure</p>
                <blockquote>
                  Good training is the engineer who ships confidently in the
                  new stack.
                </blockquote>
              </article>
              <article className="mo-lattice-metric mo-lattice-metric--gold">
                <strong>15k+</strong>
                <span>Engineers trained</span>
              </article>
              <article className="mo-lattice-metric mo-lattice-metric--blue">
                <strong>350+</strong>
                <span>Sessions delivered</span>
              </article>
              <article className="mo-lattice-list">
                <p>Curricula</p>
                <ul>
                  {curriculum.map((group) => (
                    <li key={group.group}>
                      <b>{group.group}.</b> {group.items.join(" · ")}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 04 — case files (what I build)                               */}
        {/* ================================================================ */}
        <section className="mo-act mo-act--paper" id="work">
          <div className="mo-wrap">
            <Reveal>
              <p className="mo-kicker">
                Case Files <span className="mo-act-no">ACT 05</span>
              </p>
              <div className="mo-head-row">
                <h2 className="mo-h2">
                  What I build,
                  <br />
                  <em>shipped end to end.</em>
                </h2>
                <p className="mo-lede">
                  Selected products — problem, system, outcome.
                </p>
              </div>
            </Reveal>

            <Reveal className="mo-switcher" delay={0.1}>
              <div className="mo-switcher-nav" role="tablist" aria-label="Case files">
                {projects.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`resume-case-${item.id}`}
                    aria-selected={item.id === activeCase.id}
                    aria-controls="resume-case-panel"
                    className={item.id === activeCase.id ? "is-active" : ""}
                    onClick={() => setCaseId(item.id)}
                  >
                    <span>{item.no}</span>
                    {item.name}
                  </button>
                ))}
              </div>
              <article
                className="mo-case mo-case--wide"
                role="tabpanel"
                id="resume-case-panel"
                aria-labelledby={`resume-case-${activeCase.id}`}
              >
                <span className="mo-case-stamp">CASE FILE {activeCase.no}</span>
                <span className="mo-case-tag">{activeCase.tag}</span>
                <h3>{activeCase.outcome}</h3>
                <p className="mo-case-problem">{activeCase.problem}</p>
                <p className="mo-case-chain">{activeCase.system}</p>
                <div className="mo-case-foot">
                  <span className="mo-case-tags">{activeCase.stack}</span>
                  <a className="mo-link" href="#contact">
                    Open a channel <Arrow />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 05 — file (education + direct channels)                      */}
        {/* ================================================================ */}
        <section className="mo-act mo-act--dark" id="file">
          <div className="mo-wrap">
            <Reveal>
              <p className="mo-kicker">
                File <span className="mo-act-no">ACT 06</span>
              </p>
              <div className="mo-head-row">
                <h2 className="mo-h2">
                  Where to
                  <br />
                  <em>reach me.</em>
                </h2>
                <p className="mo-lede">
                  Bengaluru, remote-first, with overlap into US and EU hours.
                </p>
              </div>
            </Reveal>

            <Reveal className="resume-file" delay={0.1}>
              <div>
                <span className="resume-subhead">Direct</span>
                <dl className="resume-meta">
                  <div>
                    <dt>Based</dt>
                    <dd>Bengaluru, India</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Elsewhere</dt>
                    <dd>
                      <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn
                      </a>
                      {" · "}
                      <a href={CONTACT.github} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ACT 06 — channel */}
      <section className="mo-act mo-act--dark mo-channel" id="contact">
        <div className="mo-wrap">
          <p className="mo-kicker">
            Channel <span className="mo-act-no">ACT 07</span>
          </p>
          <h2 className="mo-h2">
            Open a <em>transmission.</em>
          </h2>
          <div className="mo-actions">
            <a className="mo-btn mo-btn--solid" href={`mailto:${EMAIL}`}>
              {EMAIL} <Arrow />
            </a>
            <Link className="mo-btn mo-btn--ghost" href="/">
              Back to the site <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <CinematicAudioControl />
      <CustomCursor />
      <CommandPalette acts={ACTS} onNavigate={goTo} />
      <Terminal acts={ACTS} onNavigate={goTo} />
    </div>
  );
}
