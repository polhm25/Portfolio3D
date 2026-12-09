import { useEffect, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import { IslandBase, ProjectModel } from './IslandModels';

interface ProjectNodeProps {
  project: Project;
  isSelected: boolean;
  onSelect: (id: string) => void;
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
      const targetScale = isSelected ? 1.15 : hovered ? 1.07 : 1;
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
        <IslandBase accentColor={project.color} />

        {/* Interactive selection halo */}
        <mesh ref={ringRef} position={[0, 0.23, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.54, 1.66, 48]} />
          <meshBasicMaterial
            color={project.color}
            transparent
            opacity={active ? 0.9 : 0.25}
          />
        </mesh>

        <ProjectModel kind={project.kind} active={active} />

        <Html position={[0, 1.75, 0]} center>
          <button
            type="button"
            onClick={() => onSelect(project.id)}
            className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium shadow-md transition ${
              isSelected
                ? 'border-sky-400 bg-slate-900/95 text-white'
                : 'border-slate-700 bg-slate-900/85 text-slate-200 hover:border-slate-500'
            }`}
          >
            {project.title}
          </button>
        </Html>
      </group>
    </group>
  );
}
