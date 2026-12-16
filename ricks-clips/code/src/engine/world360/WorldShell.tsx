// 360-degree enclosed world shells with warm-vs-cool AgX lighting, FogExp2 depth,
// and always-on ambient life (steam, fairy lights, dust motes). Zero dark void edges!
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';

export type WorldPreset = 'indoor_lounge' | 'outdoor_twilight' | 'street_office';

export interface WorldShellProps {
  preset: WorldPreset;
  /** Optional custom wall/sky tint override */
  wallColor?: string;
  floorColor?: string;
  accentColor?: string;
  /** Toggle ambient floating dust motes (default true) */
  dust?: boolean;
  /** Optional children placed inside the 360 world */
  children?: React.ReactNode;
}

export const WorldShell: React.FC<WorldShellProps> = ({
  preset,
  wallColor,
  floorColor,
  accentColor,
  dust,
  children,
}) => {
  const frame = useCurrentFrame();
  const showDust = dust ?? (preset === 'outdoor_twilight');

  if (preset === 'indoor_lounge') {
    const wall = wallColor ?? '#1c2333';
    const floor = floorColor ?? '#3b2c23';
    const brass = accentColor ?? '#d4a348';
    return (
      <group>
        <color attach="background" args={['#141c2c']} />
        <fogExp2 attach="fog" args={['#172034', 0.028]} />

        {/* Warm-vs-Cool Cinema Lighting */}
        <ambientLight intensity={0.42} color="#9db4d8" />
        <hemisphereLight args={['#7da2d4', '#4a3525', 0.65]} />
        <directionalLight
          position={[5, 8, 6]}
          intensity={1.9}
          color="#ffe6c4"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-6, 4, -5]} intensity={0.85} color="#76a8ff" />

        {/* Full 360° Enclosed Lounge Floor, Ceiling & 4 Walls (18m x 18m x 6.5m) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 18]} />
          <meshStandardMaterial color={floor} roughness={0.62} metalness={0.05} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6.5, 0]}>
          <planeGeometry args={[18, 18]} />
          <meshStandardMaterial color="#202636" roughness={0.88} />
        </mesh>
        {/* Back wall with brass trim */}
        <mesh position={[0, 3.25, -6]} receiveShadow>
          <boxGeometry args={[18, 6.5, 0.3]} />
          <meshStandardMaterial color={wall} roughness={0.78} />
        </mesh>
        <mesh position={[0, 1.05, -5.82]}>
          <boxGeometry args={[17.8, 0.06, 0.06]} />
          <meshStandardMaterial color={brass} roughness={0.3} metalness={0.8} />
        </mesh>
        {/* Right & Front enclosure walls so 180-270° camera orbits never hit void */}
        <mesh position={[7.5, 3.25, 0]} receiveShadow>
          <boxGeometry args={[0.3, 6.5, 18]} />
          <meshStandardMaterial color={wall} roughness={0.78} />
        </mesh>
        <mesh position={[0, 3.25, 9]}>
          <boxGeometry args={[18, 6.5, 0.3]} />
          <meshStandardMaterial color={wall} roughness={0.85} />
        </mesh>
        {/* Left tall glass window looking out onto twilight blue sky backdrop */}
        <mesh position={[-7.5, 3.25, 0]}>
          <boxGeometry args={[0.2, 6.5, 18]} />
          <meshStandardMaterial color="#3c5e8a" emissive="#223e68" emissiveIntensity={0.65} roughness={0.25} />
        </mesh>
        {[-4, -1, 2, 5].map((z, i) => (
          <mesh key={i} position={[-7.35, 3.25, z]}>
            <boxGeometry args={[0.15, 6.5, 0.14]} />
            <meshStandardMaterial color="#141821" roughness={0.5} />
          </mesh>
        ))}

        {/* Hanging Warm Globe Pendant Lamps (gently swaying) */}
        {[-2.4, 0, 2.4].map((x, i) => {
          const sw = Math.sin(frame * 0.03 + i * 1.4) * 0.025;
          return (
            <group key={i} position={[x, 6.5, -1.8]} rotation={[0, 0, sw]}>
              <mesh position={[0, -1.2, 0]}>
                <cylinderGeometry args={[0.014, 0.014, 2.4, 8]} />
                <meshStandardMaterial color={brass} metalness={0.8} roughness={0.3} />
              </mesh>
              <mesh position={[0, -2.5, 0]}>
                <sphereGeometry args={[0.22, 20, 16]} />
                <meshStandardMaterial color="#fff3d6" emissive="#ffbe6b" emissiveIntensity={1.6} roughness={0.2} />
              </mesh>
              <pointLight position={[0, -2.8, 0]} intensity={1.1} distance={7} color="#ffcf87" />
            </group>
          );
        })}

        {showDust ? <DustMotes count={28} bounds={[8, 4.5, 8]} color="#ffe5b8" /> : null}
        {children}
      </group>
    );
  }

  if (preset === 'outdoor_twilight') {
    const fence = wallColor ?? '#7a5233';
    const ground = floorColor ?? '#344c2e';
    const glow = accentColor ?? '#ffbe66';
    return (
      <group>
        <color attach="background" args={['#2b3459']} />
        <fogExp2 attach="fog" args={['#2f395e', 0.032]} />

        <ambientLight intensity={0.45} color="#8da2db" />
        <hemisphereLight args={['#6e82bd', '#2d3b26', 0.7]} />
        <directionalLight
          position={[6, 9, 7]}
          intensity={1.55}
          color="#ffd9b3"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={9}
          shadow-camera-bottom={-9}
          shadow-bias={-0.0004}
        />

        {/* Large grass yard floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[36, 36]} />
          <meshStandardMaterial color={ground} roughness={0.92} />
        </mesh>

        {/* Enclosed Textured Wooden Backyard Fence (slats + timber posts + rails + hedges) */}
        <group position={[0, 0, -5.6]}>
          {/* Main fence backing */}
          <mesh position={[0, 1.35, -0.08]} receiveShadow>
            <boxGeometry args={[14.4, 2.7, 0.12]} />
            <meshStandardMaterial color="#4a3122" roughness={0.94} />
          </mesh>
          {/* Alternating vertical wooden fence planks */}
          {Array.from({ length: 24 }).map((_, i) => {
            const x = -6.9 + i * 0.6;
            const shade = i % 2 === 0 ? '#6e472f' : '#5e3c27';
            return (
              <mesh key={i} position={[x, 1.35, 0.02]} receiveShadow castShadow>
                <boxGeometry args={[0.52, 2.68, 0.08]} />
                <meshStandardMaterial color={shade} roughness={0.92} />
              </mesh>
            );
          })}
          {/* Horizontal timber rails & dark corner posts */}
          <mesh position={[0, 0.55, 0.06]}>
            <boxGeometry args={[14.4, 0.14, 0.08]} />
            <meshStandardMaterial color="#3d271a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.25, 0.06]}>
            <boxGeometry args={[14.4, 0.14, 0.08]} />
            <meshStandardMaterial color="#3d271a" roughness={0.9} />
          </mesh>
          {[-7.1, -3.55, 0, 3.55, 7.1].map((px, i) => (
            <mesh key={i} position={[px, 1.45, 0.08]} castShadow>
              <boxGeometry args={[0.24, 2.9, 0.24]} />
              <meshStandardMaterial color="#362217" roughness={0.88} />
            </mesh>
          ))}
        </group>
        {/* Side enclosure fences */}
        <mesh position={[-7.2, 1.35, 0]} receiveShadow>
          <boxGeometry args={[0.22, 2.7, 14]} />
          <meshStandardMaterial color="#593824" roughness={0.92} />
        </mesh>
        <mesh position={[7.2, 1.35, 0]} receiveShadow>
          <boxGeometry args={[0.22, 2.7, 14]} />
          <meshStandardMaterial color="#593824" roughness={0.92} />
        </mesh>
        {/* Cozy Backyard Hedges & Shrubs along fence base */}
        {[
          [-5.2, 0.55, -4.9, 0.85],
          [-4.2, 0.45, -5.0, 0.65],
          [4.4, 0.5, -5.0, 0.72],
          [5.4, 0.62, -4.85, 0.92],
        ].map(([bx, by, bz, br], i) => (
          <mesh key={i} position={[bx, by, bz]} scale={[1.25, 0.88, 0.9]} castShadow receiveShadow>
            <dodecahedronGeometry args={[br, 1]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#2b4d33' : '#23402a'} roughness={0.92} />
          </mesh>
        ))}

        {/* Distant Townhouse Silhouettes with Warm Lit Windows (eliminates empty horizon!) */}
        {[
          [-6.2, 4.2, -10.5, 4.6, 8.4, 3.8],
          [0.0, 4.6, -12.0, 5.2, 9.2, 4.0],
          [6.4, 4.0, -10.2, 4.8, 8.0, 3.8],
        ].map(([x, y, z, w, h, d], i) => (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <boxGeometry args={[w, h, d]} />
              <meshStandardMaterial color="#3b3648" roughness={0.92} />
            </mesh>
            {/* Warm lit upstairs windows */}
            {[-1.1, 1.1].map((wx, j) => (
              <mesh key={j} position={[wx, 0.8, d / 2 + 0.03]}>
                <planeGeometry args={[0.9, 1.3]} />
                <meshStandardMaterial color="#ffd58a" emissive="#ffa947" emissiveIntensity={1.1} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Warm String Fairy Lights across the yard */}
        <FairyLights y={2.85} z={-4.8} span={10.4} color={glow} />
        {showDust ? <DustMotes count={22} bounds={[9, 4, 8]} color="#ffe6ad" /> : null}
        {children}
      </group>
    );
  }

  // Default: street_office — Full 360° enclosed architectural office/bank/civic interior (zero void sky!)
  const wall = wallColor ?? '#d4d8e0';
  const floor = floorColor ?? '#4c505a';
  const trim = accentColor ?? '#8b6e4b';
  return (
    <group>
      <color attach="background" args={['#262b36']} />
      <fogExp2 attach="fog" args={['#c8d0dc', 0.014]} />
      <ambientLight intensity={0.58} color="#e6eef8" />
      <hemisphereLight args={['#eef4fc', '#6e6459', 0.72]} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.85}
        color="#fff4e4"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5, 4, -4]} intensity={0.65} color="#b8d0f2" />
      {/* Floor & full ceiling (16m x 16m x 5.4m) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color={floor} roughness={0.76} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.4, 0]}>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color="#e5e7ec" roughness={0.9} />
      </mesh>
      {/* Recessed warm ceiling light panels */}
      {[-2.8, 0, 2.8].map((x, i) => (
        <mesh key={i} position={[x, 5.36, -0.8]}>
          <boxGeometry args={[1.6, 0.05, 0.7]} />
          <meshStandardMaterial color="#fff9ed" emissive="#ffe9c2" emissiveIntensity={1.15} />
        </mesh>
      ))}
      {/* 4 full-height enclosure walls + subtle baseboard trim so no angle ever sees dark void */}
      <mesh position={[0, 2.7, -5.2]} receiveShadow>
        <boxGeometry args={[16, 5.4, 0.3]} />
        <meshStandardMaterial color={wall} roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.55, -5.02]}>
        <boxGeometry args={[15.8, 1.1, 0.06]} />
        <meshStandardMaterial color={trim} roughness={0.72} />
      </mesh>
      <mesh position={[0, 2.7, 7.6]}>
        <boxGeometry args={[16, 5.4, 0.3]} />
        <meshStandardMaterial color={wall} roughness={0.84} />
      </mesh>
      <mesh position={[-7.2, 2.7, 1.2]} receiveShadow>
        <boxGeometry args={[0.3, 5.4, 16]} />
        <meshStandardMaterial color={wall} roughness={0.82} />
      </mesh>
      <mesh position={[7.2, 2.7, 1.2]} receiveShadow>
        <boxGeometry args={[0.3, 5.4, 16]} />
        <meshStandardMaterial color={wall} roughness={0.82} />
      </mesh>
      {showDust ? <DustMotes count={16} bounds={[8, 4.0, 8]} color="#fff2d6" /> : null}
      {children}
    </group>
  );
};

/** Gently pulsing string of warm amber fairy lights. */
export const FairyLights: React.FC<{ y: number; z: number; span: number; color?: string }> = ({
  y,
  z,
  span,
  color = '#ffbe66',
}) => {
  const frame = useCurrentFrame();
  const bulbs = 11;
  const cablePts = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const x = -span / 2 + t * span;
      const sag = Math.sin(t * Math.PI) * 0.45;
      pts.push(new THREE.Vector3(x, y - sag, z));
    }
    return new THREE.CatmullRomCurve3(pts);
  }, [span, y, z]);
  return (
    <group>
      {/* Curved dark wire connecting all fairy lights */}
      <mesh>
        <tubeGeometry args={[cablePts, 28, 0.014, 6, false]} />
        <meshStandardMaterial color="#1f1c1a" roughness={0.85} />
      </mesh>
      {Array.from({ length: bulbs }).map((_, i) => {
        const t = i / (bulbs - 1);
        const x = -span / 2 + t * span;
        const sag = Math.sin(t * Math.PI) * 0.45;
        const pulse = 1.25 + Math.sin(frame * 0.12 + i * 0.9) * 0.25;
        return (
          <mesh key={i} position={[x, y - sag, z]}>
            <sphereGeometry args={[0.065, 10, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={pulse} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Deterministic rising steam puffs for hot food, tea, noodles, or vents. */
export const AmbientSteam: React.FC<{ position: [number, number, number]; count?: number; scale?: number }> = ({
  position,
  count = 6,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  return (
    <group position={position}>
      {Array.from({ length: count }).map((_, i) => {
        const phase = ((frame * 0.018 + i / count) % 1);
        const y = phase * 0.75 * scale;
        const x = Math.sin(phase * Math.PI * 2 + i) * 0.06 * scale;
        const r = (0.04 + phase * 0.08) * scale;
        const op = Math.sin(phase * Math.PI) * 0.38;
        return (
          <mesh key={i} position={[x, y, 0]}>
            <sphereGeometry args={[r, 10, 8]} />
            <meshStandardMaterial color="#f5f5f5" transparent opacity={op} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Subtle floating ambient dust motes so no frame ever looks frozen. */
export const DustMotes: React.FC<{ count?: number; bounds?: [number, number, number]; color?: string }> = ({
  count = 20,
  bounds = [8, 4, 8],
  color = '#fff0d0',
}) => {
  const frame = useCurrentFrame();
  const seeds = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        x: (((i * 73.1) % 100) / 100 - 0.5) * bounds[0],
        y: (((i * 41.7) % 100) / 100) * bounds[1] + 0.4,
        z: (((i * 29.3) % 100) / 100 - 0.5) * bounds[2],
        sp: 0.012 + (i % 5) * 0.004,
      })),
    [count, bounds]
  );

  return (
    <group>
      {seeds.map((s, i) => (
        <mesh
          key={i}
          position={[
            s.x + Math.sin(frame * s.sp + i) * 0.25,
            s.y + Math.cos(frame * s.sp * 0.8 + i) * 0.18,
            s.z,
          ]}
        >
          <sphereGeometry args={[0.018, 6, 6]} />
          <meshBasicMaterial color={color} transparent opacity={0.32} />
        </mesh>
      ))}
    </group>
  );
};
