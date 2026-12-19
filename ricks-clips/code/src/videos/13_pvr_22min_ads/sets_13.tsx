// v5.0 Custom 3D Micro-Sets & Hero Props for 13_pvr_22min_ads
// 3 distinct enclosed color-graded worlds: CinemaAuditoriumSet, HomeDoorstepNightSet, ConsumerCourtSet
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

export const WallClock3D: React.FC<{
  position: [number, number, number];
  timeText: string;
  accent?: string;
  scale?: number;
}> = ({ position, timeText, accent = '#f59e0b', scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(512, 224, (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 118px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(timeText, w / 2, h / 2 + 6);
      }),
    [timeText, accent],
  );
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.18, 0.54, 0.12]} />
        <meshStandardMaterial color="#111827" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[1.08, 0.44]} />
        <meshStandardMaterial map={tex} emissive={accent} emissiveIntensity={0.28} emissiveMap={tex} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const MovieTicketProp: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position, rotation = [0, 0, 0], scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(512, 256, (ctx, w, h) => {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(0, 0, w, 58);
        ctx.fillStyle = '#fef3c7';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MOVIE TICKET · HYD', 24, 39);
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('10:35 PM', 24, 146);
        ctx.fillStyle = '#991b1b';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('₹500 (2 SEATS)', 24, 212);
        ctx.strokeStyle = '#92400e';
        ctx.setLineDash([8, 8]);
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(392, 66);
        ctx.lineTo(392, 244);
        ctx.stroke();
      }),
    [],
  );
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.42, 0.21, 0.014]} />
        <meshStandardMaterial map={tex} roughness={0.55} />
      </mesh>
    </group>
  );
};

export const EvidenceCDProp: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  spin?: number;
}> = ({ position, rotation = [0, 0, 0], scale = 1, spin = 0 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <group rotation={[0, spin, 0]}>
      {/* Outer jewel tray */}
      <mesh castShadow receiveShadow position={[0, -0.008, 0]}>
        <boxGeometry args={[0.32, 0.018, 0.32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.45} />
      </mesh>
      {/* Reflective silver CD */}
      <mesh castShadow position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.032, 0.135, 36]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} emissive="#38bdf8" emissiveIntensity={0.22} side={THREE.DoubleSide} />
      </mesh>
      {/* Inner rim */}
      <mesh position={[0, 0.009, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.024, 0.036, 24]} />
        <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  </group>
);

export const RulebookProp: React.FC<{
  position: [number, number, number];
  open?: number;
}> = ({ position, open = 0 }) => {
  const spread = 0.06 + open * 0.45;
  return (
    <group position={position}>
      {/* Spine */}
      <mesh castShadow position={[0, 0.025, 0]}>
        <boxGeometry args={[0.06, 0.05, 0.38]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
      </mesh>
      {/* Left cover & page */}
      <group position={[-0.025, 0.03, 0]} rotation={[0, 0, spread * 0.25]}>
        <mesh castShadow position={[-0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.028, 0.38]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
        </mesh>
        <mesh position={[-0.14, 0.018, 0]}>
          <boxGeometry args={[0.25, 0.012, 0.34]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.82} />
        </mesh>
      </group>
      {/* Right cover & page + yellow bookmark tab */}
      <group position={[0.025, 0.03, 0]} rotation={[0, 0, -spread * 0.25]}>
        <mesh castShadow position={[0.14, 0, 0]}>
          <boxGeometry args={[0.28, 0.028, 0.38]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
        </mesh>
        <mesh position={[0.14, 0.018, 0]}>
          <boxGeometry args={[0.25, 0.012, 0.34]} />
          <meshStandardMaterial color="#fefce8" roughness={0.82} />
        </mesh>
        <mesh position={[0.26, 0.022, -0.06]}>
          <boxGeometry args={[0.07, 0.008, 0.06]} />
          <meshStandardMaterial color="#facc15" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
};

export const FineOrderProp: React.FC<{
  position: [number, number, number];
  stamped?: number;
}> = ({ position, stamped = 0 }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(512, 340, (ctx, w, h) => {
        ctx.fillStyle = '#fffbeb';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ORDER · CC 70/2025', 36, 62);
        ctx.fillStyle = '#991b1b';
        ctx.font = 'bold 74px monospace';
        ctx.fillText('₹75,000', 36, 172);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('45 DAYS · 9% INTEREST', 36, 240);
      }),
    [],
  );
  return (
    <group position={position} rotation={[-0.22, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.56, 0.38, 0.014]} />
        <meshStandardMaterial map={tex} roughness={0.7} />
      </mesh>
      {stamped > 0.05 && (
        <mesh position={[0.14, -0.06, 0.012]} rotation={[0, 0, -0.24]} scale={0.75 + stamped * 0.25}>
          <boxGeometry args={[0.20, 0.075, 0.008]} />
          <meshStandardMaterial color="#b91c1c" emissive="#dc2626" emissiveIntensity={0.25} roughness={0.5} />
        </mesh>
      )}
    </group>
  );
};

// =========================================================================
// SET 1: Enclosed Multiplex Cinema Auditorium (Crimson Velvet + Neon Ads)
// =========================================================================
export const CinemaAuditoriumSet: React.FC<{
  frame: number;
  clockText: string;
  screenMode: 'hook' | 'idle' | 'ads' | 'trailer' | 'payoff';
  showEvidenceCD?: boolean;
  cdDrop?: number;
  showTicket?: boolean;
}> = ({ frame, clockText, screenMode, showEvidenceCD = false, cdDrop = 0, showTicket = false }) => {
  const screenTex = useMemo(
    () =>
      makeCanvasTex(1024, 448, (ctx, w, h) => {
        if (screenMode === 'ads') {
          ctx.fillStyle = '#7f1d1d';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#facc15';
          ctx.font = 'bold 124px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('COMMERCIAL AD', w / 2, h / 2 - 18);
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 46px monospace';
          ctx.fillText('STILL PLAYING...', w / 2, h / 2 + 78);
        } else if (screenMode === 'trailer') {
          ctx.fillStyle = '#0c4a6e';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 126px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('TRAILER #4', w / 2, h / 2 - 14);
          ctx.fillStyle = '#e0f2fe';
          ctx.font = 'bold 44px monospace';
          ctx.fillText('COMING SOON', w / 2, h / 2 + 78);
        } else if (screenMode === 'idle') {
          ctx.fillStyle = '#111827';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#94a3b8';
          ctx.font = 'bold 64px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('SHOWTIME 10:35 PM', w / 2, h / 2 + 16);
        } else if (screenMode === 'payoff') {
          ctx.fillStyle = '#1e1b4b';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 116px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('₹3,409 / MIN', w / 2, h / 2 + 24);
        } else {
          ctx.fillStyle = '#3b0764';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 104px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('22 MIN ADS', w / 2, h / 2 + 20);
        }
      }),
    [screenMode],
  );

  const pulse = screenMode === 'ads' || screenMode === 'trailer' ? 0.55 + Math.sin(frame * 0.25) * 0.25 : 0.35;
  const screenColor = screenMode === 'trailer' ? '#38bdf8' : screenMode === 'ads' ? '#f59e0b' : '#c084fc';

  return (
    <group>
      {/* Enclosed dark plum-indigo floor, walls & ceiling (zero void!) */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#1f1723" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.6, -2.9]}>
        <planeGeometry args={[12, 5.4]} />
        <meshStandardMaterial color="#17192b" roughness={0.88} />
      </mesh>
      <mesh position={[-5.2, 2.6, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.4]} />
        <meshStandardMaterial color="#1e1b2e" roughness={0.9} />
      </mesh>
      <mesh position={[5.2, 2.6, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.4]} />
        <meshStandardMaterial color="#1e1b2e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.2, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#11131f" roughness={0.95} />
      </mesh>

      {/* Acoustic wood wall slats */}
      {[-3.6, -2.8, 2.8, 3.6].map((x) => (
        <mesh key={x} position={[x, 2.4, -2.76]} castShadow>
          <boxGeometry args={[0.16, 4.4, 0.14]} />
          <meshStandardMaterial color="#3b2630" roughness={0.7} />
        </mesh>
      ))}

      {/* Giant Cinema Screen */}
      <mesh position={[0, 2.55, -2.72]}>
        <boxGeometry args={[5.4, 2.42, 0.12]} />
        <meshStandardMaterial color="#090d16" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 2.55, -2.64]}>
        <planeGeometry args={[5.12, 2.18]} />
        <meshStandardMaterial map={screenTex} emissive={screenColor} emissiveMap={screenTex} emissiveIntensity={pulse} roughness={0.28} />
      </mesh>

      {/* Dynamic screen spill light */}
      <pointLight position={[0, 2.3, -1.5]} color={screenColor} intensity={screenMode === 'ads' || screenMode === 'trailer' ? 3.8 : 2.1} distance={9} />

      {/* Indigo aisle strip lights */}
      {[-1.7, 1.7].map((x) => (
        <mesh key={x} position={[x, 0.02, 0.6]}>
          <boxGeometry args={[0.08, 0.03, 5.0]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.85} />
        </mesh>
      ))}

      {/* Wall Clock above right side of screen */}
      <WallClock3D position={[1.82, 4.02, -2.62]} timeText={clockText} accent={screenMode === 'ads' || screenMode === 'payoff' ? '#ef4444' : '#f59e0b'} scale={1.1} />

      {/* Crimson Velvet Cinema Seat Rows */}
      {[-0.95, 0.15, 1.25].map((rz, ri) => (
        <group key={ri} position={[0, ri * 0.0, rz]}>
          {[-1.25, -0.58, 0.58, 1.25].map((cx) => (
            <group key={cx} position={[cx, 0, 0]}>
              <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
                <boxGeometry args={[0.52, 0.16, 0.48]} />
                <meshStandardMaterial color="#5a1a24" roughness={0.82} />
              </mesh>
              <mesh castShadow position={[0, 0.78, 0.21]}>
                <boxGeometry args={[0.52, 0.62, 0.13]} />
                <meshStandardMaterial color="#6b1d2a" roughness={0.82} />
              </mesh>
              <mesh position={[-0.27, 0.56, 0.02]}>
                <boxGeometry args={[0.06, 0.06, 0.40]} />
                <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.5} />
              </mesh>
              <mesh position={[0.27, 0.56, 0.02]}>
                <boxGeometry args={[0.06, 0.06, 0.40]} />
                <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Foreground display pedestal for Hook Ticket & CD */}
      {(showTicket || showEvidenceCD) && (
        <group position={[0, 0, -0.35]}>
          <mesh castShadow receiveShadow position={[0, 0.46, 0]}>
            <boxGeometry args={[1.38, 0.92, 0.52]} />
            <meshStandardMaterial color="#272030" roughness={0.62} />
          </mesh>
          {showTicket && <MovieTicketProp position={[-0.28, 1.04, 0.18]} rotation={[-0.35, 0.22, 0.04]} scale={1.2} />}
          {showEvidenceCD && (
            <EvidenceCDProp
              position={[0.26, 0.94 + (1 - cdDrop) * 0.65, 0.10]}
              scale={1.35}
              spin={frame * 0.05}
            />
          )}
        </group>
      )}
    </group>
  );
};

// =========================================================================
// SET 2: Hyderabad Night Home Doorstep (03:00 AM Clock + Sodium Lamp + Scooter)
// =========================================================================
export const HomeDoorstepNightSet: React.FC<{
  doorOpen?: number;
}> = ({ doorOpen = 0 }) => (
  <group>
    {/* Ground courtyard */}
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[12, 12]} />
      <meshStandardMaterial color="#292524" roughness={0.92} />
    </mesh>
    {/* Veranda step */}
    <mesh receiveShadow castShadow position={[0, 0.12, -1.0]}>
      <boxGeometry args={[4.6, 0.24, 1.8]} />
      <meshStandardMaterial color="#44403c" roughness={0.85} />
    </mesh>
    {/* Night backdrop wall & sky */}
    <mesh position={[0, 2.7, -2.1]}>
      <planeGeometry args={[12, 5.6]} />
      <meshStandardMaterial color="#1a2740" roughness={0.92} />
    </mesh>
    {/* House front plaster wall */}
    <mesh castShadow receiveShadow position={[0, 1.85, -1.85]}>
      <boxGeometry args={[4.8, 3.6, 0.25]} />
      <meshStandardMaterial color="#334155" roughness={0.88} />
    </mesh>
    {/* Teak front door (pivots cleanly on left hinge) */}
    <group position={[-0.55, 0.24, -1.70]} rotation={[0, -doorOpen * 0.95, 0]}>
      <mesh castShadow position={[0.55, 1.05, 0]}>
        <boxGeometry args={[1.10, 2.10, 0.08]} />
        <meshStandardMaterial color="#5c3317" roughness={0.62} />
      </mesh>
      <mesh position={[0.96, 1.02, 0.07]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
    {/* Porch Wall Clock reading 03:00 */}
    <WallClock3D position={[1.38, 2.12, -1.66]} timeText="03:00" accent="#fb923c" scale={0.92} />
    {/* Warm sodium streetlamp */}
    <mesh position={[-2.1, 1.8, -0.4]} castShadow>
      <cylinderGeometry args={[0.04, 0.06, 3.6, 10]} />
      <meshStandardMaterial color="#1f2937" metalness={0.7} roughness={0.4} />
    </mesh>
    <mesh position={[-1.8, 3.45, -0.4]}>
      <sphereGeometry args={[0.16, 14, 14]} />
      <meshStandardMaterial color="#fed7aa" emissive="#fb923c" emissiveIntensity={1.6} />
    </mesh>
    <pointLight position={[-1.8, 3.2, -0.2]} color="#fdba74" intensity={4.0} distance={9} />
    {/* Parked commuter scooter silhouette on right */}
    <group position={[1.55, 0, 0.25]} rotation={[0, -0.55, 0]}>
      <mesh castShadow position={[0, 0.24, -0.42]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 0.14, 18]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.24, 0.42]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 0.14, 18]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.56, -0.05]}>
        <boxGeometry args={[0.36, 0.34, 0.88]} />
        <meshStandardMaterial color="#475569" roughness={0.42} metalness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.92, 0.34]}>
        <boxGeometry args={[0.14, 0.56, 0.18]} />
        <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.18, 0.34]}>
        <boxGeometry args={[0.56, 0.05, 0.05]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.10, 0.45]}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fde047" emissiveIntensity={0.45} />
      </mesh>
    </group>
  </group>
);

// =========================================================================
// SET 3: Consumer Disputes Redressal Commission-II, Hyderabad (Warm Teakwood)
// =========================================================================
export const ConsumerCourtSet: React.FC<{
  frame: number;
  gavelDrop?: number;
  showCD?: boolean;
  rulebookOpen?: number;
  showFineOrder?: boolean;
  stamped?: number;
}> = ({ frame, gavelDrop = 0, showCD = true, rulebookOpen = 0, showFineOrder = false, stamped = 0 }) => {
  const gavelAngle = -0.65 + gavelDrop * 0.95;
  return (
    <group>
      {/* Warm cream-slate enclosed courtroom */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#4a3728" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.8, -2.9]}>
        <planeGeometry args={[12, 5.8]} />
        <meshStandardMaterial color="#d9d3c7" roughness={0.88} />
      </mesh>
      {/* Teak wainscoting lower wall */}
      <mesh position={[0, 0.92, -2.84]}>
        <boxGeometry args={[12, 1.84, 0.08]} />
        <meshStandardMaterial color="#4a301f" roughness={0.62} />
      </mesh>
      <mesh position={[-5.4, 2.8, 1.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.8]} />
        <meshStandardMaterial color="#cfc8ba" roughness={0.9} />
      </mesh>
      <mesh position={[5.4, 2.8, 1.4]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[10, 5.8]} />
        <meshStandardMaterial color="#cfc8ba" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.6, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#e7e5e4" roughness={0.95} />
      </mesh>

      {/* Framed Brass Scales Emblem on Back Wall */}
      <group position={[0, 3.35, -2.76]}>
        <mesh castShadow>
          <boxGeometry args={[1.45, 0.96, 0.08]} />
          <meshStandardMaterial color="#3b2314" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[1.28, 0.78]} />
          <meshStandardMaterial color="#1f2937" roughness={0.7} />
        </mesh>
        {/* Stylized brass balance beam */}
        <mesh position={[0, 0.14, 0.08]}>
          <boxGeometry args={[0.72, 0.04, 0.04]} />
          <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.04, 0.08]}>
          <boxGeometry args={[0.06, 0.42, 0.04]} />
          <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[-0.32, -0.06, 0.08]}>
          <cylinderGeometry args={[0.11, 0.07, 0.04, 16]} />
          <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0.32, -0.06, 0.08]}>
          <cylinderGeometry args={[0.11, 0.07, 0.04, 16]} />
          <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* Elevated President Dais (judge stands at y=0.56 cleanly above bench!) */}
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

      {/* Central Evidence Desk (holding silver CD, Rulebook, or Fine Order) */}
      <mesh castShadow receiveShadow position={[0, 0.46, 0.10]}>
        <boxGeometry args={[1.95, 0.92, 0.62]} />
        <meshStandardMaterial color="#52331d" roughness={0.58} />
      </mesh>
      {showCD && <EvidenceCDProp position={[-0.08, 0.94, 0.14]} scale={1.15} spin={frame * 0.02} />}
      <RulebookProp position={[-0.58, 0.92, 0.12]} open={rulebookOpen} />
      {showFineOrder && <FineOrderProp position={[0.50, 1.14, 0.12]} stamped={stamped} />}
    </group>
  );
};
