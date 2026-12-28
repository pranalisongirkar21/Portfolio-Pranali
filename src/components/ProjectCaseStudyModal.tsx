import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Github, Info, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import {
  CodeReviewerVisualizer,
  FashionSearchVisualizer,
  RagVisualizer,
  StreetWatchVisualizer,
} from './ProjectVisuals';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-silver/15 bg-navy text-silver shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-silver/10 bg-navy/95 px-6 py-4 backdrop-blur-lg sm:px-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-electric-light">
                {project.label}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-silver/15 bg-charcoal text-silver transition-colors hover:border-electric hover:text-offwhite"
                aria-label="Close project overview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-8 p-6 sm:p-8 lg:p-10">
              <div>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl font-semibold leading-tight tracking-tight text-offwhite sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver-muted">
                  {project.description}
                </p>
              </div>

              {/* Schematic */}
              <div className="space-y-2.5">
                {project.visualType === 'rag' ? (
                  <RagVisualizer />
                ) : project.visualType === 'code-reviewer' ? (
                  <CodeReviewerVisualizer />
                ) : project.visualType === 'streetwatch' ? (
                  <StreetWatchVisualizer />
                ) : (
                  <FashionSearchVisualizer />
                )}
                <p className="flex items-center gap-1.5 font-mono text-[10px] text-silver-subtle">
                  <Info className="h-3.5 w-3.5 shrink-0 text-electric-light" />
                  {project.architectureNote}
                </p>
              </div>

              {/* Problem / Approach / Contribution */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-silver/10 bg-charcoal/80 p-5">
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-electric-light">
                    Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-silver-muted">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-silver/10 bg-charcoal/80 p-5">
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violetSoft-light">
                    Approach
                  </h4>
                  <p className="text-sm leading-relaxed text-silver-muted">{project.solution}</p>
                </div>
                <div className="rounded-2xl border border-silver/10 bg-charcoal/80 p-5">
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-offwhite">
                    Focus Area
                  </h4>
                  <p className="text-sm leading-relaxed text-silver-muted">{project.contribution}</p>
                </div>
              </div>

              {/* Architecture Flow */}
              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-silver">
                  <Layers className="h-4 w-4 text-electric-light" />
                  System Architecture Overview
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.architectureSteps.map((s) => (
                    <div
                      key={s.step}
                      className="rounded-xl border border-silver/10 bg-navy-deep/80 p-4"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric-light">
                        {s.step}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-silver-muted">{s.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Implemented vs Planned OR Capabilities */}
              <div className="grid grid-cols-1 gap-8 border-t border-silver/10 pt-7 md:grid-cols-12">
                <div className="md:col-span-7 space-y-5">
                  {project.implementedFeatures && (
                    <div>
                      <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-offwhite">
                        Core Scope / Implemented Areas
                      </h4>
                      <ul className="space-y-2">
                        {project.implementedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-silver-muted">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-light" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.plannedFeatures && (
                    <div>
                      <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-violetSoft-light">
                        Planned Enhancements
                      </h4>
                      <ul className="space-y-2">
                        {project.plannedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-silver-muted">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-violetSoft-light" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.capabilities && (
                    <div>
                      <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-offwhite">
                        Intended Capabilities
                      </h4>
                      <ul className="space-y-2">
                        {project.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5 text-sm text-silver-muted">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violetSoft-light" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="md:col-span-5">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-offwhite">
                    Focus Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-silver/15 bg-charcoal px-3 py-1 font-mono text-[11px] text-silver"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {project.tagsNote && (
                    <p className="mt-3 rounded-xl border border-violetSoft/30 bg-violetSoft/10 p-3 text-xs leading-relaxed text-violetSoft-light">
                      {project.tagsNote}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col gap-4 border-t border-silver/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-xs text-silver-subtle">{project.demoNote}</p>
                <div className="flex shrink-0 flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-xs font-semibold text-navy transition-colors hover:bg-electric-light"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {project.githubLabel || 'GitHub'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-silver/20 px-5 py-2.5 text-xs font-medium text-offwhite hover:border-electric"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
