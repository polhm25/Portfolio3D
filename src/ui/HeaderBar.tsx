import { PROFILE, type Project } from '../data/projects';
import type { PortfolioSection, SectionId } from '../data/sections';
import type { ViewMode } from '../state/portfolioState';
import type { SceneArea } from '../state/usePortfolioState';

interface HeaderBarProps {
  projects: Project[];
  sections: PortfolioSection[];
  sceneArea: SceneArea;
  selectedProjectId: string | null;
  selectedSectionId: SectionId | null;
  viewMode: ViewMode;
  webGLSupported: boolean;
  onSelectProject: (id: string | null) => void;
  onSelectSection: (id: SectionId | null) => void;
  onGoHome: () => void;
  onResetCamera: () => void;
  onToggleViewMode: () => void;
}

export function HeaderBar({
  projects,
  sections,
  sceneArea,
  selectedProjectId,
  selectedSectionId,
  viewMode,
  webGLSupported,
  onSelectProject,
  onSelectSection,
  onGoHome,
  onResetCamera,
  onToggleViewMode,
}: HeaderBarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 p-3 sm:p-4">
      <div className="pointer-events-auto mx-auto flex max-w-6xl flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-950/85 px-4 py-2.5 shadow-lg backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-sm font-semibold text-white sm:text-base">{PROFILE.name}</h1>
            <p className="text-xs text-slate-400">{PROFILE.role}</p>
          </div>

          <nav aria-label="Secciones principales" className="flex flex-wrap items-center gap-1.5">
            {sections.map((section) => {
              const active =
                section.id === 'projects'
                  ? sceneArea === 'projects' && viewMode === '3d'
                  : section.id === selectedSectionId;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => onSelectSection(active && section.id !== 'projects' ? null : section.id)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                    active
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-900 text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {section.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {viewMode === '3d' && sceneArea === 'projects' && (
              <button
                type="button"
                onClick={onGoHome}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                ← Volver al inicio
              </button>
            )}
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

        {(sceneArea === 'projects' || viewMode === '2d') && (
          <nav aria-label="Navegación rápida de proyectos" className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 pt-2">
            <span className="mr-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Islas de proyecto:
            </span>
            {projects.map((project) => {
              const active = project.id === selectedProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(active ? null : project.id)}
                  aria-pressed={active}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                    active
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {project.title}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
