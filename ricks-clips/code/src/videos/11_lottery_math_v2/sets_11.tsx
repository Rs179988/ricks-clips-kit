// v4.2 Dressed 360° Micro-Sets for 11_lottery_math_v2 (Built on reusable world360 KineticProps)
import React, { useMemo } from 'react';
import * as THREE from 'three';

function makeTex(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function fitText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, maxSz: number, minSz = 18) {
  let sz = maxSz;
  ctx.font = `900 ${sz}px sans-serif`;
  while (ctx.measureText(text).width > maxW && sz > minSz) {
    sz -= 2;
    ctx.font = `900 ${sz}px sans-serif`;
  }
  ctx.fillText(text, x, y, maxW);
}

export const EnclosedRoom: React.FC<{
  floorColor: string;
  wallColor: string;
  trimColor: string;
  ceilingColor?: string;
}> = ({ floorColor, wallColor, trimColor, ceilingColor = '#f8fafc' }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[12, 14]} />
      <meshStandardMaterial color={floorColor} roughness={0.82} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.4, 0]}>
      <planeGeometry args={[12, 14]} />
      <meshStandardMaterial color={ceilingColor} roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.2, -3.6]} receiveShadow>
      <boxGeometry args={[12, 4.4, 0.2]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.2, 6.8]}>
      <boxGeometry args={[12, 4.4, 0.2]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[-5.2, 2.2, 1.6]} receiveShadow>
      <boxGeometry args={[0.2, 4.4, 14]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[5.2, 2.2, 1.6]} receiveShadow>
      <boxGeometry args={[0.2, 4.4, 14]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[0, 0.10, -3.48]}>
      <boxGeometry args={[10.4, 0.20, 0.06]} />
      <meshStandardMaterial color={trimColor} roughness={0.6} />
    </mesh>
  </group>
);

export const MathChalkboard3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => {
  const tex = useMemo(
    () =>
      makeTex(512, 360, (ctx, w, h) => {
        ctx.fillStyle = '#064e3b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 18;
        ctx.strokeRect(9, 9, w - 18, h - 18);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        fitText(ctx, '6TH GRADE MATH', w / 2, 72, w - 70, 42);
        ctx.fillStyle = '#ffffff';
        fitText(ctx, '$1 TICKET = $1.12 VALUE', w / 2, 168, w - 60, 38);
        ctx.fillStyle = '#4ade80';
        fitText(ctx, '+12% GUARANTEED EDGE', w / 2, 266, w - 60, 38);
      }),
    []
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.45, 1.0, 0.08]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.044]}>
        <planeGeometry args={[1.40, 0.96]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const DressedInvestigatorOfficeSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#334155" wallColor="#e2e8f0" trimColor="#1e293b" ceilingColor="#f8fafc" />
    {/* Tall grey metal filing cabinets on back wall */}
    {[-1.55, 1.55].map((cx, i) => (
      <group key={i} position={[cx, 1.05, -2.9]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.78, 2.1, 0.65]} />
          <meshStandardMaterial color="#64748b" roughness={0.55} />
        </mesh>
        {[0.55, 0.0, -0.55].map((dy, j) => (
          <mesh key={j} position={[0, dy, 0.34]}>
            <boxGeometry args={[0.24, 0.06, 0.04]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>
    ))}
    {/* Framed State Audit Seal Plaque */}
    <mesh position={[0, 2.35, -3.45]}>
      <boxGeometry args={[1.5, 0.9, 0.06]} />
      <meshStandardMaterial color="#1e293b" roughness={0.5} />
    </mesh>
    <mesh position={[0, 2.35, -3.40]}>
      <planeGeometry args={[1.32, 0.72]} />
      <meshBasicMaterial color="#cbd5e1" />
    </mesh>
  </group>
);

export const DressedCorporateHqSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#1e293b" wallColor="#0f172a" trimColor="#38bdf8" ceilingColor="#1e293b" />
    {/* Tall illuminated glass-panel columns flanking payout engine */}
    {[-1.95, 1.95].map((px, i) => (
      <mesh key={i} position={[px, 2.1, -2.4]} castShadow>
        <boxGeometry args={[0.55, 4.2, 0.55]} />
        <meshStandardMaterial color="#334155" metalness={0.35} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

export const DressedKitchenSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#e7d7c1" wallColor="#fef3c7" trimColor="#92400e" ceilingColor="#fffbeb" />
    {/* Back Kitchen Counter & Cabinets + Window */}
    <mesh position={[-1.4, 0.45, -2.95]} castShadow>
      <boxGeometry args={[2.2, 0.90, 0.72]} />
      <meshStandardMaterial color="#92400e" roughness={0.65} />
    </mesh>
    <mesh position={[-1.4, 0.92, -2.95]}>
      <boxGeometry args={[2.28, 0.05, 0.78]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.35} />
    </mesh>
    {/* Lit Kettle on back counter */}
    <mesh position={[-1.6, 1.08, -2.95]} castShadow>
      <cylinderGeometry args={[0.12, 0.15, 0.24, 14]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.25} />
    </mesh>
    {/* Kitchen Window with soft sky glow */}
    <mesh position={[-1.2, 2.05, -3.45]}>
      <boxGeometry args={[1.35, 1.15, 0.08]} />
      <meshStandardMaterial color="#bae6fd" emissive="#7dd3fc" emissiveIntensity={0.45} />
    </mesh>
  </group>
);

export const DressedHomeChillSet: React.FC<{
  children?: React.ReactNode;
}> = ({ children }) => (
  <group>
    <EnclosedRoom floorColor="#d6d3d1" wallColor="#fef3c7" trimColor="#92400e" ceilingColor="#fffbeb" />
    {/* Living room framed artwork & floor lamp */}
    <mesh position={[-1.75, 1.2, -1.8]} castShadow>
      <cylinderGeometry args={[0.04, 0.05, 2.4, 10]} />
      <meshStandardMaterial color="#78350f" />
    </mesh>
    <mesh position={[-1.75, 2.38, -1.8]}>
      <cylinderGeometry args={[0.24, 0.34, 0.38, 16]} />
      <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={0.75} />
    </mesh>
    {/* Warm rug */}
    <mesh position={[0, 0.005, 0.38]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[3.8, 2.6]} />
      <meshStandardMaterial color="#b45309" roughness={0.95} />
    </mesh>
    {/* Sofa aligned for pelvisY=0.58 sit_celebrate_cash / recline_chill */}
    <mesh position={[0, 0.24, 0.12]} castShadow receiveShadow>
      <boxGeometry args={[2.15, 0.46, 0.90]} />
      <meshStandardMaterial color="#0f766e" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.68, -0.24]} castShadow>
      <boxGeometry args={[2.15, 0.64, 0.20]} />
      <meshStandardMaterial color="#115e59" roughness={0.8} />
    </mesh>
    {/* Coffee table */}
    <mesh position={[0.45, 0.34, 0.98]} castShadow receiveShadow>
      <boxGeometry args={[1.65, 0.07, 0.72]} />
      <meshStandardMaterial color="#78350f" roughness={0.5} />
    </mesh>
    {children}
  </group>
);
