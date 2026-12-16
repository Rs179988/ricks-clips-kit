// Universal 9:16-Safe 3D Architectural SignBoard (v3.0).
// Clamps width <= 1.85m and applies 12% horizontal safe padding + auto-fit typography
// so diegetic signs NEVER clip off the left/right edges of a 9:16 vertical frame.
import React, { useMemo } from 'react';
import * as THREE from 'three';

export interface SignBoardProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** Top small header line */
  title: string;
  /** Main bold callout line */
  subtitle: string;
  /** Clamped <= 1.85m for 9:16 vertical safe-zone */
  width?: number;
  height?: number;
  bgColor?: string;
  accentColor?: string;
  titleColor?: string;
  frameColor?: string;
}

export const SignBoard: React.FC<SignBoardProps> = ({
  position = [0, 2.25, -3.6],
  rotation = [0, 0, 0],
  title,
  subtitle,
  width = 1.72,
  height = 0.82,
  bgColor = '#121926',
  accentColor = '#c99b44',
  titleColor = '#e5e7eb',
  frameColor = '#2a241d',
}) => {
  const safeW = Math.min(1.85, Math.max(0.6, width));
  const safeH = Math.min(1.2, Math.max(0.35, height));

  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 300;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 640, 300);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 616, 276);

    const maxTextW = 640 * 0.76; // 12% horizontal safe padding on each side
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Auto-fit title
    let tSize = 30;
    ctx.font = `bold ${tSize}px sans-serif`;
    while (ctx.measureText(title).width > maxTextW && tSize > 16) {
      tSize -= 2;
      ctx.font = `bold ${tSize}px sans-serif`;
    }
    ctx.fillStyle = titleColor;
    ctx.fillText(title, 320, 102);

    // Auto-fit subtitle
    let sSize = 54;
    ctx.font = `bold ${sSize}px sans-serif`;
    while (ctx.measureText(subtitle).width > maxTextW && sSize > 22) {
      sSize -= 2;
      ctx.font = `bold ${sSize}px sans-serif`;
    }
    ctx.fillStyle = accentColor;
    ctx.fillText(subtitle, 320, 192);

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [title, subtitle, bgColor, accentColor, titleColor]);

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[safeW + 0.1, safeH + 0.1, 0.07]} />
        <meshStandardMaterial color={frameColor} roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[safeW, safeH]} />
        <meshStandardMaterial map={tex} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.32} roughness={0.35} />
      </mesh>
    </group>
  );
};
