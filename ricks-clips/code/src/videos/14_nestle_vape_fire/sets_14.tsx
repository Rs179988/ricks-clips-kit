// v5.0 Custom 3D Micro-Sets & Hero Props for 14_nestle_vape_fire
// 3 distinct enclosed color-graded worlds: FactoryFloorSet, HrRoomSet, UkTribunalSet
import React, { useMemo } from 'react';
import * as THREE from 'three';

function makeCanvasTex(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const BlankRulebookProp: React.FC<{
  position: [number, number, number];
  open?: number;
}> = ({ position, open = 1 }) => {
  const spread = 0.08 + open * 0.42;
  const pageTex = useMemo(
    () =>
      makeCanvasTex(256, 320, (ctx, w, h) => {
        ctx.fillStyle = '#fefce8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('VAPING RULE', 26, 48);
        ctx.strokeStyle = '#dc2626';
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 74, w - 48, 175);
        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('[ BLANK ]', w / 2, 168);
      }),
    [],
  );
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.025, 0]}>
        <boxGeometry args={[0.06, 0.05, 0.38]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
      </mesh>
      <group position={[-0.025, 0.03, 0]} rotation={[0, 0, spread * 0.24]}>
        <mesh castShadow position={[-0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.026, 0.38]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
        </mesh>
        <mesh position={[-0.14, 0.018, 0]}>
          <boxGeometry args={[0.25, 0.012, 0.34]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.82} />
        </mesh>
      </group>
      <group position={[0.025, 0.03, 0]} rotation={[0, 0, -spread * 0.24]}>
        <mesh castShadow position={[0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.026, 0.38]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
        </mesh>
        <mesh position={[0.14, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.25, 0.34]} />
          <meshStandardMaterial map={pageTex} roughness={0.8} />
        </mesh>
        <mesh position={[0.26, 0.024, -0.06]}>
          <boxGeometry args={[0.07, 0.008, 0.06]} />
          <meshStandardMaterial color="#facc15" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
};

// =========================================================================
// SET 1: Nestlé Staffordshire Factory Floor (Industrial Slate + Conveyor + Alarm)
// =========================================================================
export const FactoryFloorSet: React.FC<{
  frame: number;
  alarmOn?: boolean;
  beltSpeed?: number;
  showVapor?: boolean;
  showRulebookOnBelt?: boolean;
}> = ({ frame, alarmOn = false, beltSpeed = 0, showVapor = false, showRulebookOnBelt = false }) => {
  const pulse = alarmOn ? 0.8 + Math.sin(frame * 0.35) * 0.7 : 0.12;
  const doorTex = useMemo(
    () =>
      makeCanvasTex(256, 384, (ctx, w, h) => {
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(42, 62, w - 84, 118);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TOILET', w / 2, 116);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('DISABLED', w / 2, 148);
      }),
    [],
  );

  return (
    <group>
      {/* Enclosed concrete factory hall */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.85} />
      </mesh>
      {/* Yellow safety floor stripe */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.35]}>
        <planeGeometry args={[10, 0.12]} />
        <meshStandardMaterial color="#eab308" roughness={0.65} />
      </mesh>
      <mesh position={[0, 2.7, -2.9]}>
        <planeGeometry args={[12, 5.6]} />
        <meshStandardMaterial color="#475569" roughness={0.88} />
      </mesh>
      <mesh position={[-5.2, 2.7, 1.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#3f4c5e" roughness={0.9} />
      </mesh>
      <mesh position={[5.2, 2.7, 1.4]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#3f4c5e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.4, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#1e293b" roughness={0.95} />
      </mesh>

      {/* Disabled toilet door on back left */}
      <group position={[-1.45, 0, -2.78]}>
        <mesh castShadow position={[0, 1.15, 0]}>
          <boxGeometry args={[1.18, 2.30, 0.12]} />
          <meshStandardMaterial map={doorTex} roughness={0.65} />
        </mesh>
        {/* Flashing red fire alarm beacon */}
        <mesh position={[0, 2.62, 0.08]}>
          <cylinderGeometry args={[0.14, 0.16, 0.22, 16]} />
          <meshStandardMaterial color={alarmOn ? '#ef4444' : '#7f1d1d'} emissive="#ef4444" emissiveIntensity={pulse} />
        </mesh>
        {alarmOn && <pointLight position={[0, 2.55, 0.55]} color="#ef4444" intensity={pulse * 3.2} distance={7.5} />}
        {/* Subtle translucent vapor haze drifting out of door gap */}
        {showVapor &&
          [0, 1, 2].map((i) => (
            <mesh key={i} position={[0.12 + i * 0.16, 1.15 + i * 0.28 + Math.sin(frame * 0.08 + i) * 0.08, 0.22 + i * 0.06]}>
              <sphereGeometry args={[0.20 + i * 0.05, 12, 12]} />
              <meshStandardMaterial color="#e2e8f0" transparent opacity={0.32 - i * 0.06} roughness={1} />
            </mesh>
          ))}
      </group>

      {/* Stainless Steel Production Conveyor Belt */}
      <group position={[0.55, 0, -1.15]}>
        <mesh castShadow receiveShadow position={[0, 0.88, 0]}>
          <boxGeometry args={[4.4, 0.16, 0.92]} />
          <meshStandardMaterial color="#1f2937" roughness={0.55} metalness={0.45} />
        </mesh>
        {[-1.8, 0, 1.8].map((lx) => (
          <mesh key={lx} castShadow position={[lx, 0.44, 0]}>
            <boxGeometry args={[0.16, 0.88, 0.72]} />
            <meshStandardMaterial color="#64748b" metalness={0.75} roughness={0.35} />
          </mesh>
        ))}
        {/* Product cartons traveling along conveyor when beltSpeed > 0 */}
        {[-1.4, -0.4, 0.6, 1.5].map((cx, ci) => {
          const offset = beltSpeed > 0 ? ((frame * beltSpeed + ci * 1.1) % 3.6) - 1.8 : cx;
          return (
            <mesh key={ci} castShadow position={[offset, 1.09, 0]}>
              <boxGeometry args={[0.42, 0.26, 0.42]} />
              <meshStandardMaterial color={ci % 2 === 0 ? '#b45309' : '#d97706'} roughness={0.62} />
            </mesh>
          );
        })}
        {showRulebookOnBelt && <BlankRulebookProp position={[0.15, 0.96, 0.12]} open={1} />}
      </group>
    </group>
  );
};

// =========================================================================
// SET 2: Factory HR Disciplinary Office (Cool Slate + CCTV Monitor)
// =========================================================================
export const HrRoomSet: React.FC<{
  showComparatorFile?: boolean;
}> = ({ showComparatorFile = false }) => {
  const cctvTex = useMemo(
    () =>
      makeCanvasTex(512, 288, (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('● CCTV · CAM 04', 28, 46);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CORRIDOR OUTSIDE', 28, 128);
        ctx.fillText('DISABLED TOILET', 28, 174);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('OCT 2023 · ALARM', 28, 238);
      }),
    [],
  );

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.7, -2.7]}>
        <planeGeometry args={[12, 5.6]} />
        <meshStandardMaterial color="#334155" roughness={0.88} />
      </mesh>
      <mesh position={[-5.2, 2.7, 1.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#273449" roughness={0.9} />
      </mesh>
      <mesh position={[5.2, 2.7, 1.4]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#273449" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.4, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#111827" roughness={0.95} />
      </mesh>

      {/* Wall-mounted CCTV monitor */}
      <mesh position={[0, 2.45, -2.56]}>
        <boxGeometry args={[2.35, 1.38, 0.10]} />
        <meshStandardMaterial color="#090d16" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 2.45, -2.50]}>
        <planeGeometry args={[2.18, 1.22]} />
        <meshStandardMaterial map={cctvTex} emissive="#0ea5e9" emissiveMap={cctvTex} emissiveIntensity={0.42} roughness={0.25} />
      </mesh>

      {/* Conference table */}
      <mesh castShadow receiveShadow position={[0, 0.44, 0.10]}>
        <boxGeometry args={[2.15, 0.88, 0.72]} />
        <meshStandardMaterial color="#475569" roughness={0.55} />
      </mesh>
      {/* Main investigation file */}
      <mesh castShadow position={[-0.25, 0.90, 0.12]}>
        <boxGeometry args={[0.42, 0.04, 0.30]} />
        <meshStandardMaterial color="#b45309" roughness={0.72} />
      </mesh>
      {/* Comparator colleague file */}
      {showComparatorFile && (
        <mesh castShadow position={[0.35, 0.90, 0.12]}>
          <boxGeometry args={[0.42, 0.04, 0.30]} />
          <meshStandardMaterial color="#22c55e" roughness={0.72} />
        </mesh>
      )}
    </group>
  );
};

// =========================================================================
// SET 3: UK Employment Tribunal (Oxblood + Mahogany + Elevated Judge Dais)
// =========================================================================
export const UkTribunalSet: React.FC<{
  gavelDrop?: number;
  rulebookOpen?: number;
}> = ({ gavelDrop = 0, rulebookOpen = 0 }) => {
  const gavelAngle = -0.65 + gavelDrop * 0.95;
  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#3b1d1e" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.8, -2.9]}>
        <planeGeometry args={[12, 5.8]} />
        <meshStandardMaterial color="#4a1d24" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.92, -2.84]}>
        <boxGeometry args={[12, 1.84, 0.08]} />
        <meshStandardMaterial color="#3f2416" roughness={0.62} />
      </mesh>
      <mesh position={[-5.4, 2.8, 1.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.8]} />
        <meshStandardMaterial color="#3e1920" roughness={0.9} />
      </mesh>
      <mesh position={[5.4, 2.8, 1.4]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.8]} />
        <meshStandardMaterial color="#3e1920" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.6, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#2a1618" roughness={0.95} />
      </mesh>

      {/* Brass crest frame */}
      <mesh position={[0, 3.35, -2.78]}>
        <boxGeometry args={[1.38, 0.92, 0.08]} />
        <meshStandardMaterial color="#c9a14a" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, 3.35, -2.72]}>
        <planeGeometry args={[1.20, 0.74]} />
        <meshStandardMaterial color="#1f2937" roughness={0.65} />
      </mesh>

      {/* Elevated Judge dais (Judge stands at y=0.56 cleanly above bench!) */}
      <mesh castShadow receiveShadow position={[0, 0.28, -1.35]}>
        <boxGeometry args={[3.4, 0.56, 1.55]} />
        <meshStandardMaterial color="#3f2416" roughness={0.62} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.02, -0.78]}>
        <boxGeometry args={[3.2, 0.92, 0.54]} />
        <meshStandardMaterial color="#5c331c" roughness={0.55} />
      </mesh>

      {/* Sounding block + animated oak gavel */}
      <mesh castShadow position={[0.52, 1.50, -0.74]}>
        <cylinderGeometry args={[0.12, 0.14, 0.05, 18]} />
        <meshStandardMaterial color="#b45309" metalness={0.55} roughness={0.3} />
      </mesh>
      <group position={[0.72, 1.62, -0.74]} rotation={[0, 0, gavelAngle]}>
        <mesh castShadow position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.022, 0.28, 10]} />
          <meshStandardMaterial color="#78350f" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[-0.26, 0, 0]}>
          <cylinderGeometry args={[0.052, 0.052, 0.14, 12]} />
          <meshStandardMaterial color="#451a03" roughness={0.42} />
        </mesh>
      </group>

      {/* Central tribunal evidence desk holding BlankRulebookProp */}
      <mesh castShadow receiveShadow position={[0, 0.46, 0.10]}>
        <boxGeometry args={[1.95, 0.92, 0.62]} />
        <meshStandardMaterial color="#52331d" roughness={0.58} />
      </mesh>
      <BlankRulebookProp position={[0.0, 0.92, 0.12]} open={rulebookOpen} />
    </group>
  );
};
