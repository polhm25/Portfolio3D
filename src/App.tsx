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
    webGLSupported,
    resetSignal,
    selectProject,
    selectSection,
    goHome,
    clearSelection,
    resetCamera,
    toggleViewMode,
  } = usePortfolioState();

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-slate-100">
      <HeaderBar
        projects={projects}
        sections={sections}
        sceneArea={sceneArea}
        selectedProjectId={selectedProjectId}
        selectedSectionId={selectedSectionId}
        viewMode={viewMode}
        webGLSupported={webGLSupported}
        onSelectProject={selectProject}
        onSelectSection={selectSection}
        onGoHome={goHome}
        onResetCamera={resetCamera}
        onToggleViewMode={toggleViewMode}
      />

      {viewMode === '3d' ? (
        <div className="h-screen w-full">
          <PortfolioScene
            projects={projects}
            sections={sections}
            sceneArea={sceneArea}
            selectedProjectId={selectedProjectId}
            selectedSectionId={selectedSectionId}
            focusPosition={focusPosition}
            resetSignal={resetSignal}
            onSelectProject={selectProject}
            onSelectSection={selectSection}
            onClearSelection={clearSelection}
          />
          {!selectedProject && !selectedSection && (
            <p className="pointer-events-none fixed bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-800 bg-slate-950/80 px-4 py-1.5 text-xs text-slate-300 backdrop-blur">
              Clic izquierdo + arrastrar: rotar 360° · Rueda: zoom · Clic en una isla para explorarla
            </p>
          )}
        </div>
      ) : (
        <AccessibleView2D
          projects={projects}
          sections={sections}
          selectedProjectId={selectedProjectId}
          webGLSupported={webGLSupported}
          onSelectProject={selectProject}
        />
      )}

      <ProjectPanel project={selectedProject} onClose={clearSelection} />
      <SectionPanel section={selectedSection} onClose={clearSelection} />
    </div>
  );
}

export default App;
