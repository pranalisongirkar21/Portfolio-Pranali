import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FlaskConical, Wrench } from 'lucide-react';
import { QA_TESTING_FUNDAMENTALS, QA_TOOLS_TECH } from '../data/portfolioData';

export const QaSection: React.FC = () => {
  return (
    <section
      id="qa"
      className="relative overflow-hidden bg-gradient-to-br from-softLavender via-softLavender-lilac/60 to-powderBlue py-24 text-navy lg:py-28"
    >
      <div className="arch-grid-light pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-[340px] w-[340px] rounded-full bg-periwinkle/30 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Index */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center justify-between border-b border-navy/15 pb-5"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-navy/70">
            <span className="font-semibold text-violetSoft-dark">04</span>
            <span>QA &amp; Automation</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-navy/60 sm:inline">
            Testing fundamentals &amp; tooling focus
          </span>
        </motion.div>

        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl">
            Software testing &amp;{' '}
            <span className="font-serif font-normal italic text-violetSoft-dark">
              automation QA.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/75">
            Technical skills and areas of focus supporting reliable software delivery—combining structured
            testing fundamentals, API validation using <strong className="font-semibold text-navy">Postman</strong>,
            and Python-based test automation.
          </p>
        </div>

        {/* Two Contrasting Editorial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Testing Fundamentals */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-navy/12 bg-cream/90 p-7 shadow-soft lg:col-span-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-electric-light">
                <FlaskConical className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-navy/60">
                  Focus Area A
                </span>
                <h3 className="font-display text-xl font-semibold text-navy">
                  Testing Fundamentals
                </h3>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {QA_TESTING_FUNDAMENTALS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-navy/10 bg-white/80 px-3.5 py-2.5 text-sm font-medium text-navy"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>

          {/* QA Tools & Technologies */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl border border-navy/12 bg-navy p-7 text-cream shadow-[0_24px_60px_-24px_rgba(16,24,39,0.45)] lg:col-span-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal text-violetSoft-light">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver-subtle">
                  Focus Area B
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  QA Tools &amp; Technologies
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {QA_TOOLS_TECH.map((tool) => (
                <div
                  key={tool.name}
                  className={`flex flex-col gap-1 rounded-2xl border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                    tool.featured
                      ? 'border-electric/50 bg-electric/15'
                      : 'border-silver/12 bg-charcoal/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-base font-semibold text-cream">
                      {tool.name}
                    </span>
                    {tool.featured && (
                      <span className="rounded-full bg-electric px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-navy">
                        API QA Tool
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-silver-muted sm:text-right">{tool.note}</span>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
