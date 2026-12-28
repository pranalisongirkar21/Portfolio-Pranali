import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Eye,
  FileText,
  Globe2,
  Layers,
  Search,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';

/* Reusable light window frame chrome so every left preview feels like a real showcase plate */
const WindowFrame: React.FC<{ title: string; badge: string; children: React.ReactNode }> = ({
  title,
  badge,
  children,
}) => (
  <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-navy/12 bg-white/90 shadow-[0_20px_50px_-24px_rgba(16,24,39,0.28)] backdrop-blur-sm">
    {/* Window Header */}
    <div className="flex items-center justify-between border-b border-navy/10 bg-white/80 px-4 py-2.5">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-navy/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-electric/45" />
        <span className="h-2.5 w-2.5 rounded-full bg-violetSoft/45" />
        <span className="ml-2 font-mono text-[10px] font-medium text-navy/65">{title}</span>
      </div>
      <span className="rounded-full bg-softLavender px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-violetSoft-dark">
        {badge}
      </span>
    </div>
    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">{children}</div>
  </div>
);

/* ---------- 01. Campus Intelligence RAG Preview ---------- */
const RAG_VIEWS = {
  pipeline: {
    label: 'Core Pipeline',
    steps: [
      { icon: FileText, title: 'Document Ingestion', sub: 'PDF parsing & chunking' },
      { icon: Database, title: 'ChromaDB + E5', sub: 'Semantic vector search' },
      { icon: Sparkles, title: 'FastAPI + SQLite', sub: 'Grounded React Q&A' },
    ],
    footer: 'Core architecture preview · Conceptual flow, not a live screenshot',
  },
  planned: {
    label: 'Planned',
    steps: [
      { icon: Globe2, title: 'Multilingual Q&A', sub: 'English · Hindi · Hinglish' },
      { icon: FileText, title: 'Citation Checks', sub: 'Deeper source traceability' },
      { icon: Wrench, title: 'Test Evaluation', sub: 'Automated Python checks' },
    ],
    footer: 'Planned roadmap features — not claimed as completed work',
  },
} as const;

export const RagVisualizer: React.FC = () => {
  const [view, setView] = useState<'pipeline' | 'planned'>('pipeline');
  const active = RAG_VIEWS[view];

  return (
    <WindowFrame title="campus-intelligence.rag" badge="RAG Preview">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-navy">
            Knowledge Retrieval Architecture
          </p>
          <div className="flex rounded-full border border-navy/12 bg-softGrey p-0.5">
            {(['pipeline', 'planned'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                className={`rounded-full px-3 py-1 font-mono text-[9.5px] font-medium transition-colors ${
                  view === key ? 'bg-navy text-cream' : 'text-navy/65 hover:text-navy'
                }`}
              >
                {RAG_VIEWS[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Mock query bar */}
        <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-navy/10 bg-powderBlue/55 px-3.5 py-2.5 text-xs text-navy/80">
          <Search className="h-3.5 w-3.5 shrink-0 text-electric-dark" />
          <span className="truncate font-mono text-[11px]">
            {view === 'pipeline'
              ? 'Query academic handbooks & institutional documents...'
              : 'Planned: Multilingual queries across EN / HI / Hinglish...'}
          </span>
        </div>

        <motion.div
          key={view}
          initial={{ opacity: 0.4, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {active.steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="rounded-xl border border-navy/10 bg-cream/65 p-3.5 transition-colors hover:border-electric-dark/35"
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-electric-light">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="font-display text-xs font-semibold text-navy">{s.title}</p>
                <p className="mt-1 font-mono text-[9.5px] leading-snug text-navy/65">{s.sub}</p>
              </div>
            );
          })}
        </motion.div>
      </div>

      <p className="mt-4 border-t border-navy/10 pt-3 font-mono text-[9.5px] text-navy/60">
        {active.footer}
      </p>
    </WindowFrame>
  );
};

/* ---------- 02. AI Code Reviewer Preview ---------- */
const REVIEW_TABS = {
  bug: {
    label: 'Bugs',
    icon: AlertTriangle,
    title: 'Bug Detection',
    text: 'Highlights potential logic errors, missing edge-case guards, and error-prone paths before merge.',
    pill: 'Reliability Check',
  },
  security: {
    label: 'Security',
    icon: ShieldAlert,
    title: 'Security Vulnerability Checks',
    text: 'Flags common unsafe code patterns and risk signals for focused engineering review.',
    pill: 'Security Audit',
  },
  fix: {
    label: 'Explain & Fix',
    icon: Wrench,
    title: 'Code Explanation & Automated Fix',
    text: 'Explains complex logic clearly and proposes corrected code suggestions for human verification.',
    pill: 'Quality Guidance',
  },
} as const;

export const CodeReviewerVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'bug' | 'security' | 'fix'>('bug');
  const current = REVIEW_TABS[tab];
  const Icon = current.icon;

  return (
    <WindowFrame title="ai-code-reviewer.view" badge="Concept UI">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-navy">Review Workflow Preview</p>
          <div className="flex rounded-full border border-navy/12 bg-softGrey p-0.5">
            {(['bug', 'security', 'fix'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-3 py-1 font-mono text-[9.5px] font-medium transition-colors ${
                  tab === key ? 'bg-navy text-cream' : 'text-navy/65 hover:text-navy'
                }`}
              >
                {REVIEW_TABS[key].label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0.4, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex items-start gap-3.5 rounded-2xl border border-violetSoft-dark/20 bg-softLavender/65 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-violetSoft-light">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-violetSoft-dark">
                {current.pill}
              </span>
              <h4 className="font-display text-base font-semibold text-navy">{current.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-navy/75">{current.text}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
            {['Code Input', 'Review Analysis', 'Actionable Feedback'].map((label, idx) => (
              <div
                key={label}
                className="rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-center text-navy/80"
              >
                <span className="mr-1 text-electric-dark">0{idx + 1}</span>
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <p className="mt-4 border-t border-navy/10 pt-3 font-mono text-[9.5px] text-navy/60">
        Intended capabilities preview · Tech stack &amp; status pending confirmation
      </p>
    </WindowFrame>
  );
};

/* ---------- 03. StreetWatch AI Preview ---------- */
export const StreetWatchVisualizer: React.FC = () => {
  return (
    <WindowFrame title="streetwatch-dashboard.ui" badge="Safety Grid">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="flex items-center gap-2 font-display text-sm font-semibold text-navy">
            <Eye className="h-4 w-4 text-electric-dark" />
            Monitoring Architecture Modules
          </p>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-navy/60">
            4 Components
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { code: '01', name: 'Roboflow', sub: 'AI-based safety incident detection', tint: 'bg-powderBlue/70' },
            { code: '02', name: 'MongoDB', sub: 'Structured event & log storage', tint: 'bg-softLavender/70' },
            { code: '03', name: 'News API', sub: 'Contextual incident & news feed', tint: 'bg-cream/85' },
            { code: '04', name: 'Frontend Dashboard', sub: 'Centralized alert monitoring UI', tint: 'bg-softLavender-lilac/55' },
          ].map((item) => (
            <div key={item.code} className={`rounded-2xl border border-navy/10 p-4 ${item.tint}`}>
              <span className="font-mono text-[10px] font-semibold text-electric-dark">
                {item.code}
              </span>
              <p className="mt-1 font-display text-sm font-semibold text-navy">{item.name}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-navy/70">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 border-t border-navy/10 pt-3 font-mono text-[9.5px] text-navy/60">
        Abstract dashboard layout preview — not fabricated real-world CCTV footage
      </p>
    </WindowFrame>
  );
};

/* ---------- 04. Fashion Search Engine Preview ---------- */
export const FashionSearchVisualizer: React.FC = () => {
  const [stage, setStage] = useState<'flow' | 'qa'>('flow');

  return (
    <WindowFrame title="fashion-search-engine.app" badge="Flow + QA">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-navy">
            {stage === 'flow' ? 'Discovery & Try-On Flow' : 'Postman API Validation'}
          </p>
          <div className="flex rounded-full border border-navy/12 bg-softGrey p-0.5">
            <button
              type="button"
              onClick={() => setStage('flow')}
              className={`rounded-full px-3 py-1 font-mono text-[9.5px] font-medium transition-colors ${
                stage === 'flow' ? 'bg-navy text-cream' : 'text-navy/65 hover:text-navy'
              }`}
            >
              Flow
            </button>
            <button
              type="button"
              onClick={() => setStage('qa')}
              className={`rounded-full px-3 py-1 font-mono text-[9.5px] font-medium transition-colors ${
                stage === 'qa' ? 'bg-navy text-cream' : 'text-navy/65 hover:text-navy'
              }`}
            >
              API QA
            </button>
          </div>
        </div>

        {stage === 'flow' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Search, title: 'Image Search', sub: 'AI API product lookup' },
              { icon: Layers, title: 'Compare', sub: 'Side-by-side browsing' },
              { icon: Sparkles, title: '3D Try-On', sub: 'Virtual item preview' },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-xl border border-navy/10 bg-cream/70 p-3.5">
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-electric-light">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="font-display text-xs font-semibold text-navy">{s.title}</p>
                  <p className="mt-1 font-mono text-[9.5px] text-navy/65">{s.sub}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2 rounded-xl border border-navy/10 bg-powderBlue/55 p-4 font-mono text-[10.5px] text-navy">
            {[
              { method: 'POST', text: 'Image search endpoint validated' },
              { method: 'GET', text: 'Product compare query checked' },
              { method: 'GET', text: 'HTTP status & JSON responses verified' },
            ].map((row) => (
              <div
                key={row.text}
                className="flex items-center gap-2.5 rounded-lg bg-white/85 px-3 py-2"
              >
                <span className="rounded bg-navy px-1.5 py-0.5 text-[9px] font-semibold text-electric-light">
                  {row.method}
                </span>
                <span className="flex-1 text-xs font-sans text-navy">{row.text}</span>
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric-dark" />
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="mt-4 border-t border-navy/10 pt-3 font-mono text-[9.5px] text-navy/60">
        Resume-verified workflow with REST APIs tested via Postman
      </p>
    </WindowFrame>
  );
};
