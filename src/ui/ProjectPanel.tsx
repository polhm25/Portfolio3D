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
        visible ? 'bg-slate-950/55 backdrop-blur-sm' : 'bg-slate-950/0'
      }`}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        style={{
          borderColor: `${rendered.color}66`,
          boxShadow: `0 24px 60px -12px ${rendered.color}40`,
        }}
        className={`relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border bg-slate-950/95 text-slate-100 transition-all duration-200 ease-out ${
          visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Colorful header banner */}
        <div
          style={{
            background: `linear-gradient(135deg, ${rendered.color}33 0%, rgba(15, 23, 42, 0.9) 85%)`,
          }}
          className="border-b border-slate-800/80 p-6 pb-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div
                style={{ backgroundColor: `${rendered.color}26`, color: rendered.color }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10"
              >
                <ProjectIcon kind={rendered.kind} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold text-slate-950"
                    style={{ backgroundColor: rendered.color }}
                  >
                    {rendered.status}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    {rendered.year}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  {rendered.title}
                </h2>
                <p className="text-sm text-slate-300">{rendered.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar tarjeta de proyecto"
              className="rounded-full border border-slate-700/80 bg-slate-900/80 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6 text-sm leading-relaxed text-slate-300">
          <p>{rendered.summary}</p>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Lightbulb className="h-3.5 w-3.5" />
              Problema que resuelve
            </h3>
            <p className="mt-1.5 text-slate-200">{rendered.problemSolved}</p>
          </div>

          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Layers className="h-3.5 w-3.5" />
              Tecnologías
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {rendered.stack.map((tech) => (
                <li
                  key={tech}
                  style={{ borderColor: `${rendered.color}44` }}
                  className="rounded-lg border bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-100"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t border-slate-800/80 pt-4">
            {rendered.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: rendered.color }}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white"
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
