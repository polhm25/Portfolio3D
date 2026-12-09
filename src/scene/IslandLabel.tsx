import { useEffect, useMemo } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

interface IslandLabelProps {
  text: string;
  position?: [number, number, number];
  isSelected?: boolean;
  onClick?: () => void;
}

export function IslandLabel({
  text,
  position = [0, 1.95, 0],
  isSelected = false,
  onClick,
}: IslandLabelProps) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 112;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Measure text to size pill cleanly
      ctx.font = '600 40px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const metrics = ctx.measureText(text);
      const pillWidth = Math.min(488, Math.max(180, metrics.width + 76));
      const pillHeight = 76;
      const x = (canvas.width - pillWidth) / 2;
      const y = (canvas.height - pillHeight) / 2;
      const radius = pillHeight / 2;

      // Pill background
      ctx.beginPath();
      ctx.roundRect(x, y, pillWidth, pillHeight, radius);
      ctx.fillStyle = isSelected ? 'rgba(15, 23, 42, 0.96)' : 'rgba(15, 23, 42, 0.88)';
      ctx.fill();

      // Pill border
      ctx.lineWidth = isSelected ? 4 : 2.5;
      ctx.strokeStyle = isSelected ? '#38bdf8' : '#475569';
      ctx.stroke();

      // Label text
      ctx.fillStyle = isSelected ? '#ffffff' : '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [text, isSelected]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    if (!onClick) return;
    event.stopPropagation();
    onClick();
  };

  return (
    <sprite position={position} scale={[2.6, 0.57, 1]} onClick={handleClick}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}
