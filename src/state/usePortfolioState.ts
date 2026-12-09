import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import {
  detectWebGLSupport,
  getInitialViewMode,
  selectProjectById,
  type ViewMode,
} from './portfolioState';

export function usePortfolioState() {
  const webGLSupported = useMemo(() => detectWebGLSupport(), []);
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    getInitialViewMode({ hasWebGL: webGLSupported })
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const selectedProject: Project | null = useMemo(
    () => selectProjectById(PROJECTS, selectedId),
    [selectedId]
  );

  const selectProject = useCallback((id: string | null) => {
    setSelectedId(id);
  }, []);

  const resetCamera = useCallback(() => {
    setSelectedId(null);
    setResetSignal((n) => n + 1);
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => {
      if (prev === '2d' && !webGLSupported) return '2d';
      return prev === '3d' ? '2d' : '3d';
    });
  }, [webGLSupported]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedId !== null) {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId]);

  return {
    projects: PROJECTS,
    selectedId,
    selectedProject,
    viewMode,
    webGLSupported,
    resetSignal,
    selectProject,
    resetCamera,
    toggleViewMode,
  };
}
