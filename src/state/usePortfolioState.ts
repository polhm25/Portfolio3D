import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import { SECTIONS, type PortfolioSection, type SectionId } from '../data/sections';
import {
  detectWebGLSupport,
  getInitialViewMode,
  selectProjectById,
  selectSectionById,
  type ViewMode,
} from './portfolioState';

export type SceneArea = 'home' | 'projects';
export type ThemeMode = 'day' | 'night';

export function usePortfolioState() {
  const webGLSupported = useMemo(() => detectWebGLSupport(), []);
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    getInitialViewMode({ hasWebGL: webGLSupported })
  );
  const [theme, setTheme] = useState<ThemeMode>('day');
  const [sceneArea, setSceneArea] = useState<SceneArea>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedSectionId, setSelectedSectionId] = useState<SectionId | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const selectedProject: Project | null = useMemo(
    () => selectProjectById(PROJECTS, selectedProjectId),
    [selectedProjectId]
  );

  const selectedSection: PortfolioSection | null = useMemo(
    () => selectSectionById(SECTIONS, selectedSectionId),
    [selectedSectionId]
  );

  const focusPosition: [number, number, number] | null =
    selectedProject?.position ?? selectedSection?.position ?? null;

  const selectProject = useCallback((id: string | null) => {
    if (id !== null) {
      setSceneArea('projects');
      setSelectedSectionId(null);
    }
    setSelectedProjectId(id);
  }, []);

  const selectSection = useCallback((id: SectionId | null) => {
    if (id === 'projects') {
      setSceneArea('projects');
      setSelectedSectionId(null);
      setSelectedProjectId(null);
      setResetSignal((n) => n + 1);
      return;
    }
    if (id !== null) {
      setSceneArea('home');
      setSelectedProjectId(null);
    }
    setSelectedSectionId(id);
  }, []);

  const goHome = useCallback(() => {
    setSceneArea('home');
    setSelectedProjectId(null);
    setSelectedSectionId(null);
    setResetSignal((n) => n + 1);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedProjectId(null);
    setSelectedSectionId(null);
  }, []);

  const resetCamera = useCallback(() => {
    setSelectedProjectId(null);
    setSelectedSectionId(null);
    setResetSignal((n) => n + 1);
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => {
      if (prev === '2d' && !webGLSupported) return '2d';
      return prev === '3d' ? '2d' : '3d';
    });
  }, [webGLSupported]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && (selectedProjectId !== null || selectedSectionId !== null)) {
        clearSelection();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProjectId, selectedSectionId, clearSelection]);

  return {
    projects: PROJECTS,
    sections: SECTIONS,
    sceneArea,
    selectedProjectId,
    selectedSectionId,
    selectedProject,
    selectedSection,
    focusPosition,
    viewMode,
    theme,
    webGLSupported,
    resetSignal,
    selectProject,
    selectSection,
    goHome,
    clearSelection,
    resetCamera,
    toggleViewMode,
    toggleTheme,
  };
}
