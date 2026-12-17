// v4.0 Custom 360° Enclosed Micro-Sets & Canvas-Textured Hero Props for ep04_berth_54_train
// Zero courtroom reuse — 100% Indian Railways AC 2-Tier Coach, Varanasi Night Platform, IRCTC Phone, Software Glitch & X-Post cards.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { StampBadge3D } from '../../engine/world360/StoryCard3D';

function makeCanvasTex(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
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

/** Reusable crisp 3D Canvas Card mounted on a slim 3D backing board */
export const InfoBoard3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height: number;
  bg?: string;
  border?: string;
  headerBg?: string;
  headerText?: string;
  lines: { text: string; color?: string; size?: number; bold?: boolean }[];
  scale?: number;
}> = ({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  bg = '#ffffff',
  border = '#1d4ed8',
  headerBg,
  headerText,
  lines,
  scale = 1,
}) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(640, Math.round(640 * (height / width)), (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        roundRect(ctx, 10, 10, w - 20, h - 20, 24);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.lineWidth = 12;
        ctx.strokeStyle = border;
        ctx.stroke();

        let topY = 34;
        if (headerBg && headerText) {
          const hh = Math.min(92, h * 0.28);
          roundRect(ctx, 16, 16, w - 32, hh, 16);
          ctx.fillStyle = headerBg;
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = `900 ${Math.round(hh * 0.46)}px "Segoe UI", Arial, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(headerText, w / 2, 16 + hh / 2 + 2);
          topY = 16 + hh + 28;
        }

        const availH = h - topY - 26;
        const step = availH / Math.max(1, lines.length);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        lines.forEach((ln, i) => {
          const sz = ln.size ?? 44;
          ctx.fillStyle = ln.color ?? '#0f172a';
          ctx.font = `${ln.bold !== false ? '900' : '700'} ${sz}px "Segoe UI", Arial, sans-serif`;
          ctx.fillText(ln.text, w / 2, topY + step * (i + 0.5));
        });
      }),
    [width, height, bg, border, headerBg, headerText, lines]
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.045]} />
        <meshStandardMaterial color={border} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[width * 0.98, height * 0.98]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** Small hand-held props */
export const HandTicketProp: React.FC = () => (
  <group position={[0, 0.02, 0.06]} rotation={[0.15, 0, 0.08]}>
    <mesh castShadow>
      <boxGeometry args={[0.20, 0.28, 0.014]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.09, 0.009]}>
      <boxGeometry args={[0.18, 0.06, 0.004]} />
      <meshStandardMaterial color="#16a34a" roughness={0.4} />
    </mesh>
    <mesh position={[0, -0.02, 0.009]}>
      <boxGeometry args={[0.14, 0.05, 0.004]} />
      <meshStandardMaterial color="#1d4ed8" roughness={0.4} />
    </mesh>
  </group>
);

export const HandPhoneProp: React.FC = () => (
  <group position={[0, 0.03, 0.06]} rotation={[0.1, 0, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.14, 0.25, 0.022]} />
      <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.6} />
    </mesh>
    <mesh position={[0, 0, 0.013]}>
      <planeGeometry args={[0.12, 0.22]} />
      <meshBasicMaterial color="#38bdf8" />
    </mesh>
  </group>
);

export const HandClipboardProp: React.FC = () => (
  <group position={[0, 0.02, 0.06]} rotation={[0.12, 0, -0.06]}>
    <mesh castShadow>
      <boxGeometry args={[0.24, 0.32, 0.018]} />
      <meshStandardMaterial color="#78350f" roughness={0.6} />
    </mesh>
    <mesh position={[0, -0.01, 0.012]}>
      <boxGeometry args={[0.20, 0.26, 0.005]} />
      <meshStandardMaterial color="#fefce8" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.14, 0.016]}>
      <boxGeometry args={[0.09, 0.03, 0.014]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
    </mesh>
  </group>
);

export const TrolleySuitcase3D: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.38, 0.56, 0.22]} />
      <meshStandardMaterial color="#2563eb" roughness={0.35} metalness={0.15} />
    </mesh>
    {/* Handle bars */}
    <mesh position={[-0.08, 0.74, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
      <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
    </mesh>
    <mesh position={[0.08, 0.74, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
      <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.88, 0]}>
      <boxGeometry args={[0.20, 0.032, 0.032]} />
      <meshStandardMaterial color="#0f172a" roughness={0.5} />
    </mesh>
    {/* Wheels */}
    {[-0.12, 0.12].map((wx, i) => (
      <mesh key={i} position={[wx, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.04, 12]} />
        <meshStandardMaterial color="#0f172a" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

/** Reusable Berth Number Plate (50, 51, 52) */
const BerthPlate3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  num: string;
  highlight?: boolean;
}> = ({ position, rotation = [0, 0, 0], num, highlight = false }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(256, 160, (ctx, w, h) => {
        roundRect(ctx, 8, 8, w - 16, h - 16, 18);
        ctx.fillStyle = highlight ? '#facc15' : '#1e3a8a';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = highlight ? '#b45309' : '#93c5fd';
        ctx.stroke();
        ctx.fillStyle = highlight ? '#0f172a' : '#ffffff';
        ctx.font = '900 84px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(num, w / 2, h / 2 + 4);
      }),
    [num, highlight]
  );

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[0.38, 0.24, 0.03]} />
        <meshStandardMaterial color={highlight ? '#f59e0b' : '#1e3a8a'} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[0.36, 0.22]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 1. Indian Railways AC 2-Tier Coach Interior Set */
export const AC2CoachSet: React.FC<{
  mode: 'hook' | 'counting' | 'viral_x' | 'tte_fix' | 'ending';
  highlightStep?: number; // 0=none, 1=50, 2=51, 3=52, 4=wall
}> = ({ mode, highlightStep = 0 }) => {
  const isCounting = mode === 'counting';
  return (
    <group>
      {/* Floor aisle */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[5.4, 0.04, 10.5]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>
      {/* Center aisle runner strip */}
      <mesh position={[0, 0.004, 0.3]} receiveShadow>
        <boxGeometry args={[1.15, 0.01, 9.6]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>
      {/* Ceiling + Overhead LED strip */}
      <mesh position={[0, 3.35, 0]}>
        <boxGeometry args={[5.4, 0.12, 10.5]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      <mesh position={[0, 3.27, 0]}>
        <boxGeometry args={[0.42, 0.04, 8.8]} />
        <meshStandardMaterial color="#f8fafc" emissive="#e0f2fe" emissiveIntensity={1.1} />
      </mesh>
      {/* Left & Right cream-grey AC coach walls */}
      <mesh position={[-2.55, 1.68, 0]} receiveShadow>
        <boxGeometry args={[0.14, 3.4, 10.5]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.65} />
      </mesh>
      <mesh position={[2.55, 1.68, 0]} receiveShadow>
        <boxGeometry args={[0.14, 3.4, 10.5]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.65} />
      </mesh>
      {/* Back bulkhead wall (brushed steel / coach end) */}
      <mesh position={[0, 1.68, -2.55]} receiveShadow>
        <boxGeometry args={[5.4, 3.4, 0.16]} />
        <meshStandardMaterial color={isCounting ? '#94a3b8' : '#cbd5e1'} roughness={0.45} metalness={0.25} />
      </mesh>
      {/* Navy blue dado stripe along walls */}
      <mesh position={[0, 0.45, -2.45]}>
        <boxGeometry args={[5.2, 0.9, 0.04]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.6} />
      </mesh>

      {/* Left-side AC 2-Tier Blue Cushioned Berths (Lower + Upper) */}
      {[-1.25, 0.65].map((bz, idx) => (
        <group key={idx} position={[-1.65, 0, bz]}>
          {/* Lower berth cushion */}
          <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.35, 0.16, 1.42]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.55} />
          </mesh>
          {/* Lower berth backrest */}
          <mesh position={[-0.62, 0.88, 0]} castShadow>
            <boxGeometry args={[0.12, 0.56, 1.40]} />
            <meshStandardMaterial color="#1e40af" roughness={0.55} />
          </mesh>
          {/* White AC pillow */}
          <mesh position={[-0.36, 0.66, -0.35]} castShadow>
            <boxGeometry args={[0.36, 0.12, 0.48]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.85} />
          </mesh>
          {/* Upper berth cushion */}
          <mesh position={[0, 1.78, 0]} castShadow>
            <boxGeometry args={[1.35, 0.14, 1.42]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.55} />
          </mesh>
          {/* Stainless support pole */}
          <mesh position={[0.62, 1.25, 0.66]}>
            <cylinderGeometry args={[0.025, 0.025, 2.5, 10]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Right-side Side Lower / Side Upper Berth + Window */}
      <group position={[1.78, 0, -0.35]}>
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.16, 2.1]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.82, 0]} castShadow>
          <boxGeometry args={[1.05, 0.14, 2.1]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.55} />
        </mesh>
        {/* Night coach window */}
        <mesh position={[0.68, 1.22, 0]}>
          <boxGeometry args={[0.06, 0.82, 1.65]} />
          <meshStandardMaterial color="#0f172a" roughness={0.15} metalness={0.4} />
        </mesh>
        {/* Curtains accent (AC 2-Tier signature!) */}
        <mesh position={[0.52, 1.25, -0.95]}>
          <boxGeometry args={[0.14, 1.3, 0.18]} />
          <meshStandardMaterial color="#991b1b" roughness={0.85} />
        </mesh>
        <mesh position={[0.52, 1.25, 0.95]}>
          <boxGeometry args={[0.14, 1.3, 0.18]} />
          <meshStandardMaterial color="#991b1b" roughness={0.85} />
        </mesh>
      </group>

      {/* Berth number plates 50, 51, 52 visible in counting & hook */}
      {(mode === 'counting' || mode === 'hook') && (
        <group>
          <BerthPlate3D position={[-0.95, 1.48, 0.65]} rotation={[0, Math.PI / 2, 0]} num="50" highlight={highlightStep >= 1} />
          <BerthPlate3D position={[-0.95, 1.48, -0.35]} rotation={[0, Math.PI / 2, 0]} num="51" highlight={highlightStep >= 2} />
          <BerthPlate3D position={[-0.95, 1.48, -1.35]} rotation={[0, Math.PI / 2, 0]} num="52" highlight={highlightStep >= 3} />
        </group>
      )}

      {/* Back bulkhead signage tailored to shot */}
      {mode === 'hook' && (
        <InfoBoard3D
          position={[0, 2.25, -2.42]}
          width={2.55}
          height={0.96}
          bg="#ffffff"
          border="#1e3a8a"
          headerBg="#1e3a8a"
          headerText="COACH A1 • AC 2-TIER"
          lines={[
            { text: 'TOTAL BERTHS: 1 TO 52', color: '#dc2626', size: 46 },
          ]}
        />
      )}

      {mode === 'counting' && (
        <group>
          {/* Dead-end stainless door outline */}
          <mesh position={[0, 1.15, -2.44]}>
            <boxGeometry args={[1.15, 2.25, 0.05]} />
            <meshStandardMaterial color="#64748b" metalness={0.5} roughness={0.35} />
          </mesh>
          <InfoBoard3D
            position={[0, 2.22, -2.38]}
            width={2.45}
            height={0.98}
            bg="#fef2f2"
            border="#dc2626"
            headerBg="#dc2626"
            headerText="DEAD END — COACH ENDS AT 52"
            lines={[
              { text: 'NO BERTH 53 • NO BERTH 54!', color: '#991b1b', size: 40 },
            ]}
          />
        </group>
      )}

      {(mode === 'viral_x' || mode === 'tte_fix' || mode === 'ending') && (
        <InfoBoard3D
          position={[0, 2.38, -2.42]}
          width={2.45}
          height={0.82}
          bg="#eff6ff"
          border="#1e3a8a"
          headerBg="#1e3a8a"
          headerText="TRAIN 15132 • COACH A1"
          lines={[
            { text: 'VARANASI -> GORAKHPUR', color: '#1e3a8a', size: 38 },
          ]}
        />
      )}
    </group>
  );
};

/** 2. Varanasi City Night Platform Set (10:45 PM, Train 15132) */
export const VaranasiPlatformSet: React.FC = () => (
  <group>
    {/* Night sky enclosure */}
    <mesh position={[0, 3.0, -4.4]}>
      <boxGeometry args={[12, 8, 0.2]} />
      <meshStandardMaterial color="#0f172a" roughness={0.9} />
    </mesh>
    {/* Platform concrete ground */}
    <mesh position={[0, -0.02, 1.2]} receiveShadow>
      <boxGeometry args={[10, 0.04, 6.5]} />
      <meshStandardMaterial color="#64748b" roughness={0.85} />
    </mesh>
    {/* Yellow railway safety stripe */}
    <mesh position={[0, 0.005, -0.95]}>
      <boxGeometry args={[10, 0.01, 0.16]} />
      <meshStandardMaterial color="#facc15" roughness={0.5} />
    </mesh>
    {/* Platform shelter roof & pillars */}
    <mesh position={[0, 3.45, 0.2]}>
      <boxGeometry args={[9.5, 0.14, 5.2]} />
      <meshStandardMaterial color="#334155" roughness={0.7} />
    </mesh>
    {[-2.4, 2.4].map((px, i) => (
      <mesh key={i} position={[px, 1.72, 0.6]} castShadow>
        <boxGeometry args={[0.18, 3.4, 0.18]} />
        <meshStandardMaterial color="#475569" roughness={0.6} />
      </mesh>
    ))}
    {/* Warm glowing platform lamp */}
    <mesh position={[0, 3.25, 0.4]}>
      <boxGeometry args={[1.6, 0.08, 0.22]} />
      <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={1.4} />
    </mesh>

    {/* LHB AC 2-Tier Train Coach Exterior behind platform */}
    <group position={[0, 0, -2.15]}>
      {/* Main train body (ICF/LHB silver-blue livery) */}
      <mesh position={[0, 1.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[8.5, 2.65, 1.6]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Silver horizontal band */}
      <mesh position={[0, 1.48, 0.81]}>
        <boxGeometry args={[8.5, 0.92, 0.04]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Coach dark tinted windows */}
      {[-2.1, -0.8, 0.8, 2.1].map((wx, i) => (
        <mesh key={i} position={[wx, 1.56, 0.84]}>
          <boxGeometry args={[0.92, 0.56, 0.03]} />
          <meshStandardMaterial color="#0f172a" emissive="#1e3a8a" emissiveIntensity={0.35} roughness={0.15} />
        </mesh>
      ))}
      {/* Coach entry door */}
      <mesh position={[0, 1.25, 0.83]}>
        <boxGeometry args={[0.68, 2.1, 0.04]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>
      {/* Train 15132 A1 Coach Board */}
      <InfoBoard3D
        position={[0, 2.28, 0.86]}
        width={1.55}
        height={0.54}
        bg="#f8fafc"
        border="#1e3a8a"
        lines={[
          { text: '15132 • COACH A1', color: '#1e3a8a', size: 46 },
        ]}
      />
    </group>

    {/* Iconic Indian Railways Yellow Station Board + 10:45 PM Clock */}
    <InfoBoard3D
      position={[-0.65, 2.65, -0.25]}
      width={1.95}
      height={0.62}
      bg="#facc15"
      border="#0f172a"
      lines={[
        { text: 'VARANASI CITY', color: '#0f172a', size: 54 },
      ]}
    />
    <InfoBoard3D
      position={[0.95, 2.65, -0.25]}
      width={1.08}
      height={0.54}
      bg="#0f172a"
      border="#ef4444"
      lines={[
        { text: '10:45 PM', color: '#ef4444', size: 52 },
      ]}
    />
  </group>
);

/** 3. Macro 3D Smartphone Ticket Verification Set (CNF / A1 / 54 / SU) */
export const TicketMacroSet: React.FC<{ showStamp: boolean }> = ({ showStamp }) => {
  const screenTex = useMemo(
    () =>
      makeCanvasTex(512, 860, (ctx, w, h) => {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, w, h);

        // Top green IRCTC bar
        ctx.fillStyle = '#15803d';
        ctx.fillRect(0, 0, w, 130);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 42px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E-TICKET • CONFIRMED', w / 2, 68);

        // Train box
        roundRect(ctx, 28, 160, w - 56, 145, 20);
        ctx.fillStyle = '#eff6ff';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#93c5fd';
        ctx.stroke();
        ctx.fillStyle = '#1e3a8a';
        ctx.font = '900 40px "Segoe UI", Arial, sans-serif';
        ctx.fillText('TRAIN 15132', w / 2, 210);
        ctx.fillStyle = '#475569';
        ctx.font = '700 30px "Segoe UI", Arial, sans-serif';
        ctx.fillText('VARANASI -> GORAKHPUR', w / 2, 265);

        // Giant CNF / A1 / 54 / SU box
        roundRect(ctx, 28, 340, w - 56, 260, 24);
        ctx.fillStyle = '#fef2f2';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#dc2626';
        ctx.stroke();

        ctx.fillStyle = '#16a34a';
        ctx.font = '900 46px "Segoe UI", Arial, sans-serif';
        ctx.fillText('STATUS: CNF', w / 2, 405);

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 66px "Segoe UI", Arial, sans-serif';
        ctx.fillText('A1 / BERTH 54', w / 2, 488);

        ctx.fillStyle = '#dc2626';
        ctx.font = '900 36px "Segoe UI", Arial, sans-serif';
        ctx.fillText('SIDE UPPER (AC 2-TIER)', w / 2, 558);

        // Passenger footer
        ctx.fillStyle = '#334155';
        ctx.font = '700 30px "Segoe UI", Arial, sans-serif';
        ctx.fillText('PASSENGER: ISHAN BAJPAI', w / 2, 675);
        ctx.fillText('22 NOV 2026 • 10:45 PM', w / 2, 730);
      }),
    []
  );

  return (
    <group>
      {/* Clean deep-navy backdrop */}
      <mesh position={[0, 1.5, -2.8]}>
        <boxGeometry args={[9, 7, 0.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[9, 0.04, 8]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </mesh>

      {/* Oversized 3D Smartphone */}
      <group position={[0, 1.38, -0.35]} rotation={[0, 0.06, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.38, 2.34, 0.12]} />
          <meshStandardMaterial color="#09090b" roughness={0.25} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[1.26, 2.12]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>
      </group>

      {showStamp && (
        <StampBadge3D
          position={[0.42, 0.62, 0.12]}
          rotation={[0, -0.08, -0.10]}
          line1="100%"
          line2="CONFIRMED"
          borderColor="#16a34a"
          textColor="#15803d"
          showCheck
          scale={0.62}
        />
      )}
    </group>
  );
};

/** 4. Software Glitch Split Diorama: IRCTC Server (54 Berths) vs Physical Track Coach (52 Berths) */
export const SoftwareGlitchSet: React.FC<{ showGlitchBadge: boolean }> = ({ showGlitchBadge }) => (
  <group>
    {/* Clean dark slate control room enclosure */}
    <mesh position={[0, 1.8, -3.2]}>
      <boxGeometry args={[10, 7, 0.2]} />
      <meshStandardMaterial color="#0f172a" roughness={0.85} />
    </mesh>
    {/* Control table */}
    <mesh position={[0, 0.42, -0.4]} receiveShadow castShadow>
      <boxGeometry args={[4.4, 0.84, 1.8]} />
      <meshStandardMaterial color="#334155" roughness={0.65} />
    </mesh>

    {/* LEFT: Railway Reservation Server Computer (54 BERTHS) */}
    <group position={[-0.95, 0.86, -0.35]}>
      {/* Monitor stand */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.35, 0.24, 0.22]} />
        <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.3} />
      </mesh>
      <InfoBoard3D
        position={[0, 0.72, 0]}
        rotation={[0, 0.12, 0]}
        width={1.45}
        height={0.98}
        bg="#0f172a"
        border="#38bdf8"
        headerBg="#0284c7"
        headerText="RAILWAY SOFTWARE"
        lines={[
          { text: 'COACH A1', color: '#e0f2fe', size: 42 },
          { text: '54 BERTHS', color: '#facc15', size: 64 },
        ]}
      />
    </group>

    {/* RIGHT: Physical Miniature Coach on Steel Rails (52 BERTHS) */}
    <group position={[0.98, 0.86, -0.35]}>
      {/* Mini railway track */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[1.55, 0.04, 0.42]} />
        <meshStandardMaterial color="#475569" roughness={0.7} />
      </mesh>
      {/* Miniature Blue LHB Coach */}
      <mesh position={[0, 0.32, 0]} castShadow>
        <boxGeometry args={[1.38, 0.46, 0.48]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.34, 0.25]}>
        <boxGeometry args={[1.36, 0.16, 0.02]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.3} />
      </mesh>
      {/* Sign floating cleanly above mini coach */}
      <InfoBoard3D
        position={[0, 1.02, 0]}
        rotation={[0, -0.12, 0]}
        width={1.45}
        height={0.78}
        bg="#fef2f2"
        border="#dc2626"
        headerBg="#dc2626"
        headerText="ON TRACK"
        lines={[
          { text: '52 BERTHS', color: '#991b1b', size: 60 },
        ]}
      />
    </group>

    {/* Center-top Red Glitch Stamp */}
    {showGlitchBadge && (
      <StampBadge3D
        position={[0, 2.38, -0.15]}
        rotation={[0, 0, -0.05]}
        line1="GLITCH!"
        line2="54 vs 52"
        borderColor="#dc2626"
        textColor="#b91c1c"
        scale={0.72}
      />
    )}
  </group>
);

/** 5. RailwaySeva Apology & 2 Passengers Affected Control Desk */
export const RailwayApologySet: React.FC<{ showAffectedBadge: boolean }> = ({ showAffectedBadge }) => (
  <group>
    <mesh position={[0, 1.8, -3.0]}>
      <boxGeometry args={[10, 7, 0.2]} />
      <meshStandardMaterial color="#1e293b" roughness={0.85} />
    </mesh>
    <mesh position={[0, -0.02, 0]} receiveShadow>
      <boxGeometry args={[10, 0.04, 8]} />
      <meshStandardMaterial color="#334155" roughness={0.8} />
    </mesh>
    {/* Control desk counter */}
    <mesh position={[0, 0.45, -0.15]} castShadow receiveShadow>
      <boxGeometry args={[3.4, 0.9, 1.0]} />
      <meshStandardMaterial color="#475569" roughness={0.6} />
    </mesh>

    {/* Official @RailwaySeva Apology Card */}
    <InfoBoard3D
      position={[0.55, 1.72, -0.45]}
      rotation={[0, -0.10, 0]}
      width={1.72}
      height={1.15}
      bg="#ffffff"
      border="#0284c7"
      headerBg="#0284c7"
      headerText="@RailwaySeva ✓"
      lines={[
        { text: '"We regret the', color: '#0f172a', size: 42 },
        { text: 'experience!"', color: '#0f172a', size: 42 },
        { text: 'Escalated -> DRM', color: '#dc2626', size: 34 },
      ]}
    />

    {showAffectedBadge && (
      <StampBadge3D
        position={[0.55, 0.85, 0.18]}
        rotation={[0, -0.10, 0.06]}
        line1="2 PASSENGERS"
        line2="AFFECTED!"
        borderColor="#dc2626"
        textColor="#b91c1c"
        scale={0.62}
      />
    )}
  </group>
);
