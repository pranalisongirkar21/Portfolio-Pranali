import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Hello Pranali — from ${name.trim() || 'Portfolio Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Hi Pranali,\n\n${
        message.trim() || 'I would love to connect regarding an opportunity or collaboration.'
      }\n\nBest,\n${name.trim() || ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-silver/10 bg-navy pt-24 text-silver lg:pt-32"
    >
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-electric/16 via-violetSoft/14 to-electric/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Index */}
        <div className="mb-10 flex items-center justify-between border-b border-silver/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-silver-muted">
            <span className="font-semibold text-electric-light">07</span>
            <span>Contact</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-silver-subtle sm:inline">
            Open to Software Developer &amp; Software Automation QA roles
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Headline & Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-offwhite sm:text-5xl lg:text-[3.6rem]">
              Have an idea or opportunity?{' '}
              <span className="font-serif font-normal italic text-electric-light">
                Let’s build something meaningful.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-silver-muted">
              Whether you’re hiring for software development or software automation QA roles—or simply want to
              discuss a thoughtful engineering problem—feel free to reach out.
            </p>

            {/* Primary Email CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-electric px-7 py-3.5 text-sm font-semibold text-navy shadow-glowBlue transition-colors hover:bg-electric-light"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-silver/20 bg-charcoal/80 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver transition-colors hover:border-electric hover:text-offwhite"
                aria-label="Copy email address"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-electric-light" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Social Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-silver/12 bg-charcoal/75 p-4 transition-colors hover:border-electric/50"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-electric-light" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver-subtle">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-offwhite">pranali-songirkar</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-silver-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-light" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-silver/12 bg-charcoal/75 p-4 transition-colors hover:border-violetSoft/50"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-violetSoft-light" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver-subtle">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-offwhite">@pranalisongirkar21</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-silver-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violetSoft-light" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] text-silver-subtle">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-electric-light" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.resumeUrl}
                download="Pranali_Songirkar_Resume.pdf"
                className="inline-flex items-center gap-2 text-silver transition-colors hover:text-electric-light"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume (PDF)
              </a>
            </div>
          </motion.div>

          {/* Quick Email Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <form
              onSubmit={handleComposeMail}
              className="rounded-3xl border border-silver/12 bg-charcoal/80 p-6 backdrop-blur-sm sm:p-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-offwhite">
                  Send a Quick Note
                </h3>
                <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-silver-subtle">
                  Opens Email App
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-silver-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-silver/15 bg-navy/85 px-4 py-3 text-sm text-offwhite placeholder:text-silver-subtle/70 focus:border-electric"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-silver-muted"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Role or project inquiry"
                    className="w-full rounded-xl border border-silver/15 bg-navy/85 px-4 py-3 text-sm text-offwhite placeholder:text-silver-subtle/70 focus:border-electric"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-silver-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of the role, idea, or project..."
                    className="w-full resize-none rounded-xl border border-silver/15 bg-navy/85 px-4 py-3 text-sm text-offwhite placeholder:text-silver-subtle/70 focus:border-electric"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-violetSoft px-6 py-3.5 text-sm font-semibold text-navy transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                  Compose Email
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-silver/10 py-8 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-silver-subtle">
            © 2026 Pranali Songirkar · Software Developer · Software Automation QA
          </p>

          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-silver/15 bg-charcoal/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-silver transition-colors hover:border-electric hover:text-offwhite"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 text-electric-light" />
          </button>
        </div>
      </div>
    </footer>
  );
};
