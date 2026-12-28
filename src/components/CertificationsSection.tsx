import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ShieldCheck } from 'lucide-react';
import { ADDITIONAL_CERTIFICATIONS, RED_HAT_CERTIFICATIONS } from '../data/portfolioData';

const CERT_CARD_TINTS = [
  'bg-cream border-cream-deep/80',
  'bg-softLavender border-violetSoft/25',
  'bg-powderBlue border-electric/25',
];

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-navy py-24 text-cream lg:py-32"
    >
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[380px] w-[380px] rounded-full bg-electric/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full bg-violetSoft/12 blur-[140px]"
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
            <span className="font-semibold text-electric-light">05</span>
            <span>Certifications &amp; Professional Learning</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-silver-subtle sm:inline">
            Verified Red Hat &amp; technical credentials
          </span>
        </motion.div>

        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            Certifications &amp;{' '}
            <span className="font-serif font-normal italic text-periwinkle">
              professional learning.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-silver-muted">
            Three distinct Red Hat credentials spanning Python programming, Linux automation with Ansible, and
            OpenShift production cluster administration—paired with additional verified learning.
          </p>
        </div>

        {/* 3 Light Colored Red Hat Credential Cards on Deep Navy */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {RED_HAT_CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group flex h-full flex-col justify-between rounded-3xl border p-7 text-navy shadow-[0_24px_60px_-24px_rgba(4,8,18,0.65)] transition-all duration-300 hover:-translate-y-1 ${CERT_CARD_TINTS[idx % CERT_CARD_TINTS.length]}`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                        cert.accent === 'electric'
                          ? 'border-electric-dark/25 bg-white/85 text-electric-dark'
                          : cert.accent === 'violet'
                          ? 'border-violetSoft-dark/25 bg-white/85 text-violetSoft-dark'
                          : 'border-[#B91C1C]/25 bg-white/85 text-[#991B1B]'
                      }`}
                    >
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#991B1B]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy/65">
                        {cert.category}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-navy/50">{cert.index}</span>
                </div>

                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-white/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-navy">
                  <ShieldCheck className="h-3 w-3 text-[#991B1B]" />
                  {cert.badgeCode}
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-navy sm:text-[1.15rem]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-navy/12 pt-4 text-xs text-navy/70">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
                  <Calendar className="h-3.5 w-3.5 text-electric-dark" />
                  Issued {cert.issued}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#991B1B]">
                  {cert.issuer}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Verified Learning (subtle dark charcoal panel) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-3xl border border-silver/12 bg-charcoal/85 p-6 sm:p-8"
        >
          <div className="mb-5 flex items-center gap-2.5">
            <BadgeCheck className="h-5 w-5 text-periwinkle" />
            <h3 className="font-display text-lg font-semibold text-cream">
              Additional Verified Learning
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ADDITIONAL_CERTIFICATIONS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-silver/10 bg-navy/80 p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric-light">
                  {item.issuer}
                </span>
                <h4 className="mt-1 font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-silver-muted">{item.details}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
