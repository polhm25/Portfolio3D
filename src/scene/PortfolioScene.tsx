import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import { CameraRig } from './CameraRig';
import { CentralHubIsland } from './IslandModels';
import { ProjectNode } from './ProjectNode';

interface PortfolioSceneProps {
  projects: Project[];
  selectedId: string | null;
  selectedProject: Project | null;
  resetSignal: number;
  onSelectProject: (id: string | null) => void;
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

function DriftingCloud({ position, scale, speed }: CloudConfig) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 1.6;
    ref.current.position.y = position[1] + Math.cos(clock.elapsedTime * speed * 1.3) * 0.28;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.15, 24, 18]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
      <mesh position={[1.05, -0.15, 0.2]}>
        <sphereGeometry args={[0.85, 20, 16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} />
      </mesh>
      <mesh position={[-1.0, -0.2, -0.1]}>
        <sphereGeometry args={[0.82, 20, 16]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
      </mesh>
      <mesh position={[0.25, 0.42, -0.2]}>
        <sphereGeometry args={[0.72, 20, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
    </group>
  );
}

export function PortfolioScene({
  projects,
  selectedId,
  selectedProject,
  resetSignal,
  onSelectProject,
}: PortfolioSceneProps) {
  return (
    <div className="h-full w-full touch-none select-none" aria-label="Escena 3D interactiva de islas flotantes">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 8.5, 13.5], fov: 45 }}
        onPointerMissed={() => onSelectProject(null)}
      >
        <color attach="background" args={['#6499E9']} />
        <fog attach="fog" args={['#6499E9', 26, 64]} />

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={1.8} position={[0, 10, 0]} scale={[20, 20, 1]} rotation={[Math.PI / 2, 0, 0]} />
          <Lightformer form="circle" intensity={1.2} position={[10, 4, 8]} scale={5} color="#e0f2fe" />
        </Environment>

        <ambientLight intensity={0.65} />
        <hemisphereLight args={['#e0f2fe', '#1e3a8a', 0.5]} />
        <directionalLight
          position={[10, 14, 8]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        {CLOUDS.map((cloud, index) => (
          <DriftingCloud key={index} {...cloud} />
        ))}

        <CentralHubIsland />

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
