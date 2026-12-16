// v4.0 DynamicActor — 100% Procedural Articulated 3D Character Rig (ZERO locked Mixamo FBX clips!).
// Clean world-aligned hierarchical joints (pelvis -> torso -> head, shoulders -> elbows -> hands, hips -> knees -> feet)
// so ANY script/storyboard pose (arms crossed, hands up panic, gavel slam, point accuse, hold paper, bend/lift,
// recline chill, walk) animates smoothly and predictably with zero twisted limbs and true hand-socket prop attachment!
import React, { useMemo } from 'react';
import * as THREE from 'three';

export type DynamicPose =
  | 'idle'
  | 'walk'
  | 'arms_crossed_proud'
  | 'hands_up_panic'
  | 'point_accuse'
  | 'laugh_open'
  | 'gavel_slam'
  | 'hold_paper_up'
  | 'slam_desk'
  | 'carry_lift'
  | 'recline_chill'
  | 'hold_cheque';

export type DynamicEmotion =
  | 'neutral'
  | 'happy'
  | 'smug'
  | 'laughing'
  | 'angry'
  | 'shocked'
  | 'scared'
  | 'sad';

export interface DynamicPalette {
  skin: string;
  shirt: string;
  pants: string;
  shoes: string;
  hair?: string;
  tie?: string;
}

export interface DynamicActorProps {
  position: [number, number, number];
  rotationY?: number;
  pose: DynamicPose;
  emotion: DynamicEmotion;
  frame: number;
  palette: DynamicPalette;
  scale?: number;
  headGear?: 'none' | 'spiky_hair' | 'parted_hair' | 'grey_curly' | 'judge_wig' | 'police_cap' | 'mover_cap';
  glasses?: 'none' | 'black_frames' | 'sunglasses';
  mustache?: boolean;
  rightHandProp?: React.ReactNode;
  leftHandProp?: React.ReactNode;
}

function makeFaceTexture(emotion: DynamicEmotion, skin: string, mustache: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Subtle warm cheeks
  ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
  ctx.beginPath();
  ctx.arc(72, 152, 22, 0, Math.PI * 2);
  ctx.arc(184, 152, 22, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  const drawEye = (cx: number, cy: number) => {
    if (emotion === 'happy' || emotion === 'laughing' || emotion === 'smug') {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (emotion === 'smug') {
        ctx.arc(cx, cy + 4, 14, Math.PI * 1.15, Math.PI * 1.85);
      } else {
        ctx.arc(cx, cy + 8, 15, Math.PI * 1.1, Math.PI * 1.9);
      }
      ctx.stroke();
      return;
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 16, emotion === 'shocked' || emotion === 'scared' ? 21 : 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.arc(cx, cy + 2, emotion === 'shocked' || emotion === 'scared' ? 6 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 3, cy - 2, 3, 0, Math.PI * 2);
    ctx.fill();
  };

  drawEye(92, 118);
  drawEye(164, 118);

  // Eyebrows
  ctx.strokeStyle = '#27272a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  if (emotion === 'angry') {
    ctx.beginPath();
    ctx.moveTo(68, 86);
    ctx.lineTo(110, 99);
    ctx.moveTo(188, 86);
    ctx.lineTo(146, 99);
    ctx.stroke();
  } else if (emotion === 'shocked' || emotion === 'scared' || emotion === 'sad') {
    ctx.beginPath();
    ctx.moveTo(70, 96);
    ctx.lineTo(108, 84);
    ctx.moveTo(186, 96);
    ctx.lineTo(148, 84);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(72, 90);
    ctx.lineTo(110, 88);
    ctx.moveTo(146, 88);
    ctx.lineTo(184, 90);
    ctx.stroke();
  }

  // Mustache (Manager)
  if (mustache) {
    ctx.fillStyle = '#9ca3af';
    ctx.beginPath();
    ctx.ellipse(114, 158, 22, 9, -0.12, 0, Math.PI * 2);
    ctx.ellipse(142, 158, 22, 9, 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  if (emotion === 'laughing') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.arc(128, 168, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(108, 168, 40, 8);
    ctx.stroke();
  } else if (emotion === 'shocked' || emotion === 'scared') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.ellipse(128, 178, 20, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (emotion === 'angry') {
    ctx.beginPath();
    ctx.arc(128, 188, 20, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (emotion === 'happy' || emotion === 'smug') {
    ctx.beginPath();
    ctx.arc(128, 164, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(110, 174);
    ctx.lineTo(146, 174);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const DynamicActor: React.FC<DynamicActorProps> = ({
  position,
  rotationY = 0,
  pose,
  emotion,
  frame,
  palette,
  scale = 1,
  headGear = 'none',
  glasses = 'none',
  mustache = false,
  rightHandProp,
  leftHandProp,
}) => {
  const faceTex = useMemo(
    () => makeFaceTexture(emotion, palette.skin, mustache),
    [emotion, palette.skin, mustache]
  );

  // Subtle living motion (breathing, bob, walk cycle, gesture pulse)
  const breath = Math.sin(frame * 0.14) * 0.015;
  const walkPhase = frame * 0.28;
  const pulse = Math.sin(frame * 0.35);

  // Default joint Euler angles [x, y, z] — 100% predictable local axes!
  let pelvisY = 0.72 + breath;
  let torsoRot: [number, number, number] = [0, 0, 0];
  let headRot: [number, number, number] = [Math.sin(frame * 0.09) * 0.04, 0, 0];
  let lShoulder: [number, number, number] = [0.05, 0, 0.16];
  let lElbow: [number, number, number] = [-0.2, 0, 0];
  let rShoulder: [number, number, number] = [0.05, 0, -0.16];
  let rElbow: [number, number, number] = [-0.2, 0, 0];
  let lHip: [number, number, number] = [0, 0, 0];
  let rHip: [number, number, number] = [0, 0, 0];

  switch (pose) {
    case 'walk':
      pelvisY = 0.72 + Math.abs(Math.sin(walkPhase)) * 0.04;
      lHip = [Math.sin(walkPhase) * 0.55, 0, 0];
      rHip = [-Math.sin(walkPhase) * 0.55, 0, 0];
      lShoulder = [-Math.sin(walkPhase) * 0.45, 0, 0.15];
      rShoulder = [Math.sin(walkPhase) * 0.45, 0, -0.15];
      lElbow = [-0.35, 0, 0];
      rElbow = [-0.35, 0, 0];
      break;
    case 'arms_crossed_proud':
      torsoRot = [-0.06, 0, 0];
      headRot = [-0.06, Math.sin(frame * 0.08) * 0.08, 0.04];
      lShoulder = [-0.75, 0.35, -0.35];
      lElbow = [-1.15, 0, 0.45];
      rShoulder = [-0.75, -0.35, 0.35];
      rElbow = [-1.15, 0, -0.45];
      break;
    case 'hands_up_panic':
      pelvisY = 0.72 + Math.abs(pulse) * 0.03;
      torsoRot = [-0.08, 0, Math.sin(frame * 0.45) * 0.04];
      lShoulder = [-2.25 + pulse * 0.12, 0, 0.55];
      lElbow = [-0.65, 0, 0];
      rShoulder = [-2.25 - pulse * 0.12, 0, -0.55];
      rElbow = [-0.65, 0, 0];
      break;
    case 'point_accuse':
      torsoRot = [0.08, -0.18, 0];
      rShoulder = [-1.45 + pulse * 0.08, -0.1, -0.12];
      rElbow = [-0.15, 0, 0];
      lShoulder = [0.15, 0, 0.35];
      lElbow = [-0.7, 0, 0];
      break;
    case 'laugh_open':
      torsoRot = [-0.12 + pulse * 0.04, 0, 0];
      headRot = [-0.15 + pulse * 0.06, 0, 0];
      lShoulder = [-0.85, 0.25, 0.45];
      lElbow = [-0.55, 0, 0];
      rShoulder = [-0.95, -0.25, -0.45];
      rElbow = [-0.55, 0, 0];
      break;
    case 'gavel_slam': {
      const hit = Math.sin((frame % 24) / 24 * Math.PI);
      torsoRot = [0.1, 0, 0];
      rShoulder = [-1.65 + hit * 0.95, 0, -0.15];
      rElbow = [-0.45, 0, 0];
      lShoulder = [-0.55, 0, 0.22];
      lElbow = [-0.6, 0, 0];
      break;
    }
    case 'hold_paper_up':
      torsoRot = [0, 0.12, 0];
      rShoulder = [-1.15, -0.22, -0.22];
      rElbow = [-0.65, 0, 0];
      lShoulder = [-0.35, 0, 0.22];
      lElbow = [-0.45, 0, 0];
      break;
    case 'slam_desk': {
      const slam = Math.min(1, (frame % 45) / 10);
      torsoRot = [0.18, 0, 0];
      rShoulder = [-1.35 + slam * 0.45, 0, -0.15];
      rElbow = [-0.35, 0, 0];
      lShoulder = [-1.05, 0.15, 0.25];
      lElbow = [-0.3, 0, 0];
      break;
    }
    case 'carry_lift':
      pelvisY = 0.68 + Math.abs(Math.sin(walkPhase)) * 0.03;
      torsoRot = [0.14, 0, 0];
      lHip = [Math.sin(walkPhase) * 0.35, 0, 0];
      rHip = [-Math.sin(walkPhase) * 0.35, 0, 0];
      lShoulder = [-0.95, 0.15, 0.2];
      lElbow = [-0.65, 0, 0];
      rShoulder = [-0.95, -0.15, -0.2];
      rElbow = [-0.65, 0, 0];
      break;
    case 'recline_chill':
      pelvisY = 0.48;
      torsoRot = [-0.48, 0, 0];
      headRot = [0.22, Math.sin(frame * 0.06) * 0.08, 0];
      lShoulder = [-2.55, 0.4, 0.65];
      lElbow = [-1.35, 0, 0];
      rShoulder = [-2.55, -0.4, -0.65];
      rElbow = [-1.35, 0, 0];
      lHip = [-1.15, 0, 0.12];
      rHip = [-1.15, 0, -0.12];
      break;
    case 'hold_cheque':
      lShoulder = [-0.92, 0.22, 0.18];
      lElbow = [-0.55, 0, 0];
      rShoulder = [-0.92, -0.22, -0.18];
      rElbow = [-0.55, 0, 0];
      break;
    default:
      break;
  }

  const hairCol = palette.hair ?? '#3f2e21';

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Pelvis root */}
      <group position={[0, pelvisY, 0]}>
        {/* Pelvis / Hips */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.38, 0.18, 0.24]} />
          <meshStandardMaterial color={palette.pants} roughness={0.75} />
        </mesh>

        {/* Left Leg */}
        <group position={[-0.11, -0.08, 0]} rotation={lHip}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.42, 6, 12]} />
            <meshStandardMaterial color={palette.pants} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.58, 0.05]} castShadow>
            <boxGeometry args={[0.13, 0.1, 0.22]} />
            <meshStandardMaterial color={palette.shoes} roughness={0.6} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group position={[0.11, -0.08, 0]} rotation={rHip}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.42, 6, 12]} />
            <meshStandardMaterial color={palette.pants} roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.58, 0.05]} castShadow>
            <boxGeometry args={[0.13, 0.1, 0.22]} />
            <meshStandardMaterial color={palette.shoes} roughness={0.6} />
          </mesh>
        </group>

        {/* Articulated Torso */}
        <group position={[0, 0.09, 0]} rotation={torsoRot}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <capsuleGeometry args={[0.21, 0.26, 8, 16]} />
            <meshStandardMaterial color={palette.shirt} roughness={0.7} />
          </mesh>
          {/* Optional Suit Tie */}
          {palette.tie ? (
            <group position={[0, 0.28, 0.215]}>
              <mesh position={[0, 0.06, 0]}>
                <boxGeometry args={[0.08, 0.06, 0.02]} />
                <meshStandardMaterial color={palette.tie} roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.08, 0]}>
                <boxGeometry args={[0.065, 0.24, 0.02]} />
                <meshStandardMaterial color={palette.tie} roughness={0.45} />
              </mesh>
            </group>
          ) : null}

          {/* Left Arm -> Elbow -> Hand Socket */}
          <group position={[-0.25, 0.42, 0]} rotation={lShoulder}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.065, 0.2, 6, 12]} />
              <meshStandardMaterial color={palette.shirt} roughness={0.7} />
            </mesh>
            <group position={[0, -0.27, 0]} rotation={lElbow}>
              <mesh position={[0, -0.12, 0]} castShadow>
                <capsuleGeometry args={[0.058, 0.16, 6, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              <mesh position={[0, -0.24, 0]} castShadow>
                <sphereGeometry args={[0.068, 12, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              {/* True Left Hand Prop Socket */}
              {leftHandProp ? <group position={[0, -0.26, 0.06]}>{leftHandProp}</group> : null}
            </group>
          </group>

          {/* Right Arm -> Elbow -> Hand Socket */}
          <group position={[0.25, 0.42, 0]} rotation={rShoulder}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.065, 0.2, 6, 12]} />
              <meshStandardMaterial color={palette.shirt} roughness={0.7} />
            </mesh>
            <group position={[0, -0.27, 0]} rotation={rElbow}>
              <mesh position={[0, -0.12, 0]} castShadow>
                <capsuleGeometry args={[0.058, 0.16, 6, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              <mesh position={[0, -0.24, 0]} castShadow>
                <sphereGeometry args={[0.068, 12, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              {/* True Right Hand Prop Socket */}
              {rightHandProp ? <group position={[0, -0.26, 0.06]}>{rightHandProp}</group> : null}
            </group>
          </group>

          {/* Neck & Stylized Expressive Head */}
          <group position={[0, 0.56, 0]} rotation={headRot}>
            <mesh position={[0, 0.22, 0]} castShadow>
              <sphereGeometry args={[0.27, 24, 24]} />
              <meshStandardMaterial color={palette.skin} roughness={0.62} />
            </mesh>
            {/* Front Face Canvas Plate positioned cleanly OUTSIDE 0.27 head sphere (z=0.276 — zero sphere poke-through!) */}
            <mesh position={[0, 0.22, 0.276]}>
              <circleGeometry args={[0.215, 28]} />
              <meshBasicMaterial map={faceTex} transparent alphaTest={0.04} depthWrite={false} />
            </mesh>
            {/* Subtle 3D cartoon nose */}
            <mesh position={[0, 0.19, 0.292]}>
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshStandardMaterial color={palette.skin} roughness={0.6} />
            </mesh>
            {/* Ears */}
            <mesh position={[-0.27, 0.21, 0]}>
              <sphereGeometry args={[0.055, 10, 10]} />
              <meshStandardMaterial color={palette.skin} roughness={0.65} />
            </mesh>
            <mesh position={[0.27, 0.21, 0]}>
              <sphereGeometry args={[0.055, 10, 10]} />
              <meshStandardMaterial color={palette.skin} roughness={0.65} />
            </mesh>

            {/* Headgear (Hair / Judge Wig / Police Cap / Mover Cap) */}
            {headGear === 'spiky_hair' ? (
              <group position={[0, 0.44, -0.02]}>
                {[-0.12, 0, 0.12].map((dx, i) => (
                  <mesh key={i} position={[dx, 0.04, 0]} rotation={[0, 0, -dx * 1.6]}>
                    <coneGeometry args={[0.09, 0.18, 8]} />
                    <meshStandardMaterial color={hairCol} roughness={0.8} />
                  </mesh>
                ))}
                <mesh position={[0, -0.08, -0.05]}>
                  <sphereGeometry args={[0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                  <meshStandardMaterial color={hairCol} roughness={0.8} />
                </mesh>
              </group>
            ) : null}

            {headGear === 'parted_hair' ? (
              <mesh position={[0, 0.26, -0.02]}>
                <sphereGeometry args={[0.285, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
                <meshStandardMaterial color={hairCol} roughness={0.75} />
              </mesh>
            ) : null}

            {headGear === 'grey_curly' || headGear === 'judge_wig' ? (
              <group>
                {[-0.22, -0.12, 0, 0.12, 0.22].map((dx, i) => (
                  <mesh key={i} position={[dx, 0.42 - Math.abs(dx) * 0.45, -0.02]}>
                    <sphereGeometry args={[0.11, 12, 12]} />
                    <meshStandardMaterial color={headGear === 'judge_wig' ? '#f8fafc' : '#9ca3af'} roughness={0.85} />
                  </mesh>
                ))}
                {headGear === 'judge_wig' ? (
                  <>
                    <mesh position={[-0.28, 0.2, -0.02]}>
                      <capsuleGeometry args={[0.075, 0.22, 6, 10]} />
                      <meshStandardMaterial color="#f8fafc" roughness={0.85} />
                    </mesh>
                    <mesh position={[0.28, 0.2, -0.02]}>
                      <capsuleGeometry args={[0.075, 0.22, 6, 10]} />
                      <meshStandardMaterial color="#f8fafc" roughness={0.85} />
                    </mesh>
                  </>
                ) : null}
              </group>
            ) : null}

            {headGear === 'police_cap' || headGear === 'mover_cap' ? (
              <group position={[0, 0.42, 0.02]}>
                <mesh>
                  <cylinderGeometry args={[0.26, 0.27, 0.14, 18]} />
                  <meshStandardMaterial color={headGear === 'police_cap' ? '#172a4a' : '#2563eb'} roughness={0.55} />
                </mesh>
                <mesh position={[0, -0.05, 0.18]}>
                  <boxGeometry args={[0.32, 0.03, 0.2]} />
                  <meshStandardMaterial color={headGear === 'police_cap' ? '#0f172a' : '#1d4ed8'} roughness={0.4} />
                </mesh>
                {headGear === 'police_cap' ? (
                  <mesh position={[0, 0.01, 0.265]}>
                    <boxGeometry args={[0.08, 0.08, 0.02]} />
                    <meshStandardMaterial color="#facc15" metalness={0.7} roughness={0.25} />
                  </mesh>
                ) : null}
              </group>
            ) : null}

            {/* Glasses (Crisp solid 4-bar frames — zero diagonal wireframe X!) & Cool Black Sunglasses */}
            {glasses === 'black_frames' ? (
              <group position={[0, 0.245, 0.295]}>
                {[-0.082, 0.082].map((lx, i) => (
                  <group key={i} position={[lx, 0, 0]}>
                    <mesh position={[0, 0.036, 0]}>
                      <boxGeometry args={[0.115, 0.014, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                    <mesh position={[0, -0.036, 0]}>
                      <boxGeometry args={[0.115, 0.014, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                    <mesh position={[-0.052, 0, 0]}>
                      <boxGeometry args={[0.014, 0.082, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                    <mesh position={[0.052, 0, 0]}>
                      <boxGeometry args={[0.014, 0.082, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                  </group>
                ))}
                <mesh position={[0, 0.008, 0]}>
                  <boxGeometry args={[0.055, 0.014, 0.015]} />
                  <meshStandardMaterial color="#18181b" roughness={0.3} />
                </mesh>
              </group>
            ) : null}

            {glasses === 'sunglasses' ? (
              <group position={[0, 0.245, 0.298]}>
                <mesh position={[-0.085, 0, 0]}>
                  <boxGeometry args={[0.13, 0.08, 0.025]} />
                  <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.65} />
                </mesh>
                <mesh position={[0.085, 0, 0]}>
                  <boxGeometry args={[0.13, 0.08, 0.025]} />
                  <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.65} />
                </mesh>
                <mesh position={[0, 0.01, 0]}>
                  <boxGeometry args={[0.05, 0.02, 0.02]} />
                  <meshStandardMaterial color="#18181b" />
                </mesh>
              </group>
            ) : null}
          </group>
        </group>
      </group>
    </group>
  );
};
