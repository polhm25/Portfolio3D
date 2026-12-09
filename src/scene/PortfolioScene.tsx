import { Canvas } from '@react-three/fiber';
import type { Project } from '../data/projects';
import { CameraRig } from './CameraRig';
import { ProjectNode } from './ProjectNode';

interface PortfolioSceneProps {
  projects: Project[];
  selectedId: string | null;
  selectedProject: Project | null;
  resetSignal: number;
  onSelectProject: (id: string | null) => void;
}

export function PortfolioScene({
  projects,
  selectedId,
  selectedProject,
  resetSignal,
  onSelectProject,
}: PortfolioSceneProps) {
  return (
    <div className="h-full w-full" aria-label="Escena 3D interactiva de proyectos">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 8.5, 13.5], fov: 45 }}
        onPointerMissed={() => onSelectProject(null)}
      >
        <color attach="background" args={['#020617']} />
        <fog attach="fog" args={['#020617', 16, 36]} />

        <ambientLight intensity={0.55} />
        <directionalLight
          position={[8, 12, 6]}
          intensity={1.3}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-6, 4, -6]} intensity={0.5} color="#38bdf8" />

        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#0f172a" roughness={0.95} />
        </mesh>

        {/* Subtle reference grid */}
        <gridHelper args={[32, 32, '#1e293b', '#0f172a']} position={[0, -0.23, 0]} />

        {/* Central hub marker */}
        <mesh position={[0, -0.08, 0]} receiveShadow>
          <cylinderGeometry args={[0.9, 1.1, 0.3, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>

        {projects.map((project) => (
          <ProjectNode
            key={project.id}
            project={project}
            isSelected={project.id === selectedId}
            onSelect={(id) => onSelectProject(id)}
          />
        ))}

        <CameraRig selectedProject={selectedProject} resetSignal={resetSignal} />
      </Canvas>
    </div>
  );
}
