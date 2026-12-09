import { PROFILE, type Project } from '../data/projects';
import type { ViewMode } from '../state/portfolioState';

interface HeaderBarProps {
  projects: Project[];
  selectedId: string | null;
  viewMode: ViewMode;
  webGLSupported: boolean;
  onSelectProject: (id: string | null) => void;
  onResetCamera: () => void;
  onToggleViewMode: () => void;
}

export function HeaderBar({
  projects,
  selectedId,
  viewMode,
  webGLSupported,
  onSelectProject,
  onResetCamera,
  onToggleViewMode,
}: HeaderBarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 p-3 sm:p-4">
      <div className="pointer-events-auto mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/85 px-4 py-2.5 shadow-lg backdrop-blur">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-sm font-semibold text-white sm:text-base">{PROFILE.name}</h1>
            <p className="text-xs text-slate-400">{PROFILE.role}</p>
          </div>
        </div>

        <nav aria-label="Navegación rápida de proyectos" className="flex flex-wrap items-center gap-1.5">
          {projects.map((project) => {
            const active = project.id === selectedId;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(active ? null : project.id)}
                aria-pressed={active}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                  active
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-900 text-slate-200 hover:bg-slate-800'
                }`}
              >
                {project.title}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {viewMode === '3d' && (
            <button
              type="button"
              onClick={onResetCamera}
              className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              Vista general
            </button>
          )}
          <button
            type="button"
            onClick={onToggleViewMode}
            disabled={!webGLSupported && viewMode === '2d'}
            aria-label={viewMode === '3d' ? 'Cambiar a vista 2D accesible' : 'Cambiar a escena 3D'}
            className="rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {viewMode === '3d' ? 'Vista 2D' : 'Vista 3D'}
          </button>
        </div>
      </div>
    </header>
  );
}
