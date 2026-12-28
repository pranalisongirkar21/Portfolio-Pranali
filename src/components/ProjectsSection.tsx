import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import {
  CodeReviewerVisualizer,
  FashionSearchVisualizer,
  RagVisualizer,
  StreetWatchVisualizer,
} from './ProjectVisuals';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

const LEFT_PANEL_GRADIENTS: Record<ProjectItem['visualType'], string> = {
  rag: 'bg-gradient-to-br from-powderBlue via-softLavender to-softLavender-lilac',
  'code-reviewer': 'bg-gradient-to-br from-softLavender via-softLavender-lilac to-powderBlue',
  streetwatch: 'bg-gradient-to-br from-powderBlue-deep via-powderBlue to-softLavender',
  fashion: 'bg-gradient-to-br from-cream via-cream-deep to-softLavender',
};

const renderVisual = (type: ProjectItem['visualType']) => {
  switch (type) {
    case 'rag':
      return <RagVisualizer />;
    case 'code-reviewer':
      return <CodeReviewerVisualizer />;
    case 'streetwatch':
      return <StreetWatchVisualizer />;
    case 'fashion':
      return <FashionSearchVisualizer />;
  }
};

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-almostBlack py-24 lg:py-32"
    >
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-20 h-[440px] w-[440px] rounded-full bg-electric/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-1/4 h-[400px] w-[400px] rounded-full bg-violetSoft/10 blur-[150px]"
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
            <span className="font-semibold text-electric-light">03</span>
            <span>Featured Projects</span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-silver-subtle sm:inline">
            Horizontal case-study showcase · All 4 projects
          </span>
        </motion.div>

        <div className="mb-14 max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-cream sm:text-5xl">
            Selected engineering{' '}
            <span className="font-serif font-normal italic text-periwinkle">
              case studies.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-silver-muted">
            Each showcase pairs a light visual preview panel on the left with a deep charcoal technical breakdown on
            the right—presenting all four projects transparently without invented details.
          </p>
        </div>

        {/* 4 Spacious Horizontal 50/50 Showcases (Visual LEFT | Dark Details RIGHT) */}
        <div className="space-y-9">
          {PROJECTS.map((project, idx) => {
            const keyItems = project.implementedFeatures ?? project.capabilities ?? [];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 overflow-hidden rounded-[30px] border border-silver/12 bg-charcoal shadow-[0_28px_72px_-24px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-electric/40 lg:grid-cols-12"
              >
                {/* LEFT 50%: Light Coloured Visual Preview Panel */}
                <div
                  className={`flex min-h-[300px] items-center justify-center p-6 sm:p-8 lg:col-span-6 lg:min-h-[410px] lg:p-10 ${LEFT_PANEL_GRADIENTS[project.visualType]}`}
                >
                  {renderVisual(project.visualType)}
                </div>

                {/* RIGHT 50%: Deep Charcoal / Almost Black Details Panel */}
                <div className="flex flex-col justify-between bg-gradient-to-br from-charcoal to-almostBlack p-7 text-cream sm:p-9 lg:col-span-6 lg:p-11">
                  <div>
                    {/* Project number & category */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-semibold tracking-wider text-electric-light">
                          PROJECT {project.number}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-silver-subtle" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-periwinkle">
                          {project.label}
                        </span>
                      </div>
                      {project.status && (
                        <span className="rounded-full border border-violetSoft/35 bg-violetSoft/15 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-violetSoft-light">
                          {project.status}
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display text-2xl font-semibold leading-[1.18] tracking-tight text-white sm:text-[1.85rem]">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-silver-muted sm:text-[0.95rem]">
                      {project.description}
                    </p>

                    {/* Key Features / Capabilities */}
                    {keyItems.length > 0 && (
                      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {keyItems.slice(0, 4).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs leading-snug text-silver"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-light" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Tags */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-silver/15 bg-navy/80 px-3 py-1 font-mono text-[10.5px] text-silver"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.tagsNote && (
                      <p className="mt-3 text-[11px] leading-relaxed text-violetSoft-light/90">
                        {project.tagsNote}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-silver/10 pt-6">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-xs font-semibold text-navy transition-colors hover:bg-electric-light"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Case Study
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-silver/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver transition-colors hover:border-periwinkle hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        {project.githubLabel || 'GitHub'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver-subtle">
                        Repo / Demo link pending
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectCaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
