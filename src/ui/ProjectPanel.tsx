import {
  Anchor,
  Calendar,
  ExternalLink,
  Layers,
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
      return <Smartphone className="h-4 w-4" />;
    case 'court':
      return <Sparkles className="h-4 w-4" />;
    case 'arena':
      return <Trophy className="h-4 w-4" />;
    case 'hub':
      return <Anchor className="h-4 w-4" />;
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
        <div className="h-1 w-full shrink-0" style={{ backgroundColor: rendered.color }} />

        {/* Fixed Editorial Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
              <span
                style={{ color: rendered.color }}
                className="inline-flex items-center"
              >
                <ProjectIcon kind={rendered.kind} />
              </span>
              <span className="font-semibold uppercase tracking-widest text-sky-700">
                Proyecto
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: rendered.color }}
                />
                {rendered.status}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {rendered.year}
              </span>
            </div>

            <h2 className="font-display mt-2 text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">
              {rendered.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">{rendered.subtitle}</p>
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

        {/* Scrollable Editorial Body (scrollbar hidden) */}
        <div className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700">
          <p className="text-base leading-relaxed text-slate-700">{rendered.summary}</p>

          <p className="border-l-2 border-slate-300 pl-4 text-sm leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-900">Valor aportado: </strong>
            {rendered.problemSolved}
          </p>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-slate-500">
              <Layers className="h-3.5 w-3.5 text-sky-700" />
              Stack tecnológico
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {rendered.stack.map((tech) => (
                <TechBadge key={tech} name={tech} variant="light" />
              ))}
            </ul>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/70 px-6 py-3.5">
          <span className="text-xs text-slate-500">Esc para cerrar</span>
          <div className="flex flex-wrap gap-2">
            {rendered.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
