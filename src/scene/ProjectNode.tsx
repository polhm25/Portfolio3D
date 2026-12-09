import { useEffect, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Project, ProjectKind } from '../data/projects';

interface ProjectNodeProps {
  project: Project;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function ProjectGeometry({ kind, color, active }: { kind: ProjectKind; color: string; active: boolean }) {
  const emissiveIntensity = active ? 0.55 : 0.18;

  switch (kind) {
    case 'tower':
      return (
        <group position={[0, 0.9, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.45, 0.65, 1.5, 6]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissiveIntensity} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.95, 0]} castShadow>
            <octahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial color="#e2e8f0" emissive={color} emissiveIntensity={active ? 0.9 : 0.35} />
          </mesh>
        </group>
      );
    case 'court':
      return (
        <group position={[0, 0.35, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.22, 1.05]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissiveIntensity} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.06, 0.25, 1.02]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      );
    case 'arena':
      return (
        <group position={[0, 0.55, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.45, 0.65, 1.15]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissiveIntensity} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.55, 0.72, 0.38, 4]} />
            <meshStandardMaterial color="#1e293b" roughness={0.5} />
          </mesh>
        </group>
      );
    case 'hub':
      return (
        <group position={[0, 0.75, 0]}>
          <mesh castShadow receiveShadow>
            <dodecahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissiveIntensity} roughness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.92, 0.05, 8, 28]} />
            <meshStandardMaterial color="#e2e8f0" emissive={color} emissiveIntensity={active ? 0.8 : 0.25} />
          </mesh>
        </group>
      );
  }
}

export function ProjectNode({ project, isSelected, onSelect }: ProjectNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const active = isSelected || hovered;

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  const floatPhase = project.position[0] * 0.7 + project.position[2] * 0.5;

  useFrame(({ clock }, delta) => {
    if (groupRef.current) {
      const hoverLift = isSelected ? 0.35 : hovered ? 0.2 : 0;
      const bobOffset = Math.sin(clock.elapsedTime * 1.2 + floatPhase) * 0.14;
      const targetY = hoverLift + bobOffset;
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        targetY,
        6,
        delta
      );
    }
    if (ringRef.current) {
      const targetScale = isSelected ? 1.25 : hovered ? 1.12 : 1;
      const nextScale = THREE.MathUtils.damp(ringRef.current.scale.x, targetScale, 8, delta);
      ringRef.current.scale.set(nextScale, nextScale, 1);
    }
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(false);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(project.id);
  };

  return (
    <group position={project.position}>
      <group
        ref={groupRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Base platform / floating island */}
        <mesh position={[0, 0, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.45, 1.25, 0.36, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.58, 0]} castShadow>
          <coneGeometry args={[1.22, 0.85, 7]} />
          <meshStandardMaterial color="#334155" roughness={0.9} />
        </mesh>

        {/* Status ring */}
        <mesh ref={ringRef} position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.18, 1.34, 32]} />
          <meshBasicMaterial
            color={project.color}
            transparent
            opacity={active ? 0.95 : 0.35}
          />
        </mesh>

        <ProjectGeometry kind={project.kind} color={project.color} active={active} />

        <Html position={[0, 2.35, 0]} center distanceFactor={12}>
          <button
            type="button"
            onClick={() => onSelect(project.id)}
            className={`whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium shadow-md transition ${
              isSelected
                ? 'border-sky-400 bg-slate-900/95 text-white'
                : 'border-slate-700 bg-slate-900/80 text-slate-200 hover:border-slate-500'
            }`}
          >
            {project.title}
          </button>
        </Html>
      </group>
    </group>
  );
}
