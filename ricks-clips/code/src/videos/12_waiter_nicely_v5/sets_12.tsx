// Custom tactile 3D micro-sets for 12_waiter_nicely (Dunblane curry house + Scottish Employment Tribunal)
import React from 'react';
import * as THREE from 'three';
import { staticFile } from 'remotion';

const TEX_CACHE = new Map<string, THREE.CanvasTexture>();
const PBR_CACHE = new Map<string, { map: THREE.Texture; roughnessMap: THREE.Texture; normalMap: THREE.Texture }>();

function getPbrSet(slug: string, repeatX = 3, repeatY = 3) {
  const key = `${slug}:${repeatX}x${repeatY}`;
  const cached = PBR_CACHE.get(key);
  if (cached) return cached;
  const loader = new THREE.TextureLoader();
  const prep = (file: string, srgb: boolean) => {
    const t = loader.load(staticFile(`assets/textures/${slug}/${file}`));
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const set = {
    map: prep('diffuse.jpg', true),
    roughnessMap: prep('rough.jpg', false),
    normalMap: prep('normal.jpg', false),
  };
  PBR_CACHE.set(key, set);
  return set;
}

function makeSignTex(key: string, bg: string, border: string, line1: string, line2?: string, textColor = '#fef3c7'): THREE.CanvasTexture {
  const cached = TEX_CACHE.get(key);
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 320;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = border;
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, c.width - 28, c.height - 28);
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (line2) {
    ctx.font = 'bold 58px Georgia, serif';
    ctx.fillText(line1, c.width / 2, c.height * 0.40, c.width - 84);
    ctx.font = 'bold 38px system-ui, sans-serif';
    ctx.fillStyle = border;
    ctx.fillText(line2, c.width / 2, c.height * 0.72, c.width - 84);
  } else {
    ctx.font = 'bold 66px Georgia, serif';
    ctx.fillText(line1, c.width / 2, c.height / 2, c.width - 84);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  TEX_CACHE.set(key, tex);
  return tex;
}

function makeSheetTex(key: string, title: string, body: string, stamp?: string, accent = '#b91c1c'): THREE.CanvasTexture {
  const cached = TEX_CACHE.get(key);
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 680;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f8f2e4';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#9ca3af';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, c.width - 32, c.height - 32);
  ctx.fillStyle = '#1f2937';
  ctx.textAlign = 'center';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(title, c.width / 2, 96);
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(body, c.width / 2, 220);
  // Subtle doc lines
  ctx.fillStyle = '#cbd5e1';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(62, 300 + i * 38, c.width - 124, 10);
  }
  if (stamp) {
    ctx.save();
    ctx.translate(c.width / 2, 540);
    ctx.rotate(-0.14);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 10;
    ctx.strokeRect(-140, -44, 280, 88);
    ctx.fillStyle = accent;
    ctx.font = 'bold 46px Impact, sans-serif';
    ctx.fillText(stamp, 0, 14);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  TEX_CACHE.set(key, tex);
  return tex;
}

export const CurryPlateStack: React.FC<{
  position: [number, number, number];
  count?: number;
  dirty?: boolean;
  wobble?: number;
}> = ({ position, count = 5, dirty = true, wobble = 0 }) => (
  <group position={position}>
    {Array.from({ length: count }).map((_, i) => {
      const isTop = i === count - 1;
      const dx = isTop ? wobble * 0.08 : 0;
      const rz = isTop ? wobble * 0.14 : 0;
      return (
        <group key={i} position={[dx, i * 0.045, 0]} rotation={[0, 0, rz]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.125, 0.032, 20]} />
            <meshStandardMaterial color="#f5f5f4" roughness={0.28} metalness={0.05} />
          </mesh>
          {dirty && (
            <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.115, 18]} />
              <meshStandardMaterial color="#c26a19" roughness={0.45} opacity={0.85} transparent />
            </mesh>
          )}
        </group>
      );
    })}
  </group>
);

export const KitchenPassSet: React.FC<{
  frame: number;
  doorOpen?: number;
  shadowAdvance?: number;
  plateWobble?: number;
  apronFolded?: number;
  quiet?: boolean;
}> = ({ frame, doorOpen = 0, shadowAdvance = 0, plateWobble = 0, apronFolded = 0, quiet = false }) => {
  const steamPulse = Math.sin(frame * 0.09) * 0.08;
  const lampSway = quiet ? Math.sin(frame * 0.04) * 0.045 : Math.sin(frame * 0.025) * 0.015;
  const floorPbr = getPbrSet('brown_floor_tiles', 5, 5);
  const plasterPbr = getPbrSet('beige_wall_002', 4, 2);
  return (
    <group>
      {/* Real Poly Haven CC0 tiled kitchen floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial map={floorPbr.map} roughnessMap={floorPbr.roughnessMap} normalMap={floorPbr.normalMap} color="#a8988e" roughness={0.85} />
      </mesh>
      {/* Terracotta-tinted Poly Haven plaster back wall + ceiling closure */}
      <mesh position={[0, 2.2, -2.5]} receiveShadow>
        <boxGeometry args={[12, 4.8, 0.25]} />
        <meshStandardMaterial map={plasterPbr.map} roughnessMap={plasterPbr.roughnessMap} normalMap={plasterPbr.normalMap} color="#b85a38" roughness={0.9} />
      </mesh>
      {/* Cream kitchen ceramic backsplash band */}
      <mesh position={[0, 1.35, -2.35]}>
        <boxGeometry args={[10.5, 1.65, 0.06]} />
        <meshStandardMaterial color="#d6c8b6" roughness={0.35} />
      </mesh>
      {/* Side walls & ceiling */}
      <mesh position={[-4.8, 2.2, 1.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8.5, 4.8, 0.25]} />
        <meshStandardMaterial color="#6e321f" roughness={0.88} />
      </mesh>
      <mesh position={[4.8, 2.2, 1.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8.5, 4.8, 0.25]} />
        <meshStandardMaterial color="#6e321f" roughness={0.88} />
      </mesh>
      <mesh position={[0, 4.4, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#3f271f" roughness={0.95} />
      </mesh>

      {/* Stainless steel pass counter */}
      <group position={[0, 0, -0.35]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.88, 0.88]} />
          <meshStandardMaterial color="#64748b" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.95, 0.08, 0.96]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.22} metalness={0.78} />
        </mesh>
      </group>

      {/* Copper kadhai + rising steam (hidden when quiet ending) */}
      {!quiet && (
        <group position={[-1.45, 0.96, -1.6]}>
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.24, 0.28, 20]} />
            <meshStandardMaterial color="#b45309" roughness={0.32} metalness={0.72} />
          </mesh>
          <mesh position={[0, 0.48 + steamPulse, 0]}>
            <sphereGeometry args={[0.19, 10, 10]} />
            <meshBasicMaterial color="#fef3c7" transparent opacity={0.24} />
          </mesh>
          <mesh position={[0.08, 0.78 - steamPulse * 0.6, 0]}>
            <sphereGeometry args={[0.24, 10, 10]} />
            <meshBasicMaterial color="#fef3c7" transparent opacity={0.14} />
          </mesh>
        </group>
      )}

      {/* Brass order spike on right of pass */}
      <group position={[1.38, 0.96, -0.25]}>
        <mesh position={[0, 0.015, 0]}>
          <cylinderGeometry args={[0.08, 0.09, 0.03, 14]} />
          <meshStandardMaterial color="#d9a441" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.008, 0.012, 0.24, 8]} />
          <meshStandardMaterial color="#f5d07a" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Swinging porthole door on left-back */}
      <group position={[-2.15, 0, -2.28]} rotation={[0, -doorOpen * 0.65, 0]}>
        <mesh position={[0.48, 1.12, 0]} castShadow>
          <boxGeometry args={[0.96, 2.24, 0.08]} />
          <meshStandardMaterial color="#4a2518" roughness={0.62} />
        </mesh>
        {/* Porthole window looking into Scottish dusk blue */}
        <mesh position={[0.48, 1.56, 0.05]}>
          <circleGeometry args={[0.22, 20]} />
          <meshBasicMaterial color="#5a6e82" />
        </mesh>
      </group>

      {/* Dusk window on right-back */}
      <group position={[2.25, 1.85, -2.32]}>
        <mesh>
          <boxGeometry args={[1.45, 1.35, 0.08]} />
          <meshStandardMaterial color="#271c19" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.25, 1.15]} />
          <meshBasicMaterial color="#475569" />
        </mesh>
      </group>

      {/* Hanging tungsten brass pendant lamp (raised cleanly above sign line, softer glare) */}
      <group position={[0, 3.65, -0.25]} rotation={[0, 0, lampSway]}>
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.52, 8]} />
          <meshStandardMaterial color="#1f2937" metalness={0.6} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <coneGeometry args={[0.30, 0.20, 20]} />
          <meshStandardMaterial color="#d9772b" metalness={0.72} roughness={0.28} />
        </mesh>
        <pointLight position={[0, -0.78, 0.15]} intensity={quiet ? 4.2 : 5.8} distance={7.5} color="#ffcb88" />
      </group>

      {/* Optional dirty plate wobble / routine stack on pass */}
      {!quiet && <CurryPlateStack position={[0.25, 0.96, -0.25]} count={5} dirty wobble={plateWobble} />}
      {!quiet && <CurryPlateStack position={[-0.75, 0.96, -0.38]} count={4} dirty={false} />}

      {/* Ominous dark manager shadow creeping on back backsplash */}
      {shadowAdvance > 0.01 && (
        <mesh position={[1.45 - shadowAdvance * 1.15, 1.25, -2.28]}>
          <planeGeometry args={[0.85, 2.0]} />
          <meshBasicMaterial color="#0b0908" transparent opacity={0.62 * shadowAdvance} />
        </mesh>
      )}

      {/* Neatly folded waiter apron resting square on stainless pass */}
      {apronFolded > 0.01 && (
        <mesh position={[0.0, 0.99, -0.18]} castShadow>
          <boxGeometry args={[0.52, 0.06, 0.36]} />
          <meshStandardMaterial color="#111827" roughness={0.88} />
        </mesh>
      )}

      {/* Brass kitchen header plaque (9:16-safe width, clear below pendant lamp!) */}
      <mesh position={[0.0, 2.28, -2.32]}>
        <planeGeometry args={[1.68, 0.42]} />
        <meshBasicMaterial map={makeSignTex('india_gate_k', '#3b1518', '#d9a441', "MR SINGH'S", 'INDIA GATE KITCHEN', '#fef3c7')} />
      </mesh>
    </group>
  );
};

export const IndiaGateFacadeSet: React.FC = () => {
  const cobble = getPbrSet('cobblestone_01', 6, 5);
  const brick = getPbrSet('brick_4', 3, 2);
  return (
  <group>
    {/* Real Poly Haven CC0 wet Scottish cobblestone pavement */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[18, 16]} />
      <meshStandardMaterial map={cobble.map} roughnessMap={cobble.roughnessMap} normalMap={cobble.normalMap} color="#9aa7b8" roughness={0.52} metalness={0.18} />
    </mesh>
    {/* Dusk twilight sky wall */}
    <mesh position={[0, 3.6, -4.5]}>
      <planeGeometry args={[20, 9]} />
      <meshBasicMaterial color="#3b4d63" />
    </mesh>
    {/* Real Poly Haven CC0 Scottish brickwork shopfront */}
    <mesh position={[0, 2.2, -2.3]} castShadow receiveShadow>
      <boxGeometry args={[7.8, 4.6, 1.4]} />
      <meshStandardMaterial map={brick.map} roughnessMap={brick.roughnessMap} normalMap={brick.normalMap} color="#b5a79e" roughness={0.92} />
    </mesh>
    {/* Warm glowing amber dining windows */}
    <mesh position={[-1.65, 1.35, -1.58]}>
      <planeGeometry args={[1.9, 1.6]} />
      <meshBasicMaterial color="#f59e0b" />
    </mesh>
    <mesh position={[1.65, 1.35, -1.58]}>
      <planeGeometry args={[1.9, 1.6]} />
      <meshBasicMaterial color="#ea580c" />
    </mesh>
    {/* Burgundy recessed doorway */}
    <mesh position={[0, 1.12, -1.57]}>
      <boxGeometry args={[1.15, 2.25, 0.12]} />
      <meshStandardMaterial color="#451a1d" roughness={0.55} />
    </mesh>
    {/* Awning */}
    <mesh position={[0, 2.38, -1.25]} rotation={[0.25, 0, 0]} castShadow>
      <boxGeometry args={[6.4, 0.16, 0.95]} />
      <meshStandardMaterial color="#7f1d1d" roughness={0.78} />
    </mesh>
    {/* Brass fascia signboard (9:16-safe width) */}
    <mesh position={[0, 2.98, -1.52]}>
      <planeGeometry args={[2.15, 0.48]} />
      <meshBasicMaterial map={makeSignTex('india_gate_ext', '#2c0f12', '#d9a441', "MR SINGH'S INDIA GATE", 'DUNBLANE · SCOTLAND', '#fef3c7')} />
    </mesh>
    {/* Warm doorway lantern */}
    <pointLight position={[0, 2.15, -0.7]} intensity={8} distance={7} color="#ffb970" />
  </group>
  );
};

export const EmptyBinderDeskSet: React.FC<{ progress: number }> = ({ progress }) => {
  const flipOpen = Math.min(1, progress * 1.4);
  const wood = getPbrSet('oak_wood_planks', 2, 2);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#271c19" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.4, -2.5]}>
        <planeGeometry args={[10, 5.2]} />
        <meshStandardMaterial color="#3b2720" roughness={0.85} />
      </mesh>
      {/* Real Poly Haven CC0 scarred oak desk */}
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.12, 1.8]} />
        <meshStandardMaterial map={wood.map} roughnessMap={wood.roughnessMap} normalMap={wood.normalMap} color="#a6744c" roughness={0.72} />
      </mesh>
      <mesh position={[-1.4, 0.42, 0]}>
        <boxGeometry args={[0.16, 0.84, 1.5]} />
        <meshStandardMaterial color="#3f2716" />
      </mesh>
      <mesh position={[1.4, 0.42, 0]}>
        <boxGeometry args={[0.16, 0.84, 1.5]} />
        <meshStandardMaterial color="#3f2716" />
      </mesh>
      {/* Ring binder opening cleanly */}
      <group position={[0, 0.94, 0.05]}>
        {/* Back leatherette cover */}
        <mesh position={[-0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.72, 0.03, 0.92]} />
          <meshStandardMaterial color="#1f2937" roughness={0.62} />
        </mesh>
        {/* Front swinging cover */}
        <group position={[0, 0.02, 0]} rotation={[0, 0, Math.PI * (0.12 + flipOpen * 0.84)]}>
          <mesh position={[-0.36, 0, 0]}>
            <boxGeometry args={[0.72, 0.03, 0.92]} />
            <meshStandardMaterial color="#1e293b" roughness={0.62} />
          </mesh>
        </group>
        {/* Metal rings */}
        {[-0.25, 0, 0.25].map((z, i) => (
          <mesh key={i} position={[0, 0.06, z]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.048, 0.008, 8, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
        {/* Two bare empty sheets */}
        <mesh position={[-0.38, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.58, 0.78]} />
          <meshBasicMaterial map={makeSheetTex('contract_empty', 'CONTRACT', 'MISSING — BLANK', 'EMPTY', '#b91c1c')} />
        </mesh>
        <mesh position={[0.38, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.58, 0.78]} />
          <meshBasicMaterial map={makeSheetTex('payslip_empty', 'PAYSLIPS', 'ZERO RECORDS', 'NONE', '#dc2626')} />
        </mesh>
      </group>
      <pointLight position={[0, 2.2, 0.3]} intensity={9} distance={6} color="#ffcf8c" />
    </group>
  );
};

export const ScottishTribunalCourtSet: React.FC<{ gavelDrop?: number; showArchiveBox?: number; fanOrders?: number }> = ({
  gavelDrop = 0,
  showArchiveBox = 0,
  fanOrders = 0,
}) => {
  const wood = getPbrSet('oak_wood_planks', 4, 2);
  const plaster = getPbrSet('beige_wall_002', 4, 2);
  return (
  <group>
    {/* Deep muted carpet floor */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 14]} />
      <meshStandardMaterial color="#271c20" roughness={0.92} />
    </mesh>
    {/* Solemn oxblood-burgundy Poly Haven plaster wall */}
    <mesh position={[0, 2.5, -2.8]} receiveShadow>
      <boxGeometry args={[14, 5.4, 0.3]} />
      <meshStandardMaterial map={plaster.map} roughnessMap={plaster.roughnessMap} normalMap={plaster.normalMap} color="#5e2027" roughness={0.82} />
    </mesh>
    {/* Real Poly Haven CC0 oak wainscoting lower band */}
    <mesh position={[0, 0.85, -2.62]}>
      <boxGeometry args={[13.6, 1.7, 0.12]} />
      <meshStandardMaterial map={wood.map} roughnessMap={wood.roughnessMap} normalMap={wood.normalMap} color="#7d4f33" roughness={0.66} />
    </mesh>
    {/* Brass emblem rail & Scottish tribunal plaque */}
    <mesh position={[0, 1.72, -2.55]}>
      <boxGeometry args={[13.6, 0.08, 0.14]} />
      <meshStandardMaterial color="#c9a14a" metalness={0.82} roughness={0.28} />
    </mesh>
    <mesh position={[0, 2.75, -2.6]}>
      <planeGeometry args={[1.82, 0.48]} />
      <meshBasicMaterial map={makeSignTex('tribunal_plaque', '#2c1014', '#c9a14a', 'EMPLOYMENT TRIBUNAL', 'SCOTLAND · DUNBLANE', '#fef3c7')} />
    </mesh>
    {/* Rain-streaked arched Scottish sash windows */}
    {[-3.2, 3.2].map((x, i) => (
      <mesh key={i} position={[x, 2.55, -2.62]}>
        <planeGeometry args={[1.35, 2.25]} />
        <meshBasicMaterial color="#708599" />
      </mesh>
    ))}
    {/* Side walls + ceiling */}
    <mesh position={[-5.4, 2.5, 1.5]} rotation={[0, Math.PI / 2, 0]}>
      <boxGeometry args={[9.5, 5.4, 0.3]} />
      <meshStandardMaterial color="#341216" roughness={0.82} />
    </mesh>
    <mesh position={[5.4, 2.5, 1.5]} rotation={[0, Math.PI / 2, 0]}>
      <boxGeometry args={[9.5, 5.4, 0.3]} />
      <meshStandardMaterial color="#341216" roughness={0.82} />
    </mesh>
    <mesh position={[0, 4.9, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[14, 10]} />
      <meshStandardMaterial color="#231214" roughness={0.95} />
    </mesh>

    {/* Elevated mahogany judge bench w/ real Poly Haven oak grain & green leather blotter */}
    <group position={[0, 0, -0.55]}>
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 1.12, 1.08]} />
        <meshStandardMaterial map={wood.map} roughnessMap={wood.roughnessMap} normalMap={wood.normalMap} color="#7d4f33" roughness={0.60} />
      </mesh>
      <mesh position={[0, 1.14, 0]} receiveShadow>
        <boxGeometry args={[3.65, 0.08, 1.2]} />
        <meshStandardMaterial map={wood.map} roughnessMap={wood.roughnessMap} color="#8c5a3c" roughness={0.48} />
      </mesh>
      {/* Green leather blotter */}
      <mesh position={[0, 1.188, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.1, 0.72]} />
        <meshStandardMaterial color="#14532d" roughness={0.82} />
      </mesh>
      {/* Amber banker's lamp */}
      <group position={[-1.18, 1.18, -0.15]}>
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.025, 0.08, 0.32, 10]} />
          <meshStandardMaterial color="#c9a14a" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.34, 0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.28, 12]} />
          <meshStandardMaterial color="#15803d" emissive="#d97706" emissiveIntensity={0.35} roughness={0.3} />
        </mesh>
      </group>
      {/* Brass sound block + animated oak gavel */}
      <group position={[0.62, 1.19, 0.12]}>
        <mesh position={[0, 0.025, 0]}>
          <cylinderGeometry args={[0.14, 0.15, 0.05, 18]} />
          <meshStandardMaterial color="#c9a14a" metalness={0.82} roughness={0.25} />
        </mesh>
        <group position={[0.25, 0.12, 0]} rotation={[0, 0, 0.55 - gavelDrop * 0.65]}>
          <mesh position={[-0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.022, 0.38, 10]} />
            <meshStandardMaterial color="#3e2214" />
          </mesh>
          <mesh position={[-0.36, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.18, 12]} />
            <meshStandardMaterial color="#2a160c" />
          </mesh>
        </group>
      </group>

      {/* Archive box RSA LEISURE LTD — positioned right-side on bench so Judge stays 100% unobstructed! */}
      {showArchiveBox > 0.01 && (
        <group position={[0.88, 1.19, 0.16]} scale={0.66}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.88, 0.44, 0.62]} />
            <meshStandardMaterial color="#b08968" roughness={0.85} />
          </mesh>
          {/* Open lid hinged back */}
          <mesh position={[0, 0.56, -0.35]} rotation={[-0.75 * showArchiveBox, 0, 0]}>
            <boxGeometry args={[0.92, 0.06, 0.66]} />
            <meshStandardMaterial color="#9c7554" roughness={0.85} />
          </mesh>
          {[-0.22, 0, 0.22].map((x, idx) => (
            <mesh key={idx} position={[x, 0.48 + showArchiveBox * 0.16, 0]}>
              <boxGeometry args={[0.16, 0.24, 0.02]} />
              <meshStandardMaterial color="#dc2626" />
            </mesh>
          ))}
        </group>
      )}

      {/* 5 fanned cream judgment orders (I - V) */}
      {fanOrders > 0.01 &&
        (['I', 'II', 'III', 'IV', 'V'] as const).map((num, idx) => {
          const reveal = Math.max(0, Math.min(1, fanOrders * 5 - idx * 0.72));
          const x = -0.82 + idx * 0.41 * reveal;
          const rz = (idx - 2) * -0.09 * reveal;
          return (
            <mesh key={num} position={[x, 1.21 + idx * 0.008, 0.18]} rotation={[-Math.PI / 2, 0, rz]} visible={reveal > 0.02}>
              <planeGeometry args={[0.36, 0.48]} />
              <meshBasicMaterial map={makeSheetTex(`order_${num}`, `ORDER ${num}`, idx === 0 ? 'HOLIDAY' : idx === 1 ? 'COMP.' : idx === 2 ? 'CONTRACT' : idx === 3 ? 'BASIC' : 'NOTICE', `FINE #${idx + 1}`, '#b91c1c')} />
            </mesh>
          );
        })}
    </group>

    <pointLight position={[0, 3.2, 0.4]} intensity={9} distance={9} color="#ffd89c" />
  </group>
  );
};

export const AlleyExitDoorSet: React.FC<{ openAmt: number }> = ({ openAmt }) => {
  const cobble = getPbrSet('cobblestone_01', 5, 5);
  const brick = getPbrSet('brick_4', 4, 2);
  return (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 14]} />
      <meshStandardMaterial map={cobble.map} roughnessMap={cobble.roughnessMap} normalMap={cobble.normalMap} color="#8c9cb0" roughness={0.48} metalness={0.22} />
    </mesh>
    <mesh position={[0, 2.5, -2.2]}>
      <boxGeometry args={[12, 5.2, 0.4]} />
      <meshStandardMaterial map={brick.map} roughnessMap={brick.roughnessMap} normalMap={brick.normalMap} color="#9e9088" roughness={0.92} />
    </mesh>
    {/* Heavy steel exit door opening outward into wet Scottish dusk */}
    <group position={[-0.6, 0, -1.96]} rotation={[0, -openAmt * 0.9, 0]}>
      <mesh position={[0.6, 1.15, 0]} castShadow>
        <boxGeometry args={[1.2, 2.3, 0.1]} />
        <meshStandardMaterial color="#334155" metalness={0.62} roughness={0.42} />
      </mesh>
      <mesh position={[0.6, 1.05, 0.07]}>
        <boxGeometry args={[0.92, 0.07, 0.08]} />
        <meshStandardMaterial color="#c9a14a" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
    {/* Warm amber spill from kitchen interior */}
    <mesh position={[0, 1.15, -2.02]}>
      <planeGeometry args={[1.18, 2.28]} />
      <meshBasicMaterial color="#d97706" />
    </mesh>
    <pointLight position={[0, 2.1, -0.5]} intensity={6} distance={7} color="#93c5fd" />
  </group>
  );
};

export const FinalSealDeskSet: React.FC<{ stampProgress: number }> = ({ stampProgress }) => {
  const dropY = stampProgress < 0.45 ? 0.55 - (stampProgress / 0.45) * 0.42 : 0.13 + ((stampProgress - 0.45) / 0.55) * 0.45;
  const sealed = stampProgress >= 0.45;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#14532d" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.75, 2.25]} />
        <meshBasicMaterial map={makeSheetTex('final_order_seal', 'FINAL JUDGMENT', '£7,185.46', sealed ? 'SEALED' : undefined, '#b91c1c')} />
      </mesh>
      {/* Embossed crimson-gold seal circle */}
      {sealed && (
        <mesh position={[0.38, 0.032, 0.46]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.26, 28]} />
          <meshStandardMaterial color="#b91c1c" emissive="#c9a14a" emissiveIntensity={0.2} roughness={0.35} />
        </mesh>
      )}
      {/* Weighted mahogany & brass tribunal seal */}
      <group position={[0.38, dropY, 0.46]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.19, 0.12, 22]} />
          <meshStandardMaterial color="#c9a14a" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.095, 0.36, 16]} />
          <meshStandardMaterial color="#4a2e1f" roughness={0.48} />
        </mesh>
      </group>
      <pointLight position={[0, 2.0, 0.4]} intensity={9} distance={6} color="#ffd89c" />
    </group>
  );
};

export const LonePlateEndingSet: React.FC<{ frame: number; envelopeSlide: number }> = ({ frame, envelopeSlide }) => (
  <group>
    <KitchenPassSet frame={frame} quiet />
    {/* Lone dirty curry plate foreground-left */}
    <CurryPlateStack position={[-0.36, 0.96, -0.18]} count={1} dirty />
    {/* Thick cream crimson-wax tribunal envelope sliding beside plate */}
    <group position={[0.92 - envelopeSlide * 0.56, 0.985, -0.16]} rotation={[0, -0.16, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.58, 0.04, 0.40]} />
        <meshStandardMaterial color="#f5ebd6" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.024, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.012, 20]} />
        <meshStandardMaterial color="#991b1b" roughness={0.35} />
      </mesh>
    </group>
  </group>
);
