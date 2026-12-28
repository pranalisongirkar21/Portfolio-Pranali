import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData';

const LIGHT_CARD_TINTS = [
  'bg-softLavender border-violetSoft-dark/15',
  'bg-powderBlue border-electric-dark/15',
  'bg-softLavender-lilac/70 border-violetSoft-dark/15',
  'bg-powderBlue-deep/80 border-electric-dark/15',
];

export const AchievementsSection: React.FC = () => {
  let lightCounter = 0;

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-cream py-24 text-navy lg:py-32"
    >
      <div className="arch-grid-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-[320px] w-[320px] rounded-full bg-powderBlue-deep/80 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-[320px] w-[320px] rounded-full bg-softLavender-lilac/75 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Index */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center justify-between border-b border-navy/12 pb-5"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-navy/65">
            <span className="font-semibold text-electric-dark">06</span>
            <span>Achievements, Hackathons &amp; Education</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-navy/60 sm:inline">
            Verified competitions &amp; academic record
          </span>
        </motion.div>

        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl">
            Proven under{' '}
            <span className="font-serif font-normal italic text-violetSoft-dark">
              real deadlines.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/75">
            National hackathons and technical competitions that strengthened my logical problem-solving,
            debugging instincts, and collaborative execution.
          </p>
        </div>

        {/* Achievement Cards — Dark Navy Highlights + Soft Lavender / Powder Blue Tinted Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const tintClass = item.highlight
              ? 'border-navy bg-navy text-cream shadow-soft'
              : `border text-navy shadow-soft hover:border-navy/30 ${
                  LIGHT_CARD_TINTS[lightCounter++ % LIGHT_CARD_TINTS.length]
                }`;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 ${tintClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
                      item.highlight ? 'text-electric-light' : 'text-electric-dark'
                    }`}
                  >
                    {item.metric}
                  </span>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                      item.highlight
                        ? 'bg-charcoal text-violetSoft-light'
                        : 'bg-navy text-periwinkle'
                    }`}
                  >
                    {item.highlight ? <Trophy className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                  </div>
                </div>

                <div className="mt-7">
                  <p
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                      item.highlight ? 'text-silver-subtle' : 'text-navy/60'
                    }`}
                  >
                    {item.category}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <h3
                      className={`font-display text-xl font-semibold tracking-tight ${
                        item.highlight ? 'text-white' : 'text-navy'
                      }`}
                    >
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] ${
                          item.highlight
                            ? 'bg-electric/20 text-electric-light'
                            : 'bg-navy text-cream'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      item.highlight ? 'text-silver-muted' : 'text-navy/75'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Education Record — Muted Soft Lavender Band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mt-12 rounded-3xl border border-navy/12 bg-softLavender p-7 shadow-soft sm:p-8"
        >
          <div className="mb-6 flex items-center gap-2.5 border-b border-navy/12 pb-4">
            <GraduationCap className="h-5 w-5 text-violetSoft-dark" />
            <h3 className="font-display text-xl font-semibold text-navy">Education</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 ${
                  idx === 0
                    ? 'border-electric-dark/30 bg-powderBlue'
                    : 'border-navy/10 bg-cream/90'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-electric-dark">
                      {edu.period}
                    </p>
                    <span className="rounded-full bg-navy px-2.5 py-0.5 font-mono text-[10px] font-medium text-cream">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-semibold leading-snug text-navy">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-navy/70">{edu.institution}</p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-navy/70">{edu.details}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
