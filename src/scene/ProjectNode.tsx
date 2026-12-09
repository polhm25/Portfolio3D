import { useEffect, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import { IslandLabel } from './IslandLabel';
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
        3.2,
        delta
      );
      const nextGroupScale = THREE.MathUtils.damp(groupRef.current.scale.x, 1, 3.2, delta);
      groupRef.current.scale.setScalar(nextGroupScale);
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
        position={[0, -1.4, 0]}
        scale={0.45}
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

        <IslandLabel
          text={project.title}
          position={[0, 1.85, 0]}
          isSelected={isSelected}
          onClick={() => onSelect(project.id)}
        />
      </group>
    </group>
  );
}
