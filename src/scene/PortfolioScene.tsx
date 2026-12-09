import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';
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

interface CloudConfig {
  position: [number, number, number];
  scale: number;
  speed: number;
}

const CLOUDS: CloudConfig[] = [
  { position: [-14, 5.5, -16], scale: 1.4, speed: 0.22 },
  { position: [12, 6.5, -18], scale: 1.7, speed: 0.16 },
  { position: [-8, -2.5, -12], scale: 1.1, speed: 0.28 },
  { position: [16, 2.0, -10], scale: 1.3, speed: 0.2 },
  { position: [-18, 3.0, 6], scale: 1.5, speed: 0.18 },
  { position: [15, -1.8, 10], scale: 1.2, speed: 0.25 },
  { position: [0, 7.5, -22], scale: 2.0, speed: 0.14 },
];

function DriftingCloud({ position, scale, speed }: CloudConfig) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 1.4;
    ref.current.position.y = position[1] + Math.cos(clock.elapsedTime * speed * 1.3) * 0.25;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} />
      </mesh>
      <mesh position={[1.1, -0.15, 0.2]}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
      </mesh>
      <mesh position={[-1.05, -0.2, -0.1]}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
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
    <div className="h-full w-full" aria-label="Escena 3D interactiva de islas flotantes">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 8.5, 13.5], fov: 45 }}
        onPointerMissed={() => onSelectProject(null)}
      >
        <color attach="background" args={['#bae6fd']} />
        <fog attach="fog" args={['#bae6fd', 22, 52]} />
        <Sky sunPosition={[10, 12, 8]} turbidity={6} rayleigh={1.2} mieCoefficient={0.005} />

        <ambientLight intensity={0.75} />
        <hemisphereLight args={['#e0f2fe', '#334155', 0.5]} />
        <directionalLight
          position={[10, 14, 8]}
          intensity={1.4}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {CLOUDS.map((cloud, index) => (
          <DriftingCloud key={index} {...cloud} />
        ))}

        {/* Central floating anchor */}
        <mesh position={[0, -0.3, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.8, 0.35, 0.65, 8]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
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
