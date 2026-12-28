import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Brain, Code2, Compass, FlaskConical, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PROFILE_LEDGER = [
  { label: 'Primary Identity', value: 'Software Developer' },
  { label: 'Dual Focus', value: 'Software Automation QA' },
  { label: 'Degree', value: 'B.Tech CSIT (2023–2027)' },
  { label: 'Institution', value: 'Chameli Devi Group of Institutions' },
  { label: 'CGPA', value: '7.07 / 10' },
  { label: 'Location', value: 'Indore, Madhya Pradesh, India' },
];

const INTERESTS = [
  {
    icon: Code2,
    title: 'Software Development',
    text: 'Turning requirements into clear, maintainable software grounded in logical design and structured implementation.',
    tint: 'bg-powderBlue border-electric-dark/15',
  },
  {
    icon: Compass,
    title: 'Problem Solving & Concepts',
    text: 'Enjoying algorithmic thinking, object-oriented design, system architecture, and understanding how software works internally.',
    tint: 'bg-softLavender border-violetSoft-dark/15',
  },
  {
    icon: FlaskConical,
    title: 'Software Testing & Automation',
    text: 'Designing thoughtful test cases, checking edge cases, validating APIs, and exploring Python-based test automation.',
    tint: 'bg-softLavender-lilac/65 border-violetSoft-dark/15',
  },
  {
    icon: ShieldCheck,
    title: 'Software Quality & Reliability',
    text: 'Caring about dependable outcomes through SDLC/STLC discipline, clear defect tracking, and continuous improvement.',
    tint: 'bg-powderBlue-deep/75 border-electric-dark/15',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    text: 'Exploring AI-powered applications, Large Language Models, Retrieval-Augmented Generation (RAG), intelligent automation, and practical AI integrations to build useful real-world solutions.',
    tint: 'bg-softLavender border-electric-dark/15',
  },
];

const MARQUEE_ITEMS = [
  'Software Engineering',
  'Software Development',
  'Software Automation QA',
  'Problem Solving',
  'Software Quality',
  'Engineering Concepts',
  'Reliable Applications',
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-cream text-navy">
      <div className="arch-grid-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      {/* Subtle coloured editorial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[320px] w-[320px] rounded-full bg-softLavender-lilac/70 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-24 h-[280px] w-[280px] rounded-full bg-powderBlue-deep/75 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        {/* Section Index */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center justify-between border-b border-navy/12 pb-5"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-offwhite-muted">
            <span className="font-semibold text-electric-dark">01</span>
            <span>About Me</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-offwhite-muted sm:inline">
            Software Engineering · Quality Engineering
          </span>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl lg:text-[3.4rem]">
              Curious mind.{' '}
              <span className="font-serif font-normal italic text-violetSoft-dark">
                Quality-driven engineer.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-[1.78] text-offwhite-muted sm:text-[1.0625rem]">
              <p>
                I’m Pranali Songirkar, a{' '}
                <strong className="font-semibold text-navy">
                  Computer Science &amp; Information Technology undergraduate
                </strong>{' '}
                at Chameli Devi Group of Institutions, Indore, graduating in 2027.
              </p>
              <p>
                My work and curiosity sit at the intersection of{' '}
                <strong className="font-semibold text-navy">
                  software development and software quality engineering
                </strong>
                . I enjoy dissecting complex problems, thinking through engineering concepts and architecture,
                and building reliable applications that solve practical needs.
              </p>
              <p>
                Equally important to me is how software holds up under real usage—exploring manual and automated
                testing, designing structured test cases, validating APIs, and improving reliability through
                disciplined SDLC and STLC habits.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-charcoal"
              >
                Explore Skills &amp; Focus
                <ArrowUpRight className="h-4 w-4 text-electric-light" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-navy/30 pb-1 font-mono text-xs uppercase tracking-[0.14em] text-navy transition-colors hover:border-violetSoft-dark hover:text-violetSoft-dark"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Editorial Fact Card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-navy/12 bg-softLavender p-7 shadow-soft sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-navy/70">
                  Engineering Snapshot
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-violetSoft-dark" />
              </div>

              <dl className="divide-y divide-navy/10">
                {PROFILE_LEDGER.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-navy/60">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-navy sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>

        {/* 5 Subtle Tinted Focus Cards — balanced 3 + 2 layout on desktop */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6">
          {INTERESTS.map((item, idx) => {
            const Icon = item.icon;
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${item.tint} ${spanClass}`}
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-periwinkle transition-colors group-hover:bg-electric-dark group-hover:text-cream">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Subtle Domain Marquee */}
      <div className="overflow-hidden border-y border-navy/10 bg-softLavender/60 py-4" aria-hidden="true">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-sm font-medium uppercase tracking-[0.18em] text-navy/75">
                {text}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-violetSoft-dark/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
