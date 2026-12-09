import {
  Anchor,
  Calendar,
  ExternalLink,
  Layers,
  Lightbulb,
  Smartphone,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import type { Project, ProjectKind } from '../data/projects';
import { TechBadge } from './TechBadge';
import { useAnimatedModal } from './useAnimatedModal';

interface ProjectPanelProps {
  project: Project | null;
  onClose: () => void;
}

function ProjectIcon({ kind }: { kind: ProjectKind }) {
  switch (kind) {
    case 'tower':
      return <Smartphone className="h-5 w-5" />;
    case 'court':
      return <Sparkles className="h-5 w-5" />;
    case 'arena':
      return <Trophy className="h-5 w-5" />;
    case 'hub':
      return <Anchor className="h-5 w-5" />;
  }
}

export function ProjectPanel({ project, onClose }: ProjectPanelProps) {
  const { rendered, visible } = useAnimatedModal(project);

  if (!rendered) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle del proyecto ${rendered.title}`}
      onClick={onClose}
      className={`fixed inset-0 z-30 flex items-center justify-center p-4 transition-colors duration-200 ${
        visible ? 'bg-slate-950/50 backdrop-blur-sm' : 'bg-slate-950/0'
      }`}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        className={`relative flex h-[min(78vh,540px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-2xl transition-all duration-200 ease-out ${
          visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: rendered.color }} />

        {/* Fixed Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3.5">
            <div
              style={{ borderColor: `${rendered.color}55`, color: rendered.color }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-white shadow-xs"
            >
              <ProjectIcon kind={rendered.kind} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: rendered.color }}
                  />
                  {rendered.status}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  {rendered.year}
                </span>
              </div>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {rendered.title}
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">{rendered.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta de proyecto"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body (scrollbar hidden) */}
        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:py-5">
          <p>{rendered.summary}</p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700">
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              Valor y problema resuelto
            </h3>
            <p className="mt-1.5 text-slate-600">{rendered.problemSolved}</p>
          </div>

          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Layers className="h-3.5 w-3.5 text-sky-600" />
              Stack tecnológico
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {rendered.stack.map((tech) => (
                <TechBadge key={tech} name={tech} variant="light" />
              ))}
            </ul>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50/70 px-5 py-3.5 sm:px-6">
          {rendered.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {link.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </article>
    </div>
  );
}
