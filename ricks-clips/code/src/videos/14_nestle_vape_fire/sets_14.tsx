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

export const RulebookProp: React.FC<{
  position: [number, number, number];
  open?: number;
}> = ({ position, open = 0 }) => {
  const spread = 0.08 + open * 0.48;
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.025, 0]}>
        <boxGeometry args={[0.06, 0.05, 0.38]} />
        <meshStandardMaterial color="#7f1d1d" roughness={0.55} />
      </mesh>
      <group position={[-0.025, 0.03, 0]} rotation={[0, 0, spread * 0.25]}>
        <mesh castShadow position={[-0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.028, 0.38]} />
          <meshStandardMaterial color="#7f1d1d" roughness={0.55} />
        </mesh>
        <mesh position={[-0.14, 0.018, 0]}>
          <boxGeometry args={[0.25, 0.012, 0.34]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.82} />
        </mesh>
      </group>
      <group position={[0.025, 0.03, 0]} rotation={[0, 0, -spread * 0.25]}>
        <mesh castShadow position={[0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.028, 0.38]} />
          <meshStandardMaterial color="#7f1d1d" roughness={0.55} />
        </mesh>
        <mesh position={[0.14, 0.018, 0]}>
          <boxGeometry args={[0.25, 0.012, 0.34]} />
          <meshStandardMaterial color="#fefce8" roughness={0.82} />
        </mesh>
        {/* Bright yellow tab marking the MISSING gross-misconduct clause */}
        <mesh position={[0.26, 0.022, -0.04]}>
          <boxGeometry args={[0.075, 0.01, 0.07]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

// =========================================================================
// SET 1: Nestlé Staffordshire Industrial Factory Floor
// =========================================================================
export const FactoryFloorSet: React.FC<{
  frame: number;
  alarmActive?: boolean;
  beltRunning?: boolean;
  showVapor?: boolean;
  showRulebook?: boolean;
}> = ({ frame, alarmActive = false, beltRunning = false, showVapor = false, showRulebook = false }) => {
  const strobe = alarmActive ? (Math.sin(frame * 0.42) > 0 ? 2.8 : 0.4) : 0.12;
  const boxOffset = beltRunning ? ((frame * 0.018) % 2.4) - 1.2 : 0;

  const doorTex = useMemo(
    () =>
      makeCanvasTex(256, 384, (ctx, w, h) => {
        ctx.fillStyle = '#1e3a5f';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DISABLED', w / 2, 130);
        ctx.fillText('TOILET', w / 2, 178);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(46, 224, w - 92, 46);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('NO VAPING', w / 2, 255);
      }),
    [],
  );

  return (
    <group>
      {/* Enclosed concrete industrial shell */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.7, -2.9]}>
        <planeGeometry args={[12, 5.6]} />
        <meshStandardMaterial color="#1f2937" roughness={0.86} />
      </mesh>
      <mesh position={[-5.2, 2.7, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#273244" roughness={0.9} />
      </mesh>
      <mesh position={[5.2, 2.7, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#273244" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.4, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#111827" roughness={0.95} />
      </mesh>

      {/* Yellow industrial safety floor stripe */}
      <mesh position={[0, 0.015, 0.95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.4, 0.14]} />
        <meshStandardMaterial color="#facc15" roughness={0.65} />
      </mesh>

      {/* Disabled Toilet Door on left back wall */}
      <group position={[-1.65, 1.12, -2.74]}>
        <mesh castShadow>
          <boxGeometry args={[1.18, 2.24, 0.12]} />
          <meshStandardMaterial map={doorTex} roughness={0.55} />
        </mesh>
        {/* Flashing Red Fire Alarm Beacon above door */}
        <mesh position={[0, 1.42, 0.16]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={strobe} />
        </mesh>
        {alarmActive && <pointLight position={[0, 1.35, 0.65]} color="#ef4444" intensity={strobe * 1.9} distance={7} />}
        {/* Subtle translucent vapor puff near top crack */}
        {showVapor && (
          <group position={[0.15, 0.65 + (frame % 40) * 0.008, 0.35]}>
            <mesh>
              <sphereGeometry args={[0.26, 14, 14]} />
              <meshStandardMaterial color="#e2e8f0" transparent opacity={0.34} roughness={1} />
            </mesh>
            <mesh position={[0.22, 0.18, 0.08]}>
              <sphereGeometry args={[0.19, 12, 12]} />
              <meshStandardMaterial color="#cbd5e1" transparent opacity={0.26} roughness={1} />
            </mesh>
          </group>
        )}
      </group>

      {/* Brushed Stainless Steel Conveyor Belt */}
      <group position={[0.45, 0, -0.55]}>
        <mesh castShadow receiveShadow position={[0, 0.72, 0]}>
          <boxGeometry args={[3.4, 0.18, 0.86]} />
          <meshStandardMaterial color="#64748b" metalness={0.72} roughness={0.35} />
        </mesh>
        <mesh receiveShadow position={[0, 0.82, 0]}>
          <boxGeometry args={[3.32, 0.04, 0.68]} />
          <meshStandardMaterial color="#18181b" roughness={0.85} />
        </mesh>
        {[-1.3, 0, 1.3].map((lx) => (
          <mesh key={lx} castShadow position={[lx, 0.36, 0]}>
            <boxGeometry args={[0.14, 0.72, 0.72]} />
            <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.4} />
          </mesh>
        ))}
        {/* Product cartons sitting / gliding on conveyor */}
        {[-0.8, 0.25, 1.15].map((bx, i) => (
          <mesh key={i} castShadow position={[((bx + boxOffset + 1.5) % 3.0) - 1.5, 0.99, 0]}>
            <boxGeometry args={[0.42, 0.30, 0.42]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#b45309' : '#92400e'} roughness={0.7} />
          </mesh>
        ))}
        {showRulebook && <RulebookProp position={[0.05, 0.85, 0.12]} open={1} />}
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
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(46, 44, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('REC · CAM 04', 72, 54);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CORRIDOR CCTV', w / 2, h / 2 + 12);
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('OCT 2023 · TOILET DOOR', w / 2, h / 2 + 64);
      }),
    [],
  );

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.7, -2.9]}>
        <planeGeometry args={[12, 5.6]} />
        <meshStandardMaterial color="#1f2937" roughness={0.88} />
      </mesh>
      <mesh position={[-5.2, 2.7, 1.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#273244" roughness={0.9} />
      </mesh>
      <mesh position={[5.2, 2.7, 1.4]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.6]} />
        <meshStandardMaterial color="#273244" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.4, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#0f172a" roughness={0.95} />
      </mesh>

      {/* Wall CCTV Monitor */}
      <mesh position={[0, 2.75, -2.74]}>
        <boxGeometry args={[2.35, 1.38, 0.10]} />
        <meshStandardMaterial color="#090d16" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 2.75, -2.68]}>
        <planeGeometry args={[2.16, 1.22]} />
        <meshStandardMaterial map={cctvTex} emissive="#38bdf8" emissiveMap={cctvTex} emissiveIntensity={0.35} roughness={0.25} />
      </mesh>

      {/* Conference Table */}
      <mesh castShadow receiveShadow position={[0, 0.45, 0.10]}>
        <boxGeometry args={[2.15, 0.90, 0.85]} />
        <meshStandardMaterial color="#475569" roughness={0.55} />
      </mesh>
      <mesh castShadow position={[-0.42, 0.92, 0.15]}>
        <boxGeometry args={[0.42, 0.04, 0.30]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.7} />
      </mesh>
      {showComparatorFile && (
        <mesh castShadow position={[0.42, 0.93, 0.18]} rotation={[0, -0.22, 0]}>
          <boxGeometry args={[0.44, 0.045, 0.32]} />
          <meshStandardMaterial color="#ef4444" roughness={0.65} />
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
        <meshStandardMaterial color="#3b261d" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.8, -2.9]}>
        <planeGeometry args={[12, 5.8]} />
        <meshStandardMaterial color="#4a1d24" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.92, -2.84]}>
        <boxGeometry args={[12, 1.84, 0.08]} />
        <meshStandardMaterial color="#3f2818" roughness={0.62} />
      </mesh>
      <mesh position={[-5.4, 2.8, 1.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.8]} />
        <meshStandardMaterial color="#3d171d" roughness={0.9} />
      </mesh>
      <mesh position={[5.4, 2.8, 1.4]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.8]} />
        <meshStandardMaterial color="#3d171d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.6, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.95} />
      </mesh>

      {/* Brass Tribunal Crest */}
      <group position={[0, 3.35, -2.76]}>
        <mesh castShadow>
          <boxGeometry args={[1.45, 0.95, 0.08]} />
          <meshStandardMaterial color="#2c1810" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <cylinderGeometry args={[0.26, 0.26, 0.04, 24]} />
          <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* Elevated Judge Dais (y = 0.56 so Judge stands cleanly visible above bench!) */}
      <mesh castShadow receiveShadow position={[0, 0.28, -1.35]}>
        <boxGeometry args={[3.4, 0.56, 1.55]} />
        <meshStandardMaterial color="#3f2818" roughness={0.62} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.02, -0.78]}>
        <boxGeometry args={[3.2, 0.92, 0.54]} />
        <meshStandardMaterial color="#5c3a21" roughness={0.55} />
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

      {/* Central Policy Desk holding Rulebook */}
      <mesh castShadow receiveShadow position={[0, 0.46, 0.10]}>
        <boxGeometry args={[1.95, 0.92, 0.62]} />
        <meshStandardMaterial color="#52331d" roughness={0.58} />
      </mesh>
      <RulebookProp position={[0.0, 0.92, 0.12]} open={rulebookOpen} />
    </group>
  );
};
