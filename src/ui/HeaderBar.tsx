import { ArrowLeft, Box, LayoutGrid } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { ViewMode } from '../state/portfolioState';
import type { SceneArea } from '../state/usePortfolioState';

interface HeaderBarProps {
  sceneArea: SceneArea;
  viewMode: ViewMode;
  webGLSupported: boolean;
  onGoHome: () => void;
  onToggleViewMode: () => void;
}

export function HeaderBar({
  sceneArea,
  viewMode,
  webGLSupported,
  onGoHome,
  onToggleViewMode,
}: HeaderBarProps) {
  return (
    <header
      className={
        viewMode === '3d'
          ? 'pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-4 sm:p-6'
          : 'sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-800/80 bg-slate-950/90 p-4 backdrop-blur sm:px-6'
      }
    >
      <div className="pointer-events-auto">
        <h1 className="text-base font-bold tracking-tight text-white drop-shadow-[0_2px_6px_rgba(15,23,42,0.55)] sm:text-lg">
          {PROFILE.name}
        </h1>
        <p className="text-xs font-medium text-white/90 drop-shadow-[0_1px_4px_rgba(15,23,42,0.55)]">
          {PROFILE.role}
        </p>
      </div>

      <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
        {viewMode === '3d' && sceneArea === 'projects' && (
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-md transition hover:bg-slate-950/80 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al inicio
          </button>
        )}

        <button
          type="button"
          onClick={onToggleViewMode}
          disabled={!webGLSupported && viewMode === '2d'}
          aria-label={viewMode === '3d' ? 'Cambiar a vista 2D accesible' : 'Cambiar a escena 3D'}
          className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-slate-950/65 px-3.5 py-1.5 text-xs font-semibold text-sky-100 shadow-md backdrop-blur-md transition hover:bg-slate-950/85 focus:outline-none focus:ring-2 focus:ring-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {viewMode === '3d' ? (
            <>
              <LayoutGrid className="h-3.5 w-3.5 text-sky-300" />
              Vista 2D
            </>
          ) : (
            <>
              <Box className="h-3.5 w-3.5 text-sky-300" />
              Vista 3D
            </>
          )}
        </button>
      </div>
    </header>
  );
}
