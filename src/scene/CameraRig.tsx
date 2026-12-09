import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { Project } from '../data/projects';

interface CameraRigProps {
  selectedProject: Project | null;
  resetSignal: number;
}

const OVERVIEW_POS = new THREE.Vector3(0, 8.5, 13.5);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

export function CameraRig({ selectedProject, resetSignal }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const desiredPos = useRef(OVERVIEW_POS.clone());
  const desiredTarget = useRef(OVERVIEW_TARGET.clone());
  const isTransitioning = useRef(false);

  useEffect(() => {
    if (selectedProject) {
      const [x, y, z] = selectedProject.position;
      desiredTarget.current.set(x, y + 0.6, z);
      desiredPos.current.set(x, y + 4.2, z + 6.4);
    } else {
      desiredTarget.current.copy(OVERVIEW_TARGET);
      desiredPos.current.copy(OVERVIEW_POS);
    }
    isTransitioning.current = true;
  }, [selectedProject, resetSignal]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    camera.position.lerp(desiredPos.current, 1 - Math.exp(-5 * delta));
    controlsRef.current.target.lerp(desiredTarget.current, 1 - Math.exp(-6 * delta));
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.05 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.05
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableRotate
      enableZoom
      enablePan
      keyEvents
      enableDamping
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={26}
      minPolarAngle={0}
      maxPolarAngle={Math.PI}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}
