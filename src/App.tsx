import { PortfolioScene } from './scene/PortfolioScene';
import { usePortfolioState } from './state/usePortfolioState';
import { AccessibleView2D } from './ui/AccessibleView2D';
import { HeaderBar } from './ui/HeaderBar';
import { ProjectPanel } from './ui/ProjectPanel';

export function App() {
  const {
    projects,
    selectedId,
    selectedProject,
    viewMode,
    webGLSupported,
    resetSignal,
    selectProject,
    resetCamera,
    toggleViewMode,
  } = usePortfolioState();

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-slate-100">
      <HeaderBar
        projects={projects}
        selectedId={selectedId}
        viewMode={viewMode}
        webGLSupported={webGLSupported}
        onSelectProject={selectProject}
        onResetCamera={resetCamera}
        onToggleViewMode={toggleViewMode}
      />

      {viewMode === '3d' ? (
        <div className="h-screen w-full">
          <PortfolioScene
            projects={projects}
            selectedId={selectedId}
            selectedProject={selectedProject}
            resetSignal={resetSignal}
            onSelectProject={selectProject}
          />
          {!selectedProject && (
            <p className="pointer-events-none fixed bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-800 bg-slate-950/80 px-4 py-1.5 text-xs text-slate-300 backdrop-blur">
              Clic izquierdo + arrastrar: rotar 360° · Rueda: zoom · Clic derecho / flechas: mover
            </p>
          )}
        </div>
      ) : (
        <AccessibleView2D
          projects={projects}
          selectedId={selectedId}
          webGLSupported={webGLSupported}
          onSelectProject={selectProject}
        />
      )}

      <ProjectPanel project={selectedProject} onClose={() => selectProject(null)} />
    </div>
  );
}

export default App;
