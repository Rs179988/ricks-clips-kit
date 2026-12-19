// v4.2 Universal Kinetic Storytelling 3D Props & Dressed Micro-Sets (world360)
// Dynamically usable across ANY story/topic to stage physical actions, transformations,
// closures, math/resource flows, inspections, sorting montages, and dressed locations
// instead of static colored boxes or floating wall text cards.
import React, { useMemo } from 'react';
import * as THREE from 'three';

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

function fitLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  maxPx: number,
  minPx = 16
) {
  let px = maxPx;
  ctx.font = `900 ${px}px sans-serif`;
  while (ctx.measureText(text).width > maxW && px > minPx) {
    px -= 2;
    ctx.font = `900 ${px}px sans-serif`;
  }
  ctx.fillText(text, x, y, maxW);
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------------------------------------------------------------------------
// 1. Hand Props (Readable-scale sockets for DynamicActor right/left hand)
// ---------------------------------------------------------------------------
export const HandMoneyFanProp: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group position={[0, -0.03, 0.06]} scale={scale}>
    {[-0.08, 0, 0.08].map((r, i) => (
      <group key={i} position={[i * 0.015, i * 0.025, i * 0.01]} rotation={[0.1, 0, r]}>
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.065, 0.12]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#16a34a' : '#22c55e'} roughness={0.55} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.065, 0.068, 0.124]} />
          <meshStandardMaterial color="#fef08a" roughness={0.4} />
        </mesh>
      </group>
    ))}
  </group>
);

export const HandBrochureBookletProp: React.FC<{ open?: boolean }> = ({ open = true }) => (
  <group position={[0, 0.01, 0.08]} rotation={[-0.38, 0, 0]}>
    <mesh position={[-0.075, 0, 0]} rotation={[0, open ? 0.24 : 0, 0]} castShadow>
      <boxGeometry args={[0.15, 0.24, 0.014]} />
      <meshStandardMaterial color="#fef08a" roughness={0.55} />
    </mesh>
    <mesh position={[0.075, 0, 0]} rotation={[0, open ? -0.24 : 0, 0]} castShadow>
      <boxGeometry args={[0.15, 0.24, 0.014]} />
      <meshStandardMaterial color="#fde047" roughness={0.55} />
    </mesh>
    <mesh position={[0.07, 0.04, 0.014]} rotation={[0, -0.24, 0]}>
      <boxGeometry args={[0.10, 0.045, 0.005]} />
      <meshStandardMaterial color="#dc2626" roughness={0.45} />
    </mesh>
  </group>
);

export const HandMagnifierProp: React.FC = () => (
  <group position={[0, -0.02, 0.08]} rotation={[0.45, 0, 0]}>
    <mesh position={[0, 0.04, 0]} castShadow>
      <cylinderGeometry args={[0.018, 0.022, 0.14, 12]} />
      <meshStandardMaterial color="#78350f" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.18, 0]} castShadow>
      <torusGeometry args={[0.095, 0.016, 12, 24]} />
      <meshStandardMaterial color="#d97706" metalness={0.65} roughness={0.25} />
    </mesh>
    <mesh position={[0, 0.18, 0]}>
      <cylinderGeometry args={[0.088, 0.088, 0.008, 20]} />
      <meshStandardMaterial color="#bae6fd" transparent opacity={0.45} roughness={0.1} metalness={0.2} />
    </mesh>
  </group>
);

export const HandEvidenceFolderProp: React.FC = () => (
  <group position={[0, -0.02, 0.06]} rotation={[0.22, 0, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.24, 0.30, 0.026]} />
      <meshStandardMaterial color="#d97706" roughness={0.65} />
    </mesh>
    <mesh position={[0.02, 0.01, 0.016]}>
      <boxGeometry args={[0.20, 0.25, 0.01]} />
      <meshStandardMaterial color="#ffffff" roughness={0.55} />
    </mesh>
    <mesh position={[0.02, 0.06, 0.023]}>
      <boxGeometry args={[0.14, 0.032, 0.004]} />
      <meshStandardMaterial color="#16a34a" roughness={0.4} />
    </mesh>
  </group>
);

export const HandRubberStampProp: React.FC = () => (
  <group position={[0, -0.05, 0.06]} rotation={[0.25, 0, 0]}>
    <mesh position={[0, 0.04, 0]} castShadow>
      <cylinderGeometry args={[0.024, 0.034, 0.11, 14]} />
      <meshStandardMaterial color="#78350f" roughness={0.5} />
    </mesh>
    <mesh position={[0, -0.03, 0]} castShadow>
      <boxGeometry args={[0.14, 0.035, 0.08]} />
      <meshStandardMaterial color="#1e293b" roughness={0.4} />
    </mesh>
    <mesh position={[0, -0.052, 0]}>
      <boxGeometry args={[0.135, 0.012, 0.075]} />
      <meshStandardMaterial color="#16a34a" roughness={0.6} />
    </mesh>
  </group>
);

// ---------------------------------------------------------------------------
// 2. Animated Cash Stack & Ticket Bundle Primitives
// ---------------------------------------------------------------------------
export const AnimatedCashPile3D: React.FC<{
  position: [number, number, number];
  tiers: number;
  scale?: number;
}> = ({ position, tiers, scale = 1 }) => {
  const count = Math.max(0, Math.round(tiers));
  return (
    <group position={position} scale={scale}>
      {Array.from({ length: count }).map((_, idx) => (
        <group
          key={idx}
          position={[(idx % 2) * 0.014, 0.036 + idx * 0.072, ((idx % 3) - 1) * 0.008]}
          rotation={[0, ((idx % 3) - 1) * 0.12, 0]}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.26, 0.068, 0.13]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#16a34a' : '#22c55e'} roughness={0.56} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.062, 0.072, 0.134]} />
            <meshStandardMaterial color="#fef08a" roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const TicketSheaf3D: React.FC<{
  position: [number, number, number];
  sheets?: number;
  accent?: string;
}> = ({ position, sheets = 6, accent = '#ef4444' }) => (
  <group position={position}>
    {Array.from({ length: Math.max(1, sheets) }).map((_, i) => (
      <group key={i} position={[((i % 3) - 1) * 0.012, 0.014 + i * 0.026, 0]} rotation={[0, ((i % 4) - 1.5) * 0.09, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.24, 0.018, 0.15]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#fef3c7' : '#ffffff'} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.010, -0.035]}>
          <boxGeometry args={[0.18, 0.003, 0.032]} />
          <meshStandardMaterial color={accent} roughness={0.5} />
        </mesh>
      </group>
    ))}
  </group>
);

// ---------------------------------------------------------------------------
// 3. Dressed Storefront Street & Stocked Convenience Store Interior
// ---------------------------------------------------------------------------
export const DressedStorefrontStreet3D: React.FC<{
  position?: [number, number, number];
  shopName?: string;
  townLabel?: string;
  shutterProgress?: number;
}> = ({ position = [0, 0, 0], shopName = 'GENERAL STORE', townLabel = 'SMALL TOWN USA', shutterProgress = 0 }) => {
  const signTex = useMemo(
    () =>
      makeCanvasTex(512, 160, (ctx, w, h) => {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        fitLine(ctx, shopName, w / 2, 74, w - 48, 46);
        ctx.fillStyle = '#e2e8f0';
        fitLine(ctx, townLabel, w / 2, 126, w - 48, 26);
      }),
    [shopName, townLabel]
  );

  const shut = clamp01(shutterProgress);

  return (
    <group position={position}>
      {/* Sky dome backdrop & warm afternoon horizon */}
      <mesh position={[0, 4.0, -7.2]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color="#7dd3fc" />
      </mesh>
      {/* Asphalt road + Raised concrete sidewalk + curb */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.2]} receiveShadow>
        <planeGeometry args={[20, 6.5]} />
        <meshStandardMaterial color="#334155" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.05, -2.1]} receiveShadow>
        <boxGeometry args={[20, 0.10, 4.4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.06, 0.06]}>
        <boxGeometry args={[20, 0.12, 0.14]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.8} />
      </mesh>
      {/* Streetlamp */}
      <group position={[-2.2, 0, -0.3]}>
        <mesh position={[0, 1.5, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.08, 3.0, 10]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0.25, 2.95, 0]}>
          <boxGeometry args={[0.5, 0.08, 0.08]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0.45, 2.82, 0]}>
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Main Brick Shop Facade */}
      <group position={[0, 0, -2.9]}>
        <mesh position={[0, 1.9, -0.6]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 3.8, 1.4]} />
          <meshStandardMaterial color="#b45309" roughness={0.78} />
        </mesh>
        {/* Parapet roof trim */}
        <mesh position={[0, 3.88, -0.55]}>
          <boxGeometry args={[5.6, 0.24, 1.55]} />
          <meshStandardMaterial color="#78350f" roughness={0.7} />
        </mesh>
        {/* Storefront Fascia Signboard */}
        <mesh position={[0, 2.92, 0.14]}>
          <planeGeometry args={[3.1, 0.78]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
        {/* Striped Awning */}
        <group position={[0, 2.28, 0.56]} rotation={[0.38, 0, 0]}>
          {Array.from({ length: 7 }).map((_, i) => (
            <mesh key={i} position={[-1.5 + i * 0.5, 0, 0]} castShadow>
              <boxGeometry args={[0.5, 0.08, 1.05]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#dc2626' : '#f8fafc'} roughness={0.6} />
            </mesh>
          ))}
        </group>
        {/* Left & Right Glowing Display Windows with interior shelf silhouettes */}
        {[-1.55, 1.55].map((wx, idx) => (
          <group key={idx} position={[wx, 1.28, 0.12]}>
            <mesh>
              <boxGeometry args={[1.25, 1.32, 0.08]} />
              <meshStandardMaterial color="#fef08a" emissive="#fde68a" emissiveIntensity={0.45} roughness={0.2} />
            </mesh>
            {[-0.25, 0.22].map((sy, j) => (
              <mesh key={j} position={[0, sy, 0.045]}>
                <boxGeometry args={[1.05, 0.08, 0.02]} />
                <meshStandardMaterial color="#78350f" />
              </mesh>
            ))}
          </group>
        ))}
        {/* Glass Entrance Door + Dynamic Shutter */}
        <group position={[0, 1.08, 0.12]}>
          <mesh>
            <boxGeometry args={[1.15, 2.1, 0.08]} />
            <meshStandardMaterial color="#38bdf8" emissive="#fef08a" emissiveIntensity={0.22} roughness={0.18} />
          </mesh>
          {/* Door frame */}
          <mesh position={[-0.58, 0, 0.04]}>
            <boxGeometry args={[0.08, 2.15, 0.10]} />
            <meshStandardMaterial color="#451a03" />
          </mesh>
          <mesh position={[0.58, 0, 0.04]}>
            <boxGeometry args={[0.08, 2.15, 0.10]} />
            <meshStandardMaterial color="#451a03" />
          </mesh>
          {/* Sliding corrugated shutter when closing */}
          {shut > 0.02 && (
            <mesh position={[0, 1.05 - shut * 1.05, 0.08]} castShadow>
              <boxGeometry args={[1.12, Math.max(0.05, shut * 2.1), 0.06]} />
              <meshStandardMaterial color="#64748b" metalness={0.55} roughness={0.45} />
            </mesh>
          )}
        </group>
        {/* Neighboring sidewalk storefront silhouettes for town depth */}
        <mesh position={[-4.5, 1.65, -0.8]}>
          <boxGeometry args={[3.2, 3.3, 1.4]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.85} />
        </mesh>
        <mesh position={[4.5, 1.85, -0.8]}>
          <boxGeometry args={[3.2, 3.7, 1.4]} />
          <meshStandardMaterial color="#d97706" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
};

export const DressedStoreInterior3D: React.FC<{
  registerHighlight?: number;
}> = ({ registerHighlight = 0 }) => {
  const posterTex = useMemo(
    () =>
      makeCanvasTex(320, 220, (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        fitLine(ctx, 'LOTTERY PLAY HERE', w / 2, 92, w - 40, 32);
        ctx.fillStyle = '#4ade80';
        fitLine(ctx, 'NEW WINDFALL RULES', w / 2, 155, w - 40, 22);
      }),
    []
  );

  return (
    <group>
      {/* Enclosed store interior (checkered warm floor, cream wall, wood wainscot) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 14]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.4, 0]}>
        <planeGeometry args={[12, 14]} />
        <meshStandardMaterial color="#fffbeb" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.2, -3.5]} receiveShadow>
        <boxGeometry args={[12, 4.4, 0.2]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.45, -3.38]}>
        <boxGeometry args={[11.8, 0.90, 0.06]} />
        <meshStandardMaterial color="#92400e" roughness={0.7} />
      </mesh>
      <mesh position={[-5.2, 2.2, 1.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 14]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.85} />
      </mesh>
      <mesh position={[5.2, 2.2, 1.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 14]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.2, 6.8]}>
        <boxGeometry args={[12, 4.4, 0.2]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.85} />
      </mesh>

      {/* Store Service Counter */}
      <group position={[0, 0, -0.58]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.92, 0.82]} />
          <meshStandardMaterial color="#9a3412" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.92, 0.06, 0.90]} />
          <meshStandardMaterial color="#fed7aa" roughness={0.45} />
        </mesh>
        {/* Cash Register on Right Side of Counter */}
        <group position={[0.88, 0.97, 0.06]}>
          <mesh position={[0, 0.10, 0]} castShadow>
            <boxGeometry args={[0.42, 0.20, 0.36]} />
            <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.27, -0.06]}>
            <boxGeometry args={[0.30, 0.16, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.27, -0.015]}>
            <planeGeometry args={[0.24, 0.11]} />
            <meshBasicMaterial color={registerHighlight > 0 ? '#4ade80' : '#38bdf8'} />
          </mesh>
        </group>
        {/* Countertop Lottery Brochure / Ticket Display Rack on Left */}
        <group position={[-0.88, 0.97, 0.10]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[0.44, 0.32, 0.24]} />
            <meshStandardMaterial color="#b45309" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.22, 0.125]} rotation={[-0.18, 0, 0]}>
            <boxGeometry args={[0.28, 0.22, 0.02]} />
            <meshStandardMaterial color="#fef08a" roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Stocked Back Shelves + Bottled/Boxed Goods + Lottery Poster */}
      <mesh position={[0, 2.35, -3.35]}>
        <planeGeometry args={[1.45, 0.95]} />
        <meshBasicMaterial map={posterTex} />
      </mesh>
      {[-1.75, 1.75].map((sx, idx) => (
        <group key={idx} position={[sx, 1.15, -2.7]}>
          <mesh castShadow>
            <boxGeometry args={[1.38, 2.3, 0.44]} />
            <meshStandardMaterial color="#78350f" roughness={0.7} />
          </mesh>
          {[0.38, 0.96, 1.54].map((ry, j) => (
            <group key={j} position={[0, ry - 1.05, 0.12]}>
              {[-0.42, -0.14, 0.14, 0.42].map((bx, k) => (
                <mesh key={k} position={[bx, 0.10, 0.04]} castShadow>
                  <boxGeometry args={[0.20, 0.22, 0.18]} />
                  <meshStandardMaterial
                    color={['#ef4444', '#3b82f6', '#22c55e', '#f59e0b'][(j + k) % 4]}
                    roughness={0.5}
                  />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------------------
// 4. Shutter Booth Closure Rig (Physically animates OPEN -> CLOSED shutdown!)
// ---------------------------------------------------------------------------
export const KineticShutterBooth3D: React.FC<{
  position?: [number, number, number];
  progress: number;
  boothTitle?: string;
  closedLabel?: string;
}> = ({ position = [0, 0, 0], progress, boothTitle = 'STATE LOTTERY', closedLabel = 'SHUT DOWN' }) => {
  const p = clamp01(progress);
  const shutterDrop = clamp01((p - 0.15) / 0.55);
  const lockPop = clamp01((p - 0.70) / 0.22);

  const headerTex = useMemo(
    () =>
      makeCanvasTex(512, 128, (ctx, w, h) => {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        fitLine(ctx, boothTitle, w / 2, 82, w - 40, 46);
      }),
    [boothTitle]
  );

  const closedTex = useMemo(
    () =>
      makeCanvasTex(512, 160, (ctx, w, h) => {
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        fitLine(ctx, closedLabel, w / 2, 102, w - 40, 58);
      }),
    [closedLabel]
  );

  return (
    <group position={position}>
      {/* Booth Columns + Header */}
      <mesh position={[-1.08, 1.35, 0]} castShadow>
        <boxGeometry args={[0.24, 2.7, 0.9]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.55} />
      </mesh>
      <mesh position={[1.08, 1.35, 0]} castShadow>
        <boxGeometry args={[0.24, 2.7, 0.9]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.55} />
      </mesh>
      <mesh position={[0, 2.52, 0.04]} castShadow>
        <boxGeometry args={[2.4, 0.46, 0.94]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.52, 0.52]}>
        <planeGeometry args={[1.82, 0.36]} />
        <meshBasicMaterial map={headerTex} />
      </mesh>
      {/* Lower Counter Base + Interior Terminal Screen (dims as shutter shuts) */}
      <mesh position={[0, 0.46, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.92, 0.86]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.38, -0.15]}>
        <boxGeometry args={[0.75, 0.52, 0.25]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.38, -0.02]}>
        <planeGeometry args={[0.62, 0.40]} />
        <meshBasicMaterial color={shutterDrop < 0.7 ? '#38bdf8' : '#334155'} />
      </mesh>
      {/* Animated Rolling Steel Shutter */}
      <mesh position={[0, 2.26 - shutterDrop * 0.66, 0.38]} castShadow>
        <boxGeometry args={[1.92, Math.max(0.14, 0.14 + shutterDrop * 1.24), 0.08]} />
        <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.42} />
      </mesh>
      {/* Horizontal Shutter Ribs */}
      {[0.25, 0.5, 0.75].map((fCut, i) =>
        shutterDrop > fCut ? (
          <mesh key={i} position={[0, 2.26 - shutterDrop * 1.32 * fCut, 0.43]}>
            <boxGeometry args={[1.90, 0.035, 0.02]} />
            <meshStandardMaterial color="#334155" metalness={0.5} />
          </mesh>
        ) : null
      )}
      {/* Red Shut Down Seal + Padlock Popping Onto Shutter */}
      {lockPop > 0.02 && (
        <group position={[0, 1.48, 0.48]} scale={lockPop} rotation={[0, 0, -0.06]}>
          <mesh castShadow>
            <boxGeometry args={[1.45, 0.46, 0.06]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.034]}>
            <planeGeometry args={[1.38, 0.40]} />
            <meshBasicMaterial map={closedTex} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---------------------------------------------------------------------------
// 5. Tiered Pool Cascade (Shows Jackpot Money Spilling Down Into Lower Tiers!)
// ---------------------------------------------------------------------------
export const TierFlowCascade3D: React.FC<{
  position?: [number, number, number];
  progress: number;
  frame: number;
  topLabel?: string;
  bottomLabel?: string;
}> = ({ position = [0, 0, 0], progress, frame, topLabel = 'JACKPOT $5M CAP', bottomLabel = '$1 TICKET -> $1.12!' }) => {
  const p = clamp01(progress);
  const pour = clamp01((p - 0.18) / 0.70);

  const labelTex = useMemo(
    () =>
      makeCanvasTex(512, 160, (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        fitLine(ctx, topLabel, w / 2, 68, w - 40, 36);
        ctx.fillStyle = '#4ade80';
        fitLine(ctx, bottomLabel, w / 2, 124, w - 40, 34);
      }),
    [topLabel, bottomLabel]
  );

  return (
    <group position={position}>
      {/* Stand Base + Console Header */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.25, 0.84, 0.95]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.38, -0.22]} castShadow>
        <boxGeometry args={[2.10, 0.62, 0.12]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.38, -0.15]}>
        <planeGeometry args={[1.95, 0.52]} />
        <meshBasicMaterial map={labelTex} />
      </mesh>
      {/* Top $5M Jackpot Hopper Tank */}
      <mesh position={[0, 1.78, 0.02]} castShadow>
        <cylinderGeometry args={[0.42, 0.24, 0.44, 18]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.45} roughness={0.35} />
      </mesh>
      {/* Diagonal Chutes Flowing Out Left, Center, Right */}
      {[-0.58, 0, 0.58].map((bx, i) => (
        <group key={i}>
          <mesh position={[bx * 0.52, 1.38, 0.04]} rotation={[0, 0, bx * -0.65]}>
            <boxGeometry args={[0.10, 0.56, 0.10]} />
            <meshStandardMaterial color="#64748b" metalness={0.5} roughness={0.35} />
          </mesh>
          {/* Animated Falling Gold Coins Traveling Down Each Chute */}
          {[0, 1, 2].map((ci) => {
            const cPhase = ((frame * 0.045 + ci * 0.33 + i * 0.2) % 1) * (pour > 0.05 ? 1 : 0);
            if (pour <= 0.05) return null;
            return (
              <mesh
                key={ci}
                position={[bx * cPhase, 1.62 - cPhase * 0.58, 0.12]}
                rotation={[Math.PI / 2, 0, 0]}
                castShadow
              >
                <cylinderGeometry args={[0.065, 0.065, 0.025, 14]} />
                <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.25} />
              </mesh>
            );
          })}
          {/* Lower Prize Buckets Filling With Rising Gold Coins + Green Stacks */}
          <AnimatedCashPile3D position={[bx, 0.84, 0.08]} tiers={1 + Math.round(pour * 4)} scale={0.78} />
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------------------
// 6. Corporate Rule Loophole Gears (Shows Teeth Gap Leaking Cash Out!)
// ---------------------------------------------------------------------------
export const KineticGearLoophole3D: React.FC<{
  position?: [number, number, number];
  progress: number;
  frame: number;
  machineLabel?: string;
}> = ({ position = [0, 0, 0], progress, frame, machineLabel = 'LOTTERY PAYOUT ENGINE' }) => {
  const spin = frame * 0.035;
  const leakWave = clamp01((progress - 0.15) / 0.7);

  const plateTex = useMemo(
    () =>
      makeCanvasTex(512, 128, (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        fitLine(ctx, machineLabel, w / 2, 62, w - 36, 36);
        ctx.fillStyle = '#f87171';
        fitLine(ctx, 'MATH GAP LEAK ->', w / 2, 108, w - 36, 26);
      }),
    [machineLabel]
  );

  const GearWheel: React.FC<{ pos: [number, number, number]; r: number; rot: number; broken?: boolean; col: string }> = ({
    pos,
    r,
    rot,
    broken,
    col,
  }) => (
    <group position={pos} rotation={[0, 0, rot]}>
      <mesh castShadow>
        <cylinderGeometry args={[r, r, 0.12, 20]} />
        <meshStandardMaterial color={col} metalness={0.5} roughness={0.35} />
      </mesh>
      {Array.from({ length: 10 }).map((_, ti) => {
        // Leave an obvious missing-tooth RED GAP when broken=true!
        if (broken && (ti === 0 || ti === 1 || ti === 2)) return null;
        const ang = (ti / 10) * Math.PI * 2;
        return (
          <mesh
            key={ti}
            position={[Math.cos(ang) * (r + 0.08), 0, Math.sin(ang) * (r + 0.08)]}
            rotation={[0, -ang, 0]}
          >
            <boxGeometry args={[0.14, 0.12, 0.09]} />
            <meshStandardMaterial color={col} metalness={0.5} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );

  return (
    <group position={position}>
      {/* Corporate Glass-Steel Wall Backdrop + Pedestal */}
      <mesh position={[0, 1.55, -0.35]} castShadow>
        <boxGeometry args={[2.55, 2.3, 0.35]} />
        <meshStandardMaterial color="#1e293b" metalness={0.35} roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.36, -0.15]}>
        <planeGeometry args={[2.15, 0.50]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {/* Rotating Gears (Flipped into XY plane) */}
      <group rotation={[Math.PI / 2, 0, 0]} position={[0, 1.52, -0.08]}>
        <GearWheel pos={[-0.48, 0, 0]} r={0.38} rot={spin} col="#3b82f6" />
        <GearWheel pos={[0.48, 0, 0]} r={0.38} rot={-spin + 0.25} broken col="#ef4444" />
      </group>
      {/* Glowing Red Open Gap Highlight */}
      <mesh position={[0.48, 1.18, 0.02]}>
        <boxGeometry args={[0.36, 0.22, 0.08]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.85} transparent opacity={0.55} />
      </mesh>
      {/* Cash Bundles Physically Spilling Out of the Broken Gap into Floor Tray */}
      {[0, 1, 2].map((bi) => {
        const drop = ((frame * 0.04 + bi * 0.33) % 1) * (leakWave > 0.05 ? 1 : 0);
        if (leakWave <= 0.05) return null;
        return (
          <mesh key={bi} position={[0.48 + (bi - 1) * 0.14, 1.15 - drop * 0.72, 0.18]} rotation={[drop * 2, drop, 0]}>
            <boxGeometry args={[0.20, 0.06, 0.10]} />
            <meshStandardMaterial color="#22c55e" roughness={0.5} />
          </mesh>
        );
      })}
      <AnimatedCashPile3D position={[0.48, 0.02, 0.22]} tiers={2 + Math.round(leakWave * 5)} scale={0.88} />
    </group>
  );
};

// ---------------------------------------------------------------------------
// 7. Kinetic Ticket Sorting Table & 10-Hour Sweeping Clock
// ---------------------------------------------------------------------------
export const KineticSortingTable3D: React.FC<{
  position?: [number, number, number];
  progress: number;
  frame: number;
}> = ({ position = [0, 0, 0], progress, frame }) => {
  const p = clamp01(progress);
  const unsortedSheets = Math.max(2, Math.round((1 - p) * 10) + 2);
  const sortedSheets = Math.max(2, Math.round(p * 12) + 2);
  const slideX = Math.sin(frame * 0.24) * 0.32;
  const hourAngle = -p * Math.PI * 1.65;
  const minuteAngle = -p * Math.PI * 14.0;

  return (
    <group position={position}>
      {/* Open-leg kitchen table centered at z=0.64 (Actor sits at z=0 with knees cleanly UNDER y=0.72 apron!) */}
      <group position={[0, 0, 0.64]}>
        {/* Tabletop */}
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.76, 0.06, 0.80]} />
          <meshStandardMaterial color="#b45309" roughness={0.52} />
        </mesh>
        {/* Outer Corner Legs ONLY (zero center leg blocking actor shins!) */}
        {[
          [-0.80, -0.32],
          [0.80, -0.32],
          [-0.80, 0.32],
          [0.80, 0.32],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.36, lz]} castShadow>
            <boxGeometry args={[0.07, 0.72, 0.07]} />
            <meshStandardMaterial color="#78350f" roughness={0.6} />
          </mesh>
        ))}

        {/* Unsorted Ticket Stack (Left) shrinking + Sorted Stack (Right) growing */}
        <TicketSheaf3D position={[-0.48, 0.77, -0.04]} sheets={unsortedSheets} accent="#ef4444" />
        <TicketSheaf3D position={[0.48, 0.77, -0.04]} sheets={sortedSheets} accent="#16a34a" />
        {/* Individual Sliding Ticket Actively Moving Across Table */}
        <mesh position={[slideX, 0.785, 0.14]} rotation={[0, slideX * 0.3, 0]} castShadow>
          <boxGeometry args={[0.20, 0.015, 0.13]} />
          <meshStandardMaterial color="#fef08a" roughness={0.55} />
        </mesh>
        {/* Warm Kitchen Mug & Desk Lamp */}
        <mesh position={[0.72, 0.84, -0.18]} castShadow>
          <cylinderGeometry args={[0.05, 0.045, 0.12, 12]} />
          <meshStandardMaterial color="#e11d48" roughness={0.4} />
        </mesh>
      </group>

      {/* Chair Placed Behind Actor (z = 0.0) */}
      <group position={[0, 0, -0.06]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.48, 0.06, 0.46]} />
          <meshStandardMaterial color="#78350f" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.76, -0.20]} castShadow>
          <boxGeometry args={[0.48, 0.60, 0.07]} />
          <meshStandardMaterial color="#78350f" roughness={0.65} />
        </mesh>
      </group>

      {/* Large Wall Clock Behind Kitchen Table Visibly Sweeping Hours */}
      <group position={[0.62, 1.98, -0.82]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.08, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.042]}>
          <circleGeometry args={[0.31, 24]} />
          <meshBasicMaterial color="#fffbeb" />
        </mesh>
        {/* Minute hand */}
        <mesh position={[Math.sin(minuteAngle) * 0.10, Math.cos(minuteAngle) * 0.10, 0.048]} rotation={[0, 0, -minuteAngle]}>
          <boxGeometry args={[0.022, 0.22, 0.01]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        {/* Hour hand */}
        <mesh position={[Math.sin(hourAngle) * 0.07, Math.cos(hourAngle) * 0.07, 0.052]} rotation={[0, 0, -hourAngle]}>
          <boxGeometry args={[0.032, 0.15, 0.01]} />
          <meshBasicMaterial color="#dc2626" />
        </mesh>
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// 8. Evidence Audit Desk + Sweeping Magnifier + Hinged Verdict Stamp
// ---------------------------------------------------------------------------
export const EvidenceAuditDesk3D: React.FC<{
  position?: [number, number, number];
  progress: number;
  frame?: number;
  stampLabel?: string;
}> = ({ position = [0, 0, 0], progress, stampLabel = 'ALL LEGAL!' }) => {
  const p = clamp01(progress);
  const stamped = p >= 0.54;

  const stampTex = useMemo(
    () =>
      makeCanvasTex(360, 140, (ctx, w, h) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#15803d';
        fitLine(ctx, stampLabel, w / 2, 88, w - 36, 48);
      }),
    [stampLabel]
  );

  return (
    <group position={position}>
      {/* Office Desk (open legs so actors standing beside/behind sit naturally) */}
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.05, 0.76, 0.88]} />
        <meshStandardMaterial color="#475569" roughness={0.55} />
      </mesh>
      {/* Ticket Sheaf Being Audited */}
      <TicketSheaf3D position={[-0.42, 0.76, 0.04]} sheets={8} accent="#2563eb" />
      {/* Open Rulebook Document */}
      <mesh position={[0.30, 0.775, 0.06]} receiveShadow>
        <boxGeometry args={[0.72, 0.03, 0.52]} />
        <meshStandardMaterial color="#ffffff" roughness={0.55} />
      </mesh>
      {/* Stamp Imprint Appearing Directly on Open Rulebook After Actor's Stamp Slam */}
      {stamped && (
        <mesh position={[0.30, 0.795, 0.06]} rotation={[-Math.PI / 2, 0, -0.06]}>
          <planeGeometry args={[0.58, 0.24]} />
          <meshBasicMaterial map={stampTex} />
        </mesh>
      )}
    </group>
  );
};

// ---------------------------------------------------------------------------
// 9. Kinetic Ticket-to-Cash Exchange Counter (Buying Tickets -> Rising Payout!)
// ---------------------------------------------------------------------------
export const TicketExchangeCounter3D: React.FC<{
  position?: [number, number, number];
  progress: number;
  inLabel?: string;
  outLabel?: string;
  startTiers?: number;
  endTiers?: number;
}> = ({
  position = [0, 0, 0],
  progress,
  inLabel = 'BUY TICKETS',
  outLabel = 'PAYOUT!',
  startTiers = 2,
  endTiers = 6,
}) => {
  const p = clamp01(progress);
  const ticketGrow = clamp01(p / 0.45);
  const payoutGrow = clamp01((p - 0.40) / 0.50);

  const screenTex = useMemo(
    () =>
      makeCanvasTex(420, 140, (ctx, w, h) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        fitLine(ctx, inLabel, w / 2, 56, w - 36, 30);
        ctx.fillStyle = '#4ade80';
        fitLine(ctx, outLabel, w / 2, 108, w - 36, 34);
      }),
    [inLabel, outLabel]
  );

  return (
    <group position={position}>
      {/* Wood Countertop */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.35, 0.88, 1.05]} />
        <meshStandardMaterial color="#b45309" roughness={0.56} />
      </mesh>
      <mesh position={[0, 0.90, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.45, 0.05, 1.12]} />
        <meshStandardMaterial color="#fed7aa" roughness={0.44} />
      </mesh>
      {/* Ticket Dispenser Terminal Center-Back */}
      <group position={[0, 0.925, -0.26]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <boxGeometry args={[0.72, 0.48, 0.34]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.56, -0.02]}>
          <boxGeometry args={[1.05, 0.36, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.56, 0.025]}>
          <planeGeometry args={[0.96, 0.30]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>
      </group>
      {/* Left Side: Animated Ticket Sheaf Printing / Piling Up */}
      <TicketSheaf3D
        position={[-0.56, 0.925, 0.14]}
        sheets={Math.max(1, Math.round(2 + ticketGrow * 9))}
        accent="#f59e0b"
      />
      {/* Right Side: Rising Cash Payout Tower */}
      <AnimatedCashPile3D
        position={[0.56, 0.925, 0.14]}
        tiers={Math.max(1, Math.round(startTiers + payoutGrow * (endTiers - startTiers)))}
        scale={1.08}
      />
    </group>
  );
};
