import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cloud, Compass, FlaskConical, Terminal } from 'lucide-react';
import { CORE_SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'programming-languages': Terminal,
  'software-engineering': Compass,
  'software-automation-qa': FlaskConical,
  'ai-machine-learning': Brain,
  'cloud-devops-tools': Cloud,
};

const CARD_STYLES = [
  {
    bg: 'bg-cream border-cream-deep/80',
    iconBg: 'bg-navy text-electric-light',
    badge: 'bg-electric text-navy',
    pill: 'border-navy/15 bg-white/80 text-navy',
  },
  {
    bg: 'bg-powderBlue border-electric/20',
    iconBg: 'bg-navy text-periwinkle',
    badge: 'bg-electric text-navy',
    pill: 'border-navy/15 bg-white/80 text-navy',
  },
  {
    bg: 'bg-softLavender border-violetSoft/20',
    iconBg: 'bg-navy text-violetSoft-light',
    badge: 'bg-violetSoft text-navy',
    pill: 'border-navy/15 bg-white/80 text-navy',
  },
  {
    bg: 'bg-softLavender-lilac border-violetSoft/25',
    iconBg: 'bg-navy text-violetSoft-light',
    badge: 'bg-violetSoft text-navy',
    pill: 'border-navy/15 bg-white/80 text-navy',
  },
  {
    bg: 'bg-powderBlue-deep border-electric/25',
    iconBg: 'bg-navy text-electric-light',
    badge: 'bg-electric text-navy',
    pill: 'border-navy/15 bg-white/80 text-navy',
  },
];

export const ExpertiseSection: React.FC = () => {
  return (
    <section id="skills" className="relative overflow-hidden bg-charcoal py-24 text-silver lg:py-32">
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[360px] w-[360px] rounded-full bg-violetSoft/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-[340px] w-[340px] rounded-full bg-electric/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Index */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center justify-between border-b border-silver/12 pb-5"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-silver-muted">
            <span className="font-semibold text-electric-light">02</span>
            <span>Core Skills</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-silver-subtle sm:inline">
            Python primary · Zero fake percentages
          </span>
        </motion.div>

        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-cream sm:text-5xl">
            Programming, engineering &amp;{' '}
            <span className="font-serif font-normal italic text-periwinkle">
              automation QA.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-silver-muted">
            My primary programming language is <strong className="font-semibold text-cream">Python</strong>—paired
            with software engineering fundamentals and skills in manual testing, API validation, and test automation.
          </p>
        </div>

        {/* 5 Light Colored Cards on Dark Charcoal Backdrop — balanced 3 + 2 grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {CORE_SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Terminal;
            const style = CARD_STYLES[idx % CARD_STYLES.length];
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`flex h-full flex-col rounded-3xl border p-7 text-navy shadow-[0_24px_60px_-24px_rgba(4,8,18,0.65)] transition-all duration-300 hover:-translate-y-1 sm:p-8 ${style.bg} ${spanClass}`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${style.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-navy/60">
                      {group.index} · {group.subtitle}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-navy">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-navy/75">{group.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) =>
                    skill.primary ? (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-full border border-navy bg-navy px-4 py-2 font-mono text-xs font-semibold text-cream shadow-sm"
                      >
                        <span>{skill.name}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wider ${style.badge}`}
                        >
                          Primary
                        </span>
                      </span>
                    ) : (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors hover:border-navy/40 ${style.pill}`}
                      >
                        {skill.name}
                      </span>
                    )
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
