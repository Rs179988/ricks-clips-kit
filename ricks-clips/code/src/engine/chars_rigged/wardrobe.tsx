// Modular 3D bone-attached wardrobe, skull-fitted hair, headgear, hand props, and custom GLB add-ons.
// Skull bounds measured directly from public/rig/hero_rigged.glb (relative to mixamorigHead):
//   center = [0, 0.205, 0], radii = [0.252 (X), 0.2025 (Y), 0.205 (Z)], crown top = Y 0.408.
// Every hair cap uses a +14mm outer shell [0.266, 0.217, 0.219] so 0% skull pokes through at any 360° angle.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { staticFile } from 'remotion';

export type HeadAddonKind =
  | 'hair_parted'
  | 'hair_bun'
  | 'hair_curly'
  | 'hair_spiky'
  | 'hat_chef'
  | 'hat_bowler'
  | 'hat_cap'
  | 'glasses_round'
  | 'glasses_square'
  | 'monocle'
  | 'mustache';

export type ChestAddonKind =
  | 'suit_tie'
  | 'airline_scarf_badge'
  | 'apron_bib'
  | 'coat_collar';

export type HandPropKind =
  | 'ticket'
  | 'phone'
  | 'noodle_bowl'
  | 'cloche'
  | 'notepad'
  | 'money_stack'
  | 'stamp';

export interface HeadAddonProps {
  kind: HeadAddonKind;
  color?: string;
  accent?: string;
}

/** Shared fitted skull-hugging hair dome (+14mm clearance over hero_rigged.glb head ellipsoid). */
const HairDomeCap: React.FC<{ color: string; roughness?: number; tiltX?: number; theta?: number }> = ({
  color,
  roughness = 0.76,
  tiltX = -0.22,
  theta = Math.PI * 0.60,
}) => (
  <group position={[0, 0.205, 0]} rotation={[tiltX, 0, 0]}>
    <mesh scale={[0.266, 0.217, 0.219]} castShadow receiveShadow>
      <sphereGeometry args={[1, 28, 18, 0, Math.PI * 2, 0, theta]} />
      <meshStandardMaterial color={color} roughness={roughness} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

/** Mount inside <RiggedActor headSlot={...} /> — local coordinates relative to mixamorigHead. */
export const HeadAddon: React.FC<HeadAddonProps> = ({
  kind,
  color = '#2b201b',
  accent = '#d8a642',
}) => {
  switch (kind) {
    case 'hair_parted':
      return (
        <group>
          <HairDomeCap color={color} roughness={0.75} tiltX={-0.24} theta={Math.PI * 0.60} />
          {/* Clean swept side bangs sitting outside forehead (Z > 0.205) */}
          <mesh position={[-0.09, 0.34, 0.14]} rotation={[0.25, 0.28, -0.32]} scale={[1.15, 0.52, 0.65]} castShadow>
            <sphereGeometry args={[0.105, 18, 14]} />
            <meshStandardMaterial color={color} roughness={0.75} />
          </mesh>
          <mesh position={[0.11, 0.33, 0.13]} rotation={[0.25, -0.22, 0.35]} scale={[0.92, 0.48, 0.62]} castShadow>
            <sphereGeometry args={[0.09, 16, 12]} />
            <meshStandardMaterial color={color} roughness={0.75} />
          </mesh>
        </group>
      );

    case 'hair_bun':
      return (
        <group>
          <HairDomeCap color={color} roughness={0.70} tiltX={-0.20} theta={Math.PI * 0.64} />
          {/* Side curtain bangs framing temples */}
          <mesh position={[-0.16, 0.30, 0.14]} rotation={[0.18, 0.40, -0.45]} scale={[0.85, 0.48, 0.52]} castShadow>
            <sphereGeometry args={[0.10, 16, 12]} />
            <meshStandardMaterial color={color} roughness={0.70} />
          </mesh>
          <mesh position={[0.16, 0.30, 0.14]} rotation={[0.18, -0.40, 0.45]} scale={[0.85, 0.48, 0.52]} castShadow>
            <sphereGeometry args={[0.10, 16, 12]} />
            <meshStandardMaterial color={color} roughness={0.70} />
          </mesh>
          {/* Elevated top-back bun clearly outside crown (Y = 0.44) */}
          <mesh position={[0, 0.43, -0.11]} scale={[1.0, 0.88, 1.0]} castShadow>
            <sphereGeometry args={[0.105, 20, 16]} />
            <meshStandardMaterial color={color} roughness={0.68} />
          </mesh>
          {/* Gold hair clip */}
          <mesh position={[0.19, 0.31, 0.13]} rotation={[0, 0.65, -0.35]}>
            <boxGeometry args={[0.06, 0.015, 0.015]} />
            <meshStandardMaterial color={accent} roughness={0.3} metalness={0.75} />
          </mesh>
        </group>
      );

    case 'hair_curly':
      return (
        <group>
          <HairDomeCap color={color} roughness={0.82} tiltX={-0.22} theta={Math.PI * 0.60} />
          {/* Sculpted crown curls resting cleanly outside the +14mm dome */}
          {[
            [-0.15, 0.36, 0.11, 0.075],
            [0.0, 0.39, 0.12, 0.08],
            [0.15, 0.36, 0.11, 0.075],
            [-0.21, 0.31, -0.02, 0.078],
            [0.21, 0.31, -0.02, 0.078],
            [-0.11, 0.41, -0.08, 0.08],
            [0.11, 0.41, -0.08, 0.08],
            [0.0, 0.35, -0.17, 0.08],
          ].map(([x, y, z, r], i) => (
            <mesh key={i} position={[x, y, z]} castShadow>
              <sphereGeometry args={[r, 16, 14]} />
              <meshStandardMaterial color={color} roughness={0.84} />
            </mesh>
          ))}
        </group>
      );

    case 'hair_spiky':
      return (
        <group>
          <HairDomeCap color={color} roughness={0.78} tiltX={-0.22} theta={Math.PI * 0.58} />
          {[
            [0, 0.46, 0.04, 0.2, 0, 0],
            [-0.12, 0.43, 0.06, 0.22, 0, 0.38],
            [0.12, 0.43, 0.06, 0.22, 0, -0.38],
            [0, 0.43, -0.09, -0.25, 0, 0],
          ].map(([x, y, z, rx, ry, rz], i) => (
            <mesh key={i} position={[x, y, z]} rotation={[rx, ry, rz]} castShadow>
              <coneGeometry args={[0.075, 0.16, 14]} />
              <meshStandardMaterial color={color} roughness={0.78} />
            </mesh>
          ))}
        </group>
      );

    case 'hat_chef':
      return (
        <group position={[0, 0.39, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.21, 0.20, 0.12, 24]} />
            <meshStandardMaterial color="#f5f3ee" roughness={0.85} />
          </mesh>
          {[
            [0, 0.13, 0, 0.155],
            [-0.11, 0.11, 0.04, 0.12],
            [0.11, 0.11, 0.04, 0.12],
            [-0.09, 0.11, -0.07, 0.115],
            [0.09, 0.11, -0.07, 0.115],
          ].map(([x, y, z, r], i) => (
            <mesh key={i} position={[x, y, z]} castShadow>
              <sphereGeometry args={[r, 18, 14]} />
              <meshStandardMaterial color="#faf8f5" roughness={0.88} />
            </mesh>
          ))}
        </group>
      );

    case 'hat_bowler':
      return (
        <group position={[0, 0.37, 0]}>
          <mesh scale={[1.15, 0.18, 1.08]} castShadow>
            <cylinderGeometry args={[0.28, 0.29, 0.12, 28]} />
            <meshStandardMaterial color={color} roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.09, 0]} scale={[1.12, 0.9, 0.96]} castShadow>
            <sphereGeometry args={[0.22, 24, 18]} />
            <meshStandardMaterial color={color} roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.025, 0]} scale={[1.12, 1.0, 0.96]}>
            <cylinderGeometry args={[0.222, 0.224, 0.034, 24]} />
            <meshStandardMaterial color={accent} roughness={0.55} />
          </mesh>
        </group>
      );

    case 'hat_cap':
      return (
        <group>
          <HairDomeCap color={color} roughness={0.78} tiltX={-0.12} theta={Math.PI * 0.54} />
          <mesh position={[0, 0.30, 0.20]} rotation={[0.14, 0, 0]} scale={[1.1, 0.14, 0.9]} castShadow>
            <cylinderGeometry args={[0.18, 0.19, 0.12, 20]} />
            <meshStandardMaterial color={accent} roughness={0.75} />
          </mesh>
        </group>
      );

    case 'glasses_round':
      return (
        <group position={[0, 0.195, 0.222]}>
          <mesh position={[-0.072, 0, 0]}>
            <torusGeometry args={[0.046, 0.006, 12, 24]} />
            <meshStandardMaterial color={accent} roughness={0.25} metalness={0.8} />
          </mesh>
          <mesh position={[0.072, 0, 0]}>
            <torusGeometry args={[0.046, 0.006, 12, 24]} />
            <meshStandardMaterial color={accent} roughness={0.25} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.004, 0]}>
            <boxGeometry args={[0.048, 0.008, 0.008]} />
            <meshStandardMaterial color={accent} roughness={0.25} metalness={0.8} />
          </mesh>
        </group>
      );

    case 'glasses_square':
      return (
        <group position={[0, 0.195, 0.224]}>
          {[-0.072, 0.072].map((x, idx) => (
            <group key={idx} position={[x, 0, 0]}>
              <mesh position={[0, 0.034, 0]}><boxGeometry args={[0.098, 0.011, 0.01]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
              <mesh position={[0, -0.034, 0]}><boxGeometry args={[0.098, 0.011, 0.01]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
              <mesh position={[-0.046, 0, 0]}><boxGeometry args={[0.011, 0.074, 0.01]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
              <mesh position={[0.046, 0, 0]}><boxGeometry args={[0.011, 0.074, 0.01]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
            </group>
          ))}
          <mesh position={[0, 0.012, 0]}><boxGeometry args={[0.048, 0.01, 0.01]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
        </group>
      );

    case 'monocle':
      return (
        <group position={[0.072, 0.195, 0.224]}>
          <mesh>
            <torusGeometry args={[0.048, 0.006, 12, 24]} />
            <meshStandardMaterial color={accent} roughness={0.25} metalness={0.85} />
          </mesh>
          <mesh position={[0.048, -0.08, -0.01]} rotation={[0, 0, 0.08]}>
            <cylinderGeometry args={[0.003, 0.003, 0.16, 8]} />
            <meshStandardMaterial color={accent} roughness={0.3} metalness={0.8} />
          </mesh>
        </group>
      );

    case 'mustache':
      return (
        <group position={[0, 0.115, 0.215]}>
          <mesh position={[-0.038, 0, 0]} rotation={[0, 0, 0.22]} scale={[1.4, 0.55, 0.6]}>
            <sphereGeometry args={[0.032, 14, 12]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
          <mesh position={[0.038, 0, 0]} rotation={[0, 0, -0.22]} scale={[1.4, 0.55, 0.6]}>
            <sphereGeometry args={[0.032, 14, 12]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
        </group>
      );
  }
};

/** Drop any custom .glb hair/hat/prop into public/wardrobe/<name>.glb and mount inside any RiggedActor bone slot. */
export const CustomGlbAddon: React.FC<{
  file: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
}> = ({ file, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const gltf = useGLTF(staticFile(`wardrobe/${file}`)) as unknown as { scene: THREE.Group };
  const cloned = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
};

export interface ChestAddonProps {
  kind: ChestAddonKind;
  color?: string;
  accent?: string;
  /** Optional frame for gentle SpringBone-style secondary sway on tie/scarf/apron */
  swayFrame?: number;
}

/** Mount inside <RiggedActor chestSlot={...} /> — local coordinates relative to mixamorigSpine2. */
export const ChestAddon: React.FC<ChestAddonProps> = ({
  kind,
  color = '#243047',
  accent = '#d4a135',
  swayFrame = 0,
}) => {
  const sway = Math.sin(swayFrame * 0.14) * 0.05;

  switch (kind) {
    case 'suit_tie':
      return (
        <group position={[0, 0.04, 0.138]}>
          {/* Crisp white shirt V */}
          <mesh position={[0, 0.05, -0.004]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.055, 0.11, 3]} />
            <meshStandardMaterial color="#f5f3ef" roughness={0.75} />
          </mesh>
          {/* Tie knot */}
          <mesh position={[0, 0.08, 0.008]}>
            <boxGeometry args={[0.032, 0.028, 0.018]} />
            <meshStandardMaterial color={accent} roughness={0.48} />
          </mesh>
          {/* Tie blade with gentle spring sway */}
          <group position={[0, 0.068, 0.008]} rotation={[0, 0, sway]}>
            <mesh position={[0, -0.095, 0]}>
              <boxGeometry args={[0.036, 0.17, 0.012]} />
              <meshStandardMaterial color={accent} roughness={0.48} />
            </mesh>
          </group>
        </group>
      );

    case 'airline_scarf_badge':
      return (
        <group position={[0, 0.06, 0.135]}>
          {/* Neck scarf knot */}
          <mesh position={[0, 0.065, 0.01]}>
            <sphereGeometry args={[0.028, 14, 12]} />
            <meshStandardMaterial color="#c93636" roughness={0.65} />
          </mesh>
          <group position={[0, 0.055, 0.012]} rotation={[0, 0, sway * 1.2]}>
            <mesh position={[-0.022, -0.04, 0]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.028, 0.075, 0.012]} />
              <meshStandardMaterial color="#c93636" roughness={0.65} />
            </mesh>
            <mesh position={[0.022, -0.04, 0]} rotation={[0, 0, 0.35]}>
              <boxGeometry args={[0.028, 0.075, 0.012]} />
              <meshStandardMaterial color="#c93636" roughness={0.65} />
            </mesh>
          </group>
          {/* Gold airline wing badge */}
          <mesh position={[0.072, 0.02, 0.008]}>
            <boxGeometry args={[0.042, 0.015, 0.008]} />
            <meshStandardMaterial color={accent} roughness={0.28} metalness={0.8} />
          </mesh>
        </group>
      );

    case 'apron_bib':
      return (
        <group position={[0, -0.04, 0.145]}>
          {/* Apron bib */}
          <mesh castShadow>
            <boxGeometry args={[0.20, 0.24, 0.018]} />
            <meshStandardMaterial color={color} roughness={0.88} />
          </mesh>
          {/* Front pocket */}
          <mesh position={[0, -0.055, 0.012]}>
            <boxGeometry args={[0.13, 0.075, 0.01]} />
            <meshStandardMaterial color={accent} roughness={0.9} />
          </mesh>
          {/* Waist strap */}
          <mesh position={[0, -0.105, -0.145]}>
            <cylinderGeometry args={[0.162, 0.162, 0.028, 24]} />
            <meshStandardMaterial color={color} roughness={0.88} />
          </mesh>
        </group>
      );

    case 'coat_collar':
      return (
        <group position={[0, 0.095, 0.04]}>
          <mesh position={[-0.075, 0, 0.07]} rotation={[0.2, 0.4, -0.25]} castShadow>
            <boxGeometry args={[0.07, 0.09, 0.025]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
          <mesh position={[0.075, 0, 0.07]} rotation={[0.2, -0.4, 0.25]} castShadow>
            <boxGeometry args={[0.07, 0.09, 0.025]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
        </group>
      );
  }
};

export interface HandPropProps {
  kind: HandPropKind;
  color?: string;
  accent?: string;
}

/** Mount inside <RiggedActor rightHandSlot={...} /> or leftHandSlot — zero floating props! */
export const HandProp: React.FC<HandPropProps> = ({
  kind,
  color = '#eab64d',
  accent = '#1f2633',
}) => {
  switch (kind) {
    case 'ticket':
      return (
        <group position={[0.03, 0.05, 0.02]} rotation={[0.1, 0.2, -0.2]}>
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.075, 0.008]} />
            <meshStandardMaterial color={color} roughness={0.35} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0.015, 0.005]}>
            <boxGeometry args={[0.11, 0.012, 0.002]} />
            <meshStandardMaterial color={accent} roughness={0.6} />
          </mesh>
        </group>
      );

    case 'phone':
      return (
        <group position={[0.02, 0.04, 0.025]} rotation={[0.15, 0.4, -0.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.068, 0.135, 0.012]} />
            <meshStandardMaterial color={accent} roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.007]}>
            <planeGeometry args={[0.058, 0.118]} />
            <meshStandardMaterial color="#67b8ff" emissive="#2a68a8" emissiveIntensity={0.6} />
          </mesh>
        </group>
      );

    case 'noodle_bowl':
      return (
        <group position={[0, 0.06, 0.06]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.095, 0.062, 0.075, 22]} />
            <meshStandardMaterial color="#e8dfd1" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.088, 0.088, 0.012, 20]} />
            <meshStandardMaterial color="#e5b85b" roughness={0.75} />
          </mesh>
          {/* Chopsticks */}
          <mesh position={[0.03, 0.055, 0]} rotation={[0, 0, -0.45]}>
            <cylinderGeometry args={[0.004, 0.004, 0.18, 8]} />
            <meshStandardMaterial color="#7d4f2a" roughness={0.7} />
          </mesh>
        </group>
      );

    case 'cloche':
      return (
        <group position={[0, 0.05, 0.06]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.15, 0.14, 0.015, 26]} />
            <meshStandardMaterial color="#d2d7de" roughness={0.22} metalness={0.85} />
          </mesh>
          <mesh position={[0, 0.01, 0]} castShadow>
            <sphereGeometry args={[0.115, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color="#dfe4eb" roughness={0.18} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0.135, 0]}>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshStandardMaterial color="#dfe4eb" roughness={0.18} metalness={0.9} />
          </mesh>
        </group>
      );

    case 'notepad':
      return (
        <group position={[0.02, 0.04, 0.03]} rotation={[-0.3, 0.2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.10, 0.13, 0.016]} />
            <meshStandardMaterial color="#f5efe2" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.065, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.10, 10]} />
            <meshStandardMaterial color="#444" roughness={0.4} metalness={0.7} />
          </mesh>
        </group>
      );

    case 'money_stack':
      return (
        <group position={[0.02, 0.03, 0.03]}>
          <mesh castShadow>
            <boxGeometry args={[0.12, 0.045, 0.065]} />
            <meshStandardMaterial color="#4f9458" roughness={0.78} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.032, 0.047, 0.067]} />
            <meshStandardMaterial color="#f0d98c" roughness={0.6} />
          </mesh>
        </group>
      );

    case 'stamp':
      return (
        <group position={[0, 0.03, 0.02]}>
          <mesh castShadow>
            <boxGeometry args={[0.09, 0.025, 0.055]} />
            <meshStandardMaterial color="#3c2822" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.055, 0]} castShadow>
            <cylinderGeometry args={[0.022, 0.016, 0.085, 14]} />
            <meshStandardMaterial color="#8c4c30" roughness={0.55} />
          </mesh>
        </group>
      );
  }
};
