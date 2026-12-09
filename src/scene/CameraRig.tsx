import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

import type { SceneArea } from '../state/usePortfolioState';

interface CameraRigProps {
  sceneArea: SceneArea;
  focusPosition: [number, number, number] | null;
  resetSignal: number;
}

const OVERVIEW_POS = new THREE.Vector3(0, 9.5, 16.5);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

export function CameraRig({ sceneArea, focusPosition, resetSignal }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();
  const desiredPos = useRef(OVERVIEW_POS.clone());
  const desiredTarget = useRef(OVERVIEW_TARGET.clone());
  const isTransitioning = useRef(false);
  const initialized = useRef(false);
  const prevArea = useRef<SceneArea>(sceneArea);

  const aspect = size.height > 0 ? size.width / size.height : 1;
  const distanceFactor = aspect < 1.1 ? Math.min(1.85, 1.1 / Math.max(aspect, 0.55)) : 1;
  const maxDistance = Math.round(28 * distanceFactor);

  useEffect(() => {
    if (prevArea.current !== sceneArea) {
      prevArea.current = sceneArea;
      // Start slightly closer/angled so switching areas glides like a flight
      camera.position.set(
        (sceneArea === 'projects' ? 3.2 : -2.6) * distanceFactor,
        5.2 * distanceFactor,
        10.5 * distanceFactor
      );
      if (controlsRef.current) {
        controlsRef.current.target.set(0, -0.5, 0);
      }
    }
    if (focusPosition) {
      const [x, y, z] = focusPosition;
      const focusFactor = 1 + (distanceFactor - 1) * 0.45;
      desiredTarget.current.set(x, y + 0.6, z);
      desiredPos.current.set(x, y + 4.2 * focusFactor, z + 6.4 * focusFactor);
    } else {
      desiredTarget.current.copy(OVERVIEW_TARGET);
      desiredPos.current.copy(OVERVIEW_POS).multiplyScalar(distanceFactor);
    }

    if (!initialized.current) {
      initialized.current = true;
      if (!focusPosition && distanceFactor > 1) {
        camera.position.copy(desiredPos.current);
      }
    }

    isTransitioning.current = true;
  }, [sceneArea, focusPosition, resetSignal, camera, distanceFactor]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    camera.position.lerp(desiredPos.current, 1 - Math.exp(-2.4 * delta));
    controlsRef.current.target.lerp(desiredTarget.current, 1 - Math.exp(-3.0 * delta));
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
      maxDistance={maxDistance}
      minPolarAngle={0}
      maxPolarAngle={Math.PI}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}
