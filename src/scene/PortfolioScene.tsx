import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Stars } from '@react-three/drei';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import type { PortfolioSection, SectionId } from '../data/sections';
import type { SceneArea, ThemeMode } from '../state/usePortfolioState';
import { CameraRig } from './CameraRig';
import { ProjectNode } from './ProjectNode';
import { SectionNode } from './SectionNode';

interface PortfolioSceneProps {
  projects: Project[];
  sections: PortfolioSection[];
  sceneArea: SceneArea;
  theme: ThemeMode;
  selectedProjectId: string | null;
  selectedSectionId: SectionId | null;
  focusPosition: [number, number, number] | null;
  resetSignal: number;
  onSelectProject: (id: string | null) => void;
  onSelectSection: (id: SectionId | null) => void;
  onClearSelection: () => void;
}

interface CloudConfig {
  position: [number, number, number];
  scale: number;
  speed: number;
}

const CLOUDS: CloudConfig[] = [
  { position: [-14, 5.5, -16], scale: 1.5, speed: 0.22 },
  { position: [12, 6.5, -18], scale: 1.8, speed: 0.16 },
  { position: [-8, -3.5, -12], scale: 1.2, speed: 0.28 },
  { position: [16, 2.0, -10], scale: 1.4, speed: 0.2 },
  { position: [-18, 3.0, 6], scale: 1.6, speed: 0.18 },
  { position: [15, -2.5, 10], scale: 1.3, speed: 0.25 },
  { position: [0, 7.5, -22], scale: 2.1, speed: 0.14 },
  { position: [-6, 4.5, 18], scale: 1.6, speed: 0.19 },
  { position: [8, 5.0, 17], scale: 1.5, speed: 0.21 },
  { position: [-22, -1.5, -6], scale: 1.7, speed: 0.15 },
  { position: [22, 4.0, 2], scale: 1.8, speed: 0.17 },
  { position: [0, -6.5, -6], scale: 1.9, speed: 0.13 },
  { position: [-10, -7.0, 8], scale: 1.5, speed: 0.2 },
  { position: [11, -6.0, -4], scale: 1.6, speed: 0.18 },
  { position: [-2, 10.5, -24], scale: 1.7, speed: 0.16 },
  { position: [4, -5.0, 16], scale: 1.4, speed: 0.23 },
];

function DriftingCloud({
  position,
  scale,
  speed,
  isNight,
}: CloudConfig & { isNight: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const mainColor = isNight ? '#475569' : '#ffffff';
  const secondaryColor = isNight ? '#334155' : '#f1f5f9';

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 1.6;
    ref.current.position.y = position[1] + Math.cos(clock.elapsedTime * speed * 1.3) * 0.28;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.15, 24, 18]} />
        <meshStandardMaterial color={mainColor} roughness={0.95} />
      </mesh>
      <mesh position={[1.05, -0.15, 0.2]}>
        <sphereGeometry args={[0.85, 20, 16]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.95} />
      </mesh>
      <mesh position={[-1.0, -0.2, -0.1]}>
        <sphereGeometry args={[0.82, 20, 16]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.95} />
      </mesh>
      <mesh position={[0.25, 0.42, -0.2]}>
        <sphereGeometry args={[0.72, 20, 16]} />
        <meshStandardMaterial color={mainColor} roughness={0.95} />
      </mesh>
    </group>
  );
}

export function PortfolioScene({
  projects,
  sections,
  sceneArea,
  theme,
  selectedProjectId,
  selectedSectionId,
  focusPosition,
  resetSignal,
  onSelectProject,
  onSelectSection,
  onClearSelection,
}: PortfolioSceneProps) {
  const isNight = theme === 'night';
  const skyColor = isNight ? '#091124' : '#6499E9';

  return (
    <div className="h-full w-full touch-none select-none" aria-label="Escena 3D interactiva de islas flotantes">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 9.5, 16.5], fov: 45 }}
        onPointerMissed={onClearSelection}
      >
        <color attach="background" args={[skyColor]} />
        <fog attach="fog" args={[skyColor, 28, 66]} />

        {isNight && (
          <Stars radius={55} depth={35} count={1800} factor={3.2} saturation={0.1} fade speed={0.8} />
        )}

        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={isNight ? 0.65 : 1.8}
            position={[0, 10, 0]}
            scale={[20, 20, 1]}
            rotation={[Math.PI / 2, 0, 0]}
            color={isNight ? '#60a5fa' : '#ffffff'}
          />
          <Lightformer
            form="circle"
            intensity={isNight ? 0.5 : 1.2}
            position={[10, 4, 8]}
            scale={5}
            color={isNight ? '#93c5fd' : '#e0f2fe'}
          />
        </Environment>

        <ambientLight intensity={isNight ? 0.35 : 0.65} />
        <hemisphereLight
          args={[isNight ? '#60a5fa' : '#e0f2fe', isNight ? '#0f172a' : '#1e3a8a', isNight ? 0.35 : 0.5]}
        />
        <directionalLight
          position={[10, 14, 8]}
          intensity={isNight ? 0.85 : 1.5}
          color={isNight ? '#bfdbfe' : '#ffffff'}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        {CLOUDS.map((cloud, index) => (
          <DriftingCloud key={index} {...cloud} isNight={isNight} />
        ))}

        {sceneArea === 'home'
          ? sections.map((section) => (
              <SectionNode
                key={section.id}
                section={section}
                isSelected={section.id === selectedSectionId}
                onSelect={(id) => onSelectSection(id)}
              />
            ))
          : projects.map((project) => (
              <ProjectNode
                key={project.id}
                project={project}
                isSelected={project.id === selectedProjectId}
                onSelect={(id) => onSelectProject(id)}
              />
            ))}

        <CameraRig sceneArea={sceneArea} focusPosition={focusPosition} resetSignal={resetSignal} />
      </Canvas>
    </div>
  );
}
