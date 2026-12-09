import type { Project } from '../data/projects';

interface ProjectPanelProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectPanel({ project, onClose }: ProjectPanelProps) {
  if (!project) return null;

  return (
    <aside
      aria-label={`Detalle del proyecto ${project.title}`}
      className="fixed inset-x-3 bottom-3 z-20 max-h-[65vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/95 p-5 shadow-2xl backdrop-blur sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-24 sm:max-h-none sm:w-96"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
            style={{ backgroundColor: project.color }}
          >
            {project.status}
          </span>
          <h2 className="mt-2 text-xl font-bold text-white">{project.title}</h2>
          <p className="text-sm text-slate-400">{project.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar panel de proyecto"
          className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Cerrar (Esc)
        </button>
      </div>

      <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>{project.summary}</p>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Problema que resuelve
          </h3>
          <p className="mt-1 text-slate-300">{project.problemSolved}</p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Tecnologías
          </h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 text-xs text-slate-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
