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

export function usePortfolioState() {
  const webGLSupported = useMemo(() => detectWebGLSupport(), []);
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    getInitialViewMode({ hasWebGL: webGLSupported })
  );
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
    setSelectedProjectId(id);
    if (id !== null) {
      setSelectedSectionId(null);
    }
  }, []);

  const selectSection = useCallback((id: SectionId | null) => {
    setSelectedSectionId(id);
    if (id !== null) {
      setSelectedProjectId(null);
    }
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
    selectedProjectId,
    selectedSectionId,
    selectedProject,
    selectedSection,
    focusPosition,
    viewMode,
    webGLSupported,
    resetSignal,
    selectProject,
    selectSection,
    clearSelection,
    resetCamera,
    toggleViewMode,
  };
}
