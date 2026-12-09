import { useEffect, useRef, useState } from 'react';
import { PortfolioScene } from './scene/PortfolioScene';
import { usePortfolioState } from './state/usePortfolioState';
import { AccessibleView2D } from './ui/AccessibleView2D';
import { HeaderBar } from './ui/HeaderBar';
import { ProjectPanel } from './ui/ProjectPanel';
import { SectionPanel } from './ui/SectionPanel';

export function App() {
  const {
    projects,
    sections,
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
    toggleViewMode,
    toggleTheme,
  } = usePortfolioState();

  const [isTransitioningArea, setIsTransitioningArea] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setIsTransitioningArea(true);
    const timer = window.setTimeout(() => setIsTransitioningArea(false), 450);
    return () => window.clearTimeout(timer);
  }, [sceneArea]);

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-slate-100">
      <HeaderBar
        sceneArea={sceneArea}
        viewMode={viewMode}
        theme={theme}
        webGLSupported={webGLSupported}
        onGoHome={goHome}
        onToggleViewMode={toggleViewMode}
        onToggleTheme={toggleTheme}
      />

      {viewMode === '3d' ? (
        <div className="relative h-screen w-full">
          <PortfolioScene
            projects={projects}
            sections={sections}
            sceneArea={sceneArea}
            theme={theme}
            selectedProjectId={selectedProjectId}
            selectedSectionId={selectedSectionId}
            focusPosition={focusPosition}
            resetSignal={resetSignal}
            onSelectProject={selectProject}
            onSelectSection={selectSection}
            onClearSelection={clearSelection}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none fixed inset-0 z-10 transition-opacity duration-500 ${
              theme === 'night' ? 'bg-[#091124]' : 'bg-[#6499E9]'
            } ${isTransitioningArea ? 'opacity-35' : 'opacity-0'}`}
          />
          {!selectedProject && !selectedSection && (
            <p className="pointer-events-none fixed bottom-4 left-1/2 z-10 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-2xl border border-slate-800 bg-slate-950/80 px-3.5 py-1.5 text-center text-xs text-slate-300 backdrop-blur sm:whitespace-nowrap sm:rounded-full sm:px-4">
              <span className="sm:hidden">Arrastra: rotar · Pellizca: zoom · Toca una isla</span>
              <span className="hidden sm:inline">
                Clic izquierdo + arrastrar: rotar 360° · Rueda: zoom · Clic en una isla para explorarla
              </span>
            </p>
          )}
        </div>
      ) : (
        <AccessibleView2D
          projects={projects}
          sections={sections}
          selectedProjectId={selectedProjectId}
          theme={theme}
          webGLSupported={webGLSupported}
          onSelectProject={selectProject}
        />
      )}

      <ProjectPanel project={selectedProject} theme={theme} onClose={clearSelection} />
      <SectionPanel section={selectedSection} theme={theme} onClose={clearSelection} />
    </div>
  );
}

export default App;
