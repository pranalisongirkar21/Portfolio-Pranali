import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { HeroScene3D } from './HeroScene3D';
import { MagneticButton } from './MagneticButton';

export const HeroSection: React.FC = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy pb-16 pt-28 lg:pb-20 lg:pt-24"
    >
      {/* Subtle architectural grid & grain */}
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Blue & muted violet ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-16 h-[480px] w-[480px] rounded-full bg-electric/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[440px] w-[440px] rounded-full bg-violetSoft/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Left Column — Original Composition, Updated Positioning */}
        <div className="order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-electric/35 bg-charcoal/85 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver sm:text-[11px]">
              {PROFILE.availability}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.3em] text-periwinkle"
          >
            {PROFILE.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-cream sm:text-5xl lg:text-[3.7rem] xl:text-[4.1rem]"
          >
            Software Engineering Meets{' '}
            <span className="font-serif font-normal italic tracking-normal text-electric-light">
              Intelligent Automation.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-silver-muted sm:text-lg"
          >
            I’m a Computer Science and Information Technology student passionate about{' '}
            <span className="text-cream">software engineering</span>, building practical applications, solving
            complex problems, and exploring{' '}
            <span className="text-cream">software testing and automation</span>.
          </motion.p>

          {/* Primary Role Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-silver-subtle"
          >
            <span className="text-violetSoft-light">Software Developer · Software Automation QA</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-navy-border" />
            <span>B.Tech CSIT ’27</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-navy-border" />
            <span>Indore, India</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-electric-light"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.resumeUrl}
              download="Pranali_Songirkar_Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-full border border-silver/20 bg-charcoal/80 px-6 py-3.5 text-sm font-medium text-cream backdrop-blur-sm transition-all hover:border-electric hover:bg-charcoal"
            >
              <Download className="h-4 w-4 text-electric-light transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Direct Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-silver/10 pt-6"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver-muted transition-colors hover:text-cream"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver-muted transition-colors hover:text-electric-light"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver-muted transition-colors hover:text-violetSoft-light"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </motion.div>
        </div>

        {/* Right 3D Dimensional Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:col-span-6"
        >
          <HeroScene3D />
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-silver-subtle">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          className="h-6 w-[1px] bg-gradient-to-b from-electric to-transparent"
        />
      </motion.div>
    </section>
  );
};
