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
  const is3D = viewMode === '3d';

  return (
    <header
      className={
        is3D
          ? 'pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-4 sm:p-6'
          : 'sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-5 py-3.5 backdrop-blur-md sm:px-10'
      }
    >
      <div className="pointer-events-auto">
        <h1
          className={
            is3D
              ? 'font-fun text-2xl font-bold tracking-wide text-white drop-shadow-[0_3px_8px_rgba(15,23,42,0.45)] sm:text-3xl'
              : 'text-base font-bold tracking-tight text-slate-900 sm:text-lg'
          }
        >
          {PROFILE.name}
        </h1>
        <p
          className={
            is3D
              ? 'text-xs font-medium tracking-wide text-white/95 drop-shadow-[0_1px_4px_rgba(15,23,42,0.5)] sm:text-sm'
              : 'text-xs font-medium text-slate-500'
          }
        >
          {PROFILE.role}
        </p>
      </div>

      <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
        {is3D && sceneArea === 'projects' && (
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
          disabled={!webGLSupported && !is3D}
          aria-label={is3D ? 'Cambiar a vista 2D accesible' : 'Cambiar a escena 3D'}
          className={
            is3D
              ? 'inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-slate-950/65 px-3.5 py-1.5 text-xs font-semibold text-sky-100 shadow-md backdrop-blur-md transition hover:bg-slate-950/85 focus:outline-none focus:ring-2 focus:ring-white disabled:cursor-not-allowed disabled:opacity-50'
              : 'inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50'
          }
        >
          {is3D ? (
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
