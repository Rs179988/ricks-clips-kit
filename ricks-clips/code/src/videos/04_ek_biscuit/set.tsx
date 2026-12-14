// SET - "04_ek_biscuit": Azamgarh/Chennai India kit + custom 3D story props (biscuit packet, 15+1 grid, stray dogs, digital scale, gavel, cheque).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Azamgarh} from '../../engine/kits/india/azamgarh';
import {DESK, DESK_H, PTABLE, PODIUM, NOTICE} from '../../engine/kits/india/indiaData';
import type {Stage, BiscuitFx} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_ek_biscuit/voice.wav', bed: null};
export const useSetData = () => null;

const TEX_CACHE = new Map<string, THREE.CanvasTexture>();

function makeSignTex(
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
): THREE.CanvasTexture {
  const cached = TEX_CACHE.get(key);
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  TEX_CACHE.set(key, tex);
  return tex;
}

/** 3D Sunfeast Marie Light biscuit packet resting flush on its bottom face (local y = 0..0.11) */
const BiscuitPacket: React.FC<{position: [number, number, number]; rotY?: number; scale?: number}> = ({
  position,
  rotY = 0,
  scale = 1,
}) => {
  const tex = useMemo(
    () =>
      makeSignTex('packet_sunfeast_16_76g', 512, 256, (ctx, w, h) => {
        ctx.fillStyle = '#c62828';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f5c542';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#b71c1c';
        ctx.fillRect(24, 24, w - 48, 84);
        ctx.fillStyle = '#fff8e1';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MARIE LIGHT', w / 2, 78);
        ctx.fillStyle = '#1b1b1b';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('16 BISCUITS', w / 2, 168);
        ctx.fillStyle = '#8e1919';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('NET WT: 76g', w / 2, 218);
      }),
    [],
  );
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 0.11, 0.16]} />
        <meshStandardMaterial color="#c62828" roughness={0.55} />
      </mesh>
      {/* Top & front wrapper decals offset by +0.004 to avoid coplanar z-fighting */}
      <mesh position={[0, 0.114, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.34, 0.145]} />
        <meshStandardMaterial map={tex} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.055, 0.084]}>
        <planeGeometry args={[0.34, 0.095]} />
        <meshStandardMaterial map={tex} roughness={0.45} />
      </mesh>
    </group>
  );
};

/** Cute low-poly stray dog grounded strictly at y = 0 (paws at y = 0) */
const StrayDog: React.FC<{position: [number, number, number]; rotY?: number; color?: string; wag?: number}> = ({
  position,
  rotY = 0,
  color = '#c78c4e',
  wag = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    {/* 4 legs touching y=0 cleanly */}
    {[
      [-0.14, 0.13, 0.08],
      [0.14, 0.13, 0.08],
      [-0.14, 0.13, -0.08],
      [0.14, 0.13, -0.08],
    ].map(([lx, ly, lz], i) => (
      <mesh key={i} position={[lx, ly, lz]} castShadow>
        <boxGeometry args={[0.06, 0.26, 0.06]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
    ))}
    {/* Torso */}
    <mesh position={[0, 0.31, 0]} castShadow>
      <boxGeometry args={[0.42, 0.18, 0.2]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
    {/* Head + snout + ears */}
    <mesh position={[0.24, 0.44, 0]} castShadow>
      <boxGeometry args={[0.18, 0.16, 0.16]} />
      <meshStandardMaterial color={color} roughness={0.75} />
    </mesh>
    <mesh position={[0.35, 0.41, 0]}>
      <boxGeometry args={[0.09, 0.08, 0.1]} />
      <meshStandardMaterial color="#3b2618" roughness={0.7} />
    </mesh>
    <mesh position={[0.2, 0.54, 0.07]} rotation={[0.2, 0, -0.2]}>
      <boxGeometry args={[0.05, 0.09, 0.04]} />
      <meshStandardMaterial color="#7a4c28" roughness={0.8} />
    </mesh>
    <mesh position={[0.2, 0.54, -0.07]} rotation={[-0.2, 0, -0.2]}>
      <boxGeometry args={[0.05, 0.09, 0.04]} />
      <meshStandardMaterial color="#7a4c28" roughness={0.8} />
    </mesh>
    {/* Wagging tail */}
    <mesh position={[-0.24, 0.41, 0]} rotation={[0, wag, 0.6]}>
      <boxGeometry args={[0.16, 0.045, 0.045]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  </group>
);

const BiscuitProps: React.FC<{fx: BiscuitFx; f: number}> = ({fx, f}) => {
  const [dx, , dz] = DESK;
  const [tx, , tz] = PTABLE;
  const [px, , pz] = PODIUM;

  const hookTex = useMemo(
    () =>
      makeSignTex('hook_badge_1lakh', 512, 384, (ctx, w, h) => {
        ctx.fillStyle = '#fff8e7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#b71c1c';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1 BISCUIT KAM', w / 2, 86);
        ctx.fillStyle = '#7f1d1d';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('(75 PAISE)', w / 2, 140);
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(42, 185, w - 84, 140);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('₹1,00,000', w / 2, 255);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('COURT FINE!', w / 2, 305);
      }),
    [],
  );

  const missingTex = useMemo(
    () =>
      makeSignTex('missing_slot_q', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', w / 2, h / 2 + 4);
      }),
    [],
  );

  const priceTex = useMemo(
    () =>
      makeSignTex('price_75_paise', 384, 160, (ctx, w, h) => {
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('15 / 16 ONLY!', w / 2, 66);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('1 = 75 PAISE', w / 2, 124);
      }),
    [],
  );

  const mathPadTex = useMemo(
    () =>
      makeSignTex('math_pad_75p', 512, 384, (ctx, w, h) => {
        ctx.fillStyle = '#fdfbf2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 2;
        for (let y = 70; y < h; y += 44) {
          ctx.beginPath();
          ctx.moveTo(20, y);
          ctx.lineTo(w - 20, y);
          ctx.stroke();
        }
        ctx.fillStyle = '#1e3a8a';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('1 Biscuit = 75 Paise', 34, 108);
        ctx.fillText('x 50,00,000 Packs/Day', 34, 196);
        ctx.fillStyle = '#b91c1c';
        ctx.font = 'bold 48px sans-serif';
        ctx.fillText('= ₹29 LAKH / DAY!', 34, 290);
      }),
    [],
  );

  const dailyBoardTex = useMemo(
    () =>
      makeSignTex('daily_board_29lakh', 512, 320, (ctx, w, h) => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('50 LAKH PACKETS / DAY', w / 2, 95);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(36, 138, w - 72, 126);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('₹29 LAKH / DAY', w / 2, 220);
      }),
    [],
  );

  const claimTex = useMemo(
    () =>
      makeSignTex('lawyer_claim_76g', 384, 224, (ctx, w, h) => {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1e40af';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1e3a8a';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SOLD BY WEIGHT', w / 2, 82);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('76 GRAMS', w / 2, 168);
      }),
    [],
  );

  const scaleVal = fx.scaleGrams ?? 0;
  const scaleDanger = scaleVal >= 74;
  const scaleTex = makeSignTex(`scale_led_${scaleVal}_${scaleDanger ? 'red' : 'grn'}`, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = scaleDanger ? '#ef4444' : '#22c55e';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = scaleDanger ? '#ff3b30' : '#4ade80';
    ctx.font = 'bold 68px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${scaleVal}g`, w / 2, h / 2 - 6);
    if (scaleDanger) {
      ctx.fillStyle = '#fca5a5';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('UNDERWEIGHT! (76g)', w / 2, h - 22);
    }
  });

  const verdictTex = useMemo(
    () =>
      makeSignTex('verdict_batch_banned', 512, 320, (ctx, w, h) => {
        ctx.fillStyle = '#fefce8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CONSUMER COURT · AUG 2023', w / 2, 68);
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 14;
        ctx.strokeRect(46, 108, w - 92, 150);
        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('BATCH BANNED', w / 2, 198);
      }),
    [],
  );

  const chequeTex = useMemo(
    () =>
      makeSignTex('payout_cheque_110k', 640, 320, (ctx, w, h) => {
        ctx.fillStyle = '#ecfdf5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#065f46';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('COURT COMPENSATION ORDER', w / 2, 68);
        ctx.fillStyle = '#047857';
        ctx.font = 'bold 68px sans-serif';
        ctx.fillText('₹1,00,000', w / 2, 165);
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('+ ₹10,000 CASE EXPENSES', w / 2, 232);
        ctx.fillStyle = '#b91c1c';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('TOTAL: ₹1,10,000 FOR 1 BISCUIT', w / 2, 282);
      }),
    [],
  );

  const endBoardTex = useMemo(
    () =>
      makeSignTex('end_board_15vs16', 512, 256, (ctx, w, h) => {
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('75 PAISE -> ₹1,10,000', w / 2, 105);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('COUNT YOUR BISCUITS!', w / 2, 185);
      }),
    [],
  );

  const wag = Math.sin(f * 0.45) * 0.45;
  const biscuitCount = fx.biscuitCount ?? 0;

  return (
    <group>
      {/* Hook fine badge mounted cleanly in front of NOTICE board (+0.11z to avoid z-fighting) */}
      {(fx.hookBadge ?? 0) > 0.01 && (
        <group position={[NOTICE[0], 1.56, NOTICE[2] + 0.12]} scale={fx.hookBadge}>
          <mesh>
            <planeGeometry args={[1.18, 0.88]} />
            <meshStandardMaterial map={hookTex} roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* Stray dogs grounded at y=0 near Kirana Store */}
      {fx.dogs && (
        <>
          <StrayDog position={[-7.9, 0, 2.05]} rotY={0.45} color="#c78c4e" wag={wag} />
          <StrayDog position={[-8.6, 0, 2.45]} rotY={0.25} color="#8c6239" wag={-wag} />
        </>
      )}

      {/* Hero Biscuit Packet placed flush on its current surface */}
      {fx.packetLoc === 'kirana' && <BiscuitPacket position={[-5.95, 0.0, 1.45]} rotY={0.25} scale={1.15} />}
      {fx.packetLoc === 'table' && <BiscuitPacket position={[tx - 0.24, 0.75, tz - 0.14]} rotY={0.18} scale={1.0} />}
      {fx.packetLoc === 'court' && <BiscuitPacket position={[dx - 0.48, DESK_H, dz + 0.12]} rotY={0.22} scale={1.0} />}
      {fx.packetLoc === 'hall' && <BiscuitPacket position={[px - 0.18, 1.15, pz + 0.14]} rotY={-0.18} scale={1.05} />}

      {/* 15 round golden Marie biscuits + missing 16th red '?' on PTABLE (y = 0.75) */}
      {biscuitCount > 0 && (
        <group position={[tx + 0.08, 0.75, tz + 0.06]}>
          {Array.from({length: biscuitCount}).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const bx = (col - 1.5) * 0.115;
            const bz = (row - 1.5) * 0.115;
            return (
              <mesh key={i} position={[bx, 0.014, bz]} castShadow receiveShadow>
                <cylinderGeometry args={[0.046, 0.046, 0.024, 18]} />
                <meshStandardMaterial color="#e0a952" roughness={0.65} />
              </mesh>
            );
          })}
          {(fx.missingPulse ?? 0) > 0.01 && (
            <mesh
              position={[1.5 * 0.115, 0.022, 1.5 * 0.115]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={0.85 + 0.2 * Math.sin(f * 0.35)}
            >
              <planeGeometry args={[0.11, 0.11]} />
              <meshStandardMaterial map={missingTex} transparent roughness={0.4} />
            </mesh>
          )}
        </group>
      )}

      {/* Floating 75 PAISE callout above PTABLE */}
      {(fx.priceTag ?? 0) > 0.01 && (
        <group position={[tx + 0.08, 1.18, tz]} scale={fx.priceTag}>
          <mesh>
            <boxGeometry args={[0.64, 0.28, 0.03]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.018]}>
            <planeGeometry args={[0.62, 0.26]} />
            <meshStandardMaterial map={priceTex} roughness={0.4} />
          </mesh>
        </group>
      )}

      {/* Math pad resting flush on PTABLE (y = 0.754) */}
      {(fx.mathPad ?? 0) > 0.01 && (
        <mesh position={[tx, 0.756, tz + 0.02]} rotation={[-Math.PI / 2, 0, 0]} scale={fx.mathPad}>
          <planeGeometry args={[0.56, 0.42]} />
          <meshStandardMaterial map={mathPadTex} roughness={0.65} />
        </mesh>
      )}

      {/* Rising 50 Lakh Packets / Rs 29 Lakh Daily Board beside PTABLE */}
      {(fx.dailyBoard ?? 0) > 0.01 && (
        <group position={[tx - 0.85, 1.48, tz - 0.95]} scale={fx.dailyBoard}>
          <mesh castShadow>
            <boxGeometry args={[1.38, 0.88, 0.06]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.036]}>
            <planeGeometry args={[1.32, 0.82]} />
            <meshStandardMaterial map={dailyBoardTex} roughness={0.45} />
          </mesh>
        </group>
      )}

      {/* Courtroom Case File on DESK (y = DESK_H) */}
      {(fx.caseFile ?? 0) > 0.01 && (
        <mesh position={[dx - 0.52, DESK_H + 0.012, dz + 0.14]} scale={fx.caseFile} castShadow>
          <boxGeometry args={[0.3, 0.024, 0.36]} />
          <meshStandardMaterial color="#d97706" roughness={0.75} />
        </mesh>
      )}

      {/* Lawyer's 76 GRAMS defense placard */}
      {(fx.weightClaim ?? 0) > 0.01 && (
        <group position={[dx + 0.56, DESK_H + 0.38, dz + 0.08]} scale={fx.weightClaim}>
          <mesh castShadow>
            <boxGeometry args={[0.64, 0.38, 0.04]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.6, 0.34]} />
            <meshStandardMaterial map={claimTex} roughness={0.4} />
          </mesh>
        </group>
      )}

      {/* Hero 3D Digital Weighing Scale flush on Courtroom DESK (y = DESK_H) */}
      {(fx.scaleOn ?? 0) > 0.01 && (
        <group position={[dx + 0.06, DESK_H, dz + 0.04]} scale={fx.scaleOn}>
          {/* Scale body resting flush at local y = 0..0.08 */}
          <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.08, 0.34]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
          </mesh>
          {/* Steel weighing pan at y = 0.08..0.10 */}
          <mesh position={[0, 0.09, -0.02]} castShadow>
            <cylinderGeometry args={[0.14, 0.13, 0.02, 24]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.35} roughness={0.35} />
          </mesh>
          {/* Unwrapped biscuits stacked flush on the pan (y = 0.10..0.18) */}
          {scaleVal > 0 &&
            [0, 1, 2, 3, 4].map((layer) => (
              <mesh key={layer} position={[0, 0.112 + layer * 0.018, -0.02]} castShadow>
                <cylinderGeometry args={[0.055, 0.055, 0.016, 18]} />
                <meshStandardMaterial color="#e0a952" roughness={0.65} />
              </mesh>
            ))}
          {/* Angled front LED display showing 00g -> 74g RED */}
          <mesh position={[0, 0.14, 0.18]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.38, 0.19, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.142, 0.198]} rotation={[-0.25, 0, 0]}>
            <planeGeometry args={[0.35, 0.165]} />
            <meshStandardMaterial map={scaleTex} roughness={0.35} />
          </mesh>
        </group>
      )}

      {/* Wooden Judge Gavel + Sound Block on DESK */}
      {(fx.gavel ?? 0) > 0.01 && (
        <group position={[dx + 0.55, DESK_H, dz - 0.1]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.1, 0.04, 18]} />
            <meshStandardMaterial color="#5c3317" roughness={0.65} />
          </mesh>
          <group position={[0.14, 0.06, 0]} rotation={[0, 0, 0.65 * (1 - Math.sin(Math.min(1, fx.gavel ?? 0) * Math.PI))]}>
            <mesh position={[-0.1, 0.04, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.016, 0.016, 0.24, 10]} />
              <meshStandardMaterial color="#7c4620" roughness={0.6} />
            </mesh>
            <mesh position={[-0.21, 0.04, 0]} castShadow>
              <cylinderGeometry args={[0.042, 0.042, 0.13, 14]} />
              <meshStandardMaterial color="#4a2610" roughness={0.55} />
            </mesh>
          </group>
        </group>
      )}

      {/* Verdict Order Sheet (BATCH BANNED) */}
      {(fx.banStamp ?? 0) > 0.01 && (
        <group position={[dx + 0.05, DESK_H + 0.42, dz - 0.18]} scale={fx.banStamp}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.58, 0.04]} />
            <meshStandardMaterial color="#fefce8" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.88, 0.54]} />
            <meshStandardMaterial map={verdictTex} roughness={0.45} />
          </mesh>
        </group>
      )}

      {/* Victory Hall Giant Rs 1,00,000 + Rs 10,000 Cheque flush on PODIUM (y = 1.15) */}
      {(fx.cheque ?? 0) > 0.01 && (
        <group position={[px + 0.1, 1.54, pz - 0.05]} scale={fx.cheque}>
          <mesh castShadow>
            <boxGeometry args={[1.48, 0.76, 0.05]} />
            <meshStandardMaterial color="#059669" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.42, 0.7]} />
            <meshStandardMaterial map={chequeTex} roughness={0.4} />
          </mesh>
        </group>
      )}

      {/* End Callback Board in Victory Hall */}
      {(fx.endBoard ?? 0) > 0.01 && (
        <group position={[px - 0.35, 2.55, 0.12]} scale={fx.endBoard}>
          <mesh>
            <boxGeometry args={[1.8, 0.9, 0.05]} />
            <meshStandardMaterial color="#1e1b4b" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.74, 0.84]} />
            <meshStandardMaterial map={endBoardTex} roughness={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
};

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (
  <>
    <Azamgarh tod={tod} />
    <BiscuitProps fx={st.fx} f={f} />
  </>
);
export const SetAfter: React.FC<P> = () => null;
