// v4.0 360° Enclosed Micro-Sets & Storyboard-Faithful 3D Props for 10_lottery_math
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { StampBadge3D, WoodenSign3D } from '../../engine/world360/StoryCard3D';

function makeTex(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const CashStack3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.28, 0.08, 0.14]} />
      <meshStandardMaterial color="#16a34a" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[0.07, 0.084, 0.144]} />
      <meshStandardMaterial color="#fef08a" roughness={0.4} />
    </mesh>
    <mesh position={[0.02, 0.122, 0.01]} rotation={[0, 0.16, 0]} castShadow>
      <boxGeometry args={[0.28, 0.08, 0.14]} />
      <meshStandardMaterial color="#22c55e" roughness={0.6} />
    </mesh>
    <mesh position={[0.02, 0.122, 0.01]} rotation={[0, 0.16, 0]}>
      <boxGeometry args={[0.07, 0.084, 0.144]} />
      <meshStandardMaterial color="#fef08a" roughness={0.4} />
    </mesh>
  </group>
);

export const TicketStack3D: React.FC<{
  position: [number, number, number];
  height?: number;
  scale?: number;
}> = ({ position, height = 0.24, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeTex(256, 160, (ctx, w, h) => {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(0, 0, w, 42);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LOTTERY', w / 2, 30);
        ctx.fillStyle = '#dc2626';
        [52, 108, 164, 212].forEach((x) => {
          ctx.beginPath();
          ctx.arc(x, 100, 18, 0, Math.PI * 2);
          ctx.fill();
        });
      }),
    []
  );
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.42, height, 0.28]} />
        <meshStandardMaterial color="#fde68a" roughness={0.75} />
      </mesh>
      <mesh position={[0, height + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.40, 0.26]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const WinnerBoard3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  header: string;
  amount: string;
  sub: string;
  scale?: number;
}> = ({ position, rotation = [0, 0, 0], header, amount, sub, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeTex(560, 320, (ctx, w, h) => {
        roundRect(ctx, 10, 10, w - 20, h - 20, 22);
        ctx.fillStyle = '#fffbeb';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#dc2626';
        ctx.stroke();

        ctx.fillStyle = '#991b1b';
        ctx.textAlign = 'center';
        ctx.font = '900 38px sans-serif';
        ctx.fillText(header, w / 2, 70);

        ctx.fillStyle = '#dc2626';
        ctx.font = '900 68px sans-serif';
        ctx.fillText(amount, w / 2, 165);

        ctx.fillStyle = '#1e293b';
        ctx.font = '900 40px sans-serif';
        ctx.fillText(sub, w / 2, 245);
      }),
    [header, amount, sub]
  );
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.55, 0.88, 0.05]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[1.55, 0.88]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const BrochureProp3D: React.FC = () => {
  const tex = useMemo(
    () =>
      makeTex(256, 320, (ctx, w, h) => {
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#facc15';
        ctx.textAlign = 'center';
        ctx.font = '900 44px sans-serif';
        ctx.fillText('NEW', w / 2, 90);
        ctx.fillText('LOTTERY!', w / 2, 148);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(84, 240, 28, 0, Math.PI * 2);
        ctx.arc(172, 240, 28, 0, Math.PI * 2);
        ctx.fill();
      }),
    []
  );
  return (
    <group position={[0, 0.08, 0.12]} rotation={[-0.35, 0.15, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.36, 0.44, 0.025]} />
        <meshStandardMaterial color="#1e40af" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.015]}>
        <planeGeometry args={[0.36, 0.44]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const LotteryRulesPaper3D: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeTex(560, 620, (ctx, w, h) => {
        roundRect(ctx, 12, 12, w - 24, h - 24, 22);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#94a3b8';
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.font = '900 48px sans-serif';
        ctx.fillText('LOTTERY RULES', w / 2, 95);

        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(48, 125, w - 96, 6);

        ctx.fillStyle = '#1e293b';
        ctx.font = '700 32px sans-serif';
        ctx.fillText('• Jackpot starts low', w / 2, 195);
        ctx.fillText('• When it reaches', w / 2, 265);

        roundRect(ctx, 64, 295, w - 128, 92, 16);
        ctx.fillStyle = '#fef08a';
        ctx.fill();
        ctx.fillStyle = '#b91c1c';
        ctx.font = '900 54px sans-serif';
        ctx.fillText('$5,000,000...', w / 2, 358);

        ctx.fillStyle = '#1e293b';
        ctx.font = '700 30px sans-serif';
        ctx.fillText('• Prize is shared among', w / 2, 455);
        ctx.fillText('lower tiers!', w / 2, 505);
      }),
    []
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.45, 1.6, 0.04]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.024]}>
        <planeGeometry args={[1.45, 1.6]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const MathChalkboard3D: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeTex(640, 440, (ctx, w, h) => {
        roundRect(ctx, 10, 10, w - 20, h - 20, 18);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#92400e';
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#facc15';
        ctx.font = '900 44px sans-serif';
        ctx.fillText('Ticket Price = $1', w / 2, 115);

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 46px sans-serif';
        ctx.fillText('Expected Value = $1.12', w / 2, 225);

        ctx.fillStyle = '#4ade80';
        ctx.font = '900 46px sans-serif';
        ctx.fillText('Profit = 12c / ticket', w / 2, 335);
      }),
    []
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.85, 1.28, 0.08]} />
        <meshStandardMaterial color="#78350f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.80, 1.24]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const WinComparisonBoard3D: React.FC<{
  position: [number, number, number];
  spent: string;
  won: string;
  scale?: number;
}> = ({ position, spent, won, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeTex(620, 260, (ctx, w, h) => {
        roundRect(ctx, 8, 8, w - 16, h - 16, 20);
        ctx.fillStyle = '#f8fafc';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#cbd5e1';
        ctx.stroke();

        // Left blue box
        roundRect(ctx, 28, 30, 240, 200, 16);
        ctx.fillStyle = '#1d4ed8';
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = '800 32px sans-serif';
        ctx.fillText('Tickets', 148, 88);
        ctx.font = '900 50px sans-serif';
        ctx.fillText(spent, 148, 170);

        // Arrow
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 56px sans-serif';
        ctx.fillText('->', 310, 145);

        // Right green box
        roundRect(ctx, 352, 30, 240, 200, 16);
        ctx.fillStyle = '#16a34a';
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 32px sans-serif';
        ctx.fillText('Won', 472, 88);
        ctx.font = '900 48px sans-serif';
        ctx.fillText(won, 472, 170);
      }),
    [spent, won]
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.65, 0.72, 0.04]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.024]}>
        <planeGeometry args={[1.65, 0.72]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const AuditChecklist3D: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeTex(420, 460, (ctx, w, h) => {
        roundRect(ctx, 10, 10, w - 20, h - 20, 22);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#16a34a';
        ctx.stroke();

        ctx.textAlign = 'left';
        ['Tickets  [OK]', 'Rules    [OK]', 'Math     [OK]'].forEach((line, i) => {
          const y = 115 + i * 115;
          roundRect(ctx, 36, y - 55, w - 72, 82, 14);
          ctx.fillStyle = '#dcfce7';
          ctx.fill();
          ctx.fillStyle = '#15803d';
          ctx.font = '900 42px sans-serif';
          ctx.fillText(line, 58, y);
        });
      }),
    []
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.05, 1.15, 0.04]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.024]}>
        <planeGeometry args={[1.05, 1.15]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Enclosed 4-Wall Room Shell Helper (zero dark void above walls) */
const EnclosedRoom: React.FC<{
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
    <mesh position={[0, 2.2, -3.8]} receiveShadow>
      <boxGeometry args={[12, 4.4, 0.2]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.2, 6.8]}>
      <boxGeometry args={[12, 4.4, 0.2]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[-5.2, 2.2, 1.5]} receiveShadow>
      <boxGeometry args={[0.2, 4.4, 14]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[5.2, 2.2, 1.5]} receiveShadow>
      <boxGeometry args={[0.2, 4.4, 14]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[0, 0.08, -3.68]}>
      <boxGeometry args={[10.4, 0.16, 0.06]} />
      <meshStandardMaterial color={trimColor} roughness={0.6} />
    </mesh>
  </group>
);

/** 1. Warm Convenience Store Interior (Hook, Brochure, Math, BigWin) */
export const StoreInteriorSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#92400e" wallColor="#fef3c7" trimColor="#78350f" ceilingColor="#fffbeb" />
    {/* Store shelves on back wall */}
    {[-1.8, 0, 1.8].map((x, i) => (
      <group key={i} position={[x, 1.4, -3.45]}>
        <mesh castShadow>
          <boxGeometry args={[1.4, 2.4, 0.35]} />
          <meshStandardMaterial color="#b45309" roughness={0.7} />
        </mesh>
        {[0.5, 1.1, 1.7].map((y, j) => (
          <mesh key={j} position={[0, y - 1.1, 0.15]}>
            <boxGeometry args={[1.2, 0.18, 0.18]} />
            <meshStandardMaterial color={['#dc2626', '#2563eb', '#16a34a'][j]} roughness={0.5} />
          </mesh>
        ))}
      </group>
    ))}
    {/* Front wooden counter */}
    <mesh position={[0, 0.48, -0.8]} castShadow receiveShadow>
      <boxGeometry args={[3.4, 0.96, 0.85]} />
      <meshStandardMaterial color="#78350f" roughness={0.65} />
    </mesh>
  </group>
);

/** 2. Jerry's General Store Exterior (Shot 03 Setup — Enclosed Sunny Town) */
export const GeneralStoreExteriorSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#94a3b8" wallColor="#bae6fd" trimColor="#64748b" ceilingColor="#e0f2fe" />
    {/* Brick store facade */}
    <mesh position={[0, 1.8, -2.6]} castShadow receiveShadow>
      <boxGeometry args={[4.6, 3.6, 1.4]} />
      <meshStandardMaterial color="#b91c1c" roughness={0.85} />
    </mesh>
    {/* Shop window */}
    <mesh position={[0, 1.15, -1.88]}>
      <boxGeometry args={[2.8, 1.5, 0.08]} />
      <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.25} roughness={0.3} />
    </mesh>
    {/* Striped awning */}
    <mesh position={[0, 2.05, -1.45]} rotation={[0.45, 0, 0]} castShadow>
      <boxGeometry args={[3.6, 0.12, 0.95]} />
      <meshStandardMaterial color="#dc2626" roughness={0.6} />
    </mesh>
    <WoodenSign3D
      position={[0, 2.78, -1.85]}
      title="JERRY'S"
      subtitle="STORE"
      width={1.95}
      height={0.82}
    />
  </group>
);

/** 3. Lottery Company Building Exterior + Red LOOPHOLE Stamp (Shot 07) */
export const LotteryCompanyExteriorSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#cbd5e1" wallColor="#bae6fd" trimColor="#475569" ceilingColor="#e0f2fe" />
    {/* Classical white building */}
    <mesh position={[0, 1.65, -2.5]} castShadow receiveShadow>
      <boxGeometry args={[4.4, 3.3, 1.4]} />
      <meshStandardMaterial color="#f1f5f9" roughness={0.6} />
    </mesh>
    {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
      <mesh key={i} position={[x, 1.55, -1.72]} castShadow>
        <cylinderGeometry args={[0.14, 0.16, 2.8, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
    ))}
    <WoodenSign3D
      position={[0, 2.78, -1.52]}
      title="LOTTERY"
      subtitle="COMPANY"
      width={2.05}
      height={0.78}
    />
    <StampBadge3D
      position={[0, 1.35, -0.35]}
      rotation={[0, 0, -0.08]}
      line1="OPEN"
      line2="LOOPHOLE!"
      scale={0.92}
    />
  </group>
);

/** 4. Macro Wooden Counter Set (Shots 05, 08, 09) */
export const MacroCounterSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#334155" wallColor="#fef3c7" trimColor="#78350f" ceilingColor="#fffbeb" />
    <mesh position={[0, 0.72, -0.35]} castShadow receiveShadow>
      <boxGeometry args={[4.2, 0.14, 2.2]} />
      <meshStandardMaterial color="#b45309" roughness={0.55} />
    </mesh>
    <mesh position={[0, 0.34, -0.35]} receiveShadow>
      <boxGeometry args={[3.9, 0.70, 1.9]} />
      <meshStandardMaterial color="#78350f" roughness={0.7} />
    </mesh>
  </group>
);

/** 5. Warm Home Kitchen & Living Room (Shots 10, 11, 15) */
export const KitchenHomeSet: React.FC<{ isGrind?: boolean; isEnding?: boolean }> = ({
  isGrind = false,
  isEnding = false,
}) => (
  <group>
    <EnclosedRoom floorColor="#d6d3d1" wallColor="#fef3c7" trimColor="#92400e" ceilingColor="#fffbeb" />
    {isGrind && (
      <group>
        {/* Kitchen table buried in ticket stacks */}
        <mesh position={[0, 0.68, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.1, 1.35]} />
          <meshStandardMaterial color="#92400e" roughness={0.55} />
        </mesh>
        <TicketStack3D position={[-0.78, 0.73, 0.25]} height={0.55} scale={1.15} />
        <TicketStack3D position={[0.78, 0.73, 0.25]} height={0.62} scale={1.15} />
        <TicketStack3D position={[-0.35, 0.73, 0.55]} height={0.28} scale={0.95} />
        <TicketStack3D position={[0.35, 0.73, 0.55]} height={0.32} scale={0.95} />
      </group>
    )}
    {isEnding && (
      <group>
        {/* Warm rug & armchair */}
        <mesh position={[0, 0.006, 0.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[3.6, 2.6]} />
          <meshStandardMaterial color="#b45309" roughness={0.95} />
        </mesh>
        <mesh position={[0.25, 0.32, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.52, 0.95]} />
          <meshStandardMaterial color="#991b1b" roughness={0.85} />
        </mesh>
        <CashStack3D position={[-0.75, 0.01, 0.55]} scale={1.35} />
        <CashStack3D position={[-0.95, 0.01, 0.25]} scale={1.25} />
        <StampBadge3D
          position={[-0.65, 1.85, -0.35]}
          rotation={[0, 0.12, -0.05]}
          line1="LOTTERY"
          line2="CLOSED!"
          scale={0.78}
        />
      </group>
    )}
  </group>
);

/** 6. State Investigator Office (Shots 02, 13, 14) */
export const InvestigatorOfficeSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#334155" wallColor="#cbd5e1" trimColor="#1e293b" ceilingColor="#e2e8f0" />
    {/* State seal plaque */}
    <WoodenSign3D
      position={[0, 2.65, -3.45]}
      title="STATE"
      subtitle="AUDIT"
      width={1.85}
      height={0.78}
    />
    {/* Office desk */}
    <mesh position={[0, 0.48, -0.55]} castShadow receiveShadow>
      <boxGeometry args={[2.6, 0.96, 1.0]} />
      <meshStandardMaterial color="#475569" roughness={0.6} />
    </mesh>
  </group>
);
