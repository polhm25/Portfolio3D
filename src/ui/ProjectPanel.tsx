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
        visible ? 'bg-slate-950/60 backdrop-blur-sm' : 'bg-slate-950/0'
      }`}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        className={`relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 text-slate-100 shadow-2xl transition-all duration-200 ease-out ${
          visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Top corporate accent bar */}
        <div className="h-1 w-full" style={{ backgroundColor: rendered.color }} />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-950/50 px-6 py-5">
          <div className="flex items-start gap-3.5">
            <div
              style={{ borderColor: `${rendered.color}40`, color: rendered.color }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-slate-900"
            >
              <ProjectIcon kind={rendered.kind} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: rendered.color }}
                  />
                  {rendered.status}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {rendered.year}
                </span>
              </div>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                {rendered.title}
              </h2>
              <p className="text-sm text-slate-400">{rendered.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta de proyecto"
            className="rounded-lg border border-slate-700/80 bg-slate-800/60 p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 px-6 py-5 text-sm leading-relaxed text-slate-300">
          <p>{rendered.summary}</p>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
              Valor y problema resuelto
            </h3>
            <p className="mt-1.5 text-slate-300">{rendered.problemSolved}</p>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-slate-800 pt-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Layers className="h-3.5 w-3.5 text-sky-400" />
                Stack tecnológico
              </h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {rendered.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              {rendered.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
