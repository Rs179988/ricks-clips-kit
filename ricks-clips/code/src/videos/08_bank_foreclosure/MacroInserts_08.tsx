// v3.2 High-Impact 3D Macro Prop Insert Cutaways for 08_bank_foreclosure (Gate 0B Cinema Director Upgrade).
// Replaces static wall SignBoards with tangible animated 3D tabletop reveals synced to exact VO words:
//   1. CashOnDeedMacro: 5 green cash bundles slam onto House Deed + green PAID IN FULL stamp
//   2. ForeclosureStampMacro: Red FORECLOSURE rubber stamp smashes onto Bank Notice
//   3. CalendarTearMacro: 3D Calendar pages physically rip/fly off (Month 1 -> 5) beside empty $0 jar
//   4. CostTowerMacro: 3D animated cost breakdown bars (Fees + Truck + Police = $5,772) rising live on beat
import React from 'react';
import { SignBoard } from '../../engine/world360';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const MacroStudioStage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <group>
    <color attach="background" args={['#111827']} />
    <ambientLight intensity={0.72} color="#f8fafc" />
    <directionalLight position={[3, 6, 4]} intensity={2.1} color="#fff7ed" castShadow />
    <directionalLight position={[-4, 3, -2]} intensity={0.85} color="#60a5fa" />
    {/* Rich dark walnut macro tabletop */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 14]} />
      <meshStandardMaterial color="#3b2618" roughness={0.62} />
    </mesh>
    {/* Back studio wall */}
    <mesh position={[0, 3, -3.2]}>
      <boxGeometry args={[14, 7, 0.2]} />
      <meshStandardMaterial color="#1e293b" roughness={0.85} />
    </mesh>
    {children}
  </group>
);

/** MACRO INSERT 1 (f560..f695): 5 3D Cash Bundles slam onto House Deed + Green Stamp! */
export const CashOnDeedMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const stampDrop = clamp01((localFrame - 58) / 10);
  const stampY = 0.06 + (1 - stampDrop) * 1.4;
  return (
    <MacroStudioStage>
      {/* Cream House Deed Paper on table */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[1.65, 0.04, 2.05]} />
        <meshStandardMaterial color="#fef9c3" roughness={0.7} />
      </mesh>
      <SignBoard
        position={[0, 1.08, -1.35]}
        width={1.62}
        height={0.68}
        title="HOUSE DEED • 2011"
        subtitle="100% CASH • $0 LOAN"
        bgColor="#064e3b"
        accentColor="#34d399"
      />
      {/* 5 Thick 3D Cash Bundles slamming onto deed sequentially */}
      {[0, 1, 2, 3, 4].map((i) => {
        const drop = clamp01((localFrame - i * 10) / 8);
        if (localFrame < i * 10) return null;
        const y = 0.09 + i * 0.09 + (1 - drop) * 1.5;
        const x = (i % 2 === 0 ? -0.32 : 0.32) + (i - 2) * 0.03;
        const z = 0.25 - i * 0.12;
        return (
          <group key={i} position={[x, y, z]} rotation={[0, (i - 2) * 0.14, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.58, 0.09, 0.28]} />
              <meshStandardMaterial color="#16a34a" roughness={0.55} />
            </mesh>
            {/* Gold currency band */}
            <mesh position={[0, 0.002, 0]}>
              <boxGeometry args={[0.14, 0.094, 0.29]} />
              <meshStandardMaterial color="#facc15" roughness={0.4} />
            </mesh>
          </group>
        );
      })}
      {/* 3D Green Rubber Stamp slamming down */}
      <group position={[0.38, stampY, 0.55]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <boxGeometry args={[0.62, 0.12, 0.34]} />
          <meshStandardMaterial color="#059669" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.12, 0.36, 14]} />
          <meshStandardMaterial color="#78350f" roughness={0.5} />
        </mesh>
      </group>
    </MacroStudioStage>
  );
};

/** MACRO INSERT 2 (f790..f875): Red FORECLOSURE Rubber Stamp smashes onto Bank Notice! */
export const ForeclosureStampMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const slam = clamp01((localFrame - 18) / 8);
  const stampY = 0.05 + (1 - slam) * 1.6;
  return (
    <MacroStudioStage>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[1.65, 0.04, 2.05]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.72} />
      </mesh>
      {/* Red danger border stripe */}
      <mesh position={[0, 0.045, -0.72]}>
        <boxGeometry args={[1.45, 0.01, 0.24]} />
        <meshStandardMaterial color="#dc2626" roughness={0.5} />
      </mesh>
      {/* Red ink imprint once stamp hits */}
      {slam > 0.9 ? (
        <mesh position={[0, 0.046, 0.15]} rotation={[0, -0.18, 0]}>
          <boxGeometry args={[1.15, 0.01, 0.42]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.45} />
        </mesh>
      ) : null}
      <SignBoard
        position={[0, 1.08, -1.35]}
        width={1.62}
        height={0.68}
        title="BANK OF AMERICA"
        subtitle="FORECLOSURE NOTICE!"
        bgColor="#450a0a"
        accentColor="#f87171"
      />
      {/* Heavy Red Stamp smashing down */}
      <group position={[0.15, stampY, 0.25]} rotation={[0, -0.18, 0]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.78, 0.14, 0.36]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.14, 0.42, 14]} />
          <meshStandardMaterial color="#1f2937" roughness={0.45} />
        </mesh>
      </group>
    </MacroStudioStage>
  );
};

/** MACRO INSERT 3 (f1296..f1512): 3D Calendar Pages Physically Rip & Fly Off (Month 1 -> 5) beside Empty $0 Jar! */
export const CalendarTearMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const month = localFrame >= 115 ? 5 : localFrame >= 85 ? 4 : localFrame >= 60 ? 3 : localFrame >= 35 ? 2 : 1;
  const pageRip = (localFrame % 28) / 28;
  const redFlash = month >= 5 && Math.floor(localFrame / 8) % 2 === 0;
  return (
    <MacroStudioStage>
      {/* 3D Calendar Block with crisp date-grid squares (never blank white!) */}
      <group position={[-0.36, 0.78, -0.35]}>
        <mesh castShadow>
          <boxGeometry args={[1.05, 1.18, 0.22]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>
        {/* Red spiral top header */}
        <mesh position={[0, 0.48, 0.02]}>
          <boxGeometry args={[1.08, 0.24, 0.24]} />
          <meshStandardMaterial color="#dc2626" roughness={0.45} />
        </mesh>
        {/* 3x4 Calendar date-grid squares so it reads unmistakably as a calendar */}
        {[-0.3, -0.1, 0.1, 0.3].map((gx, ci) =>
          [0.18, -0.05, -0.28].map((gy, ri) => (
            <mesh key={`${ci}-${ri}`} position={[gx, gy, 0.12]}>
              <boxGeometry args={[0.14, 0.14, 0.015]} />
              <meshStandardMaterial
                color={(ri === 0 && ci < month) ? '#ef4444' : '#cbd5e1'}
                roughness={0.5}
              />
            </mesh>
          ))
        )}
        {/* Tearing/flying calendar page */}
        <mesh
          position={[pageRip * 1.15, -pageRip * 0.65, 0.16 + pageRip * 0.55]}
          rotation={[pageRip * 1.8, pageRip * 0.9, -pageRip * 1.4]}
        >
          <boxGeometry args={[0.98, 0.88, 0.02]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.65} />
        </mesh>
      </group>

      {/* Empty Glass $0 Bank Payment Jar (shifted inward so 100% inside 9:16 safe zone) */}
      <group position={[0.52, 0.42, 0.12]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.72, 20]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.42} roughness={0.12} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.27, 0.27, 0.09, 20]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>

      <SignBoard
        position={[0, 1.70, -1.25]}
        width={1.64}
        height={0.72}
        title={`MONTH ${month} OF 5`}
        subtitle={month >= 5 ? 'BANK PAID: $0!' : 'STILL $0 PAID...'}
        bgColor={redFlash ? '#7f1d1d' : '#1e293b'}
        accentColor={month >= 5 ? '#f87171' : '#fbbf24'}
      />
    </MacroStudioStage>
  );
};

/** MACRO INSERT 4 (f2365..f2490): 3D Rising Cost-Stacking Bar Tower (Fees + Truck + Police = $5,772)! */
export const CostTowerMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const hFees = clamp01(localFrame / 18) * 0.95;
  const hTruck = clamp01((localFrame - 24) / 18) * 0.72;
  const hPolice = clamp01((localFrame - 48) / 18) * 0.82;
  const totalDrop = clamp01((localFrame - 74) / 12);
  return (
    <MacroStudioStage>
      {/* Bar 1: Legal Fees ($2,534) */}
      <mesh position={[-0.56, hFees / 2, 0]} castShadow>
        <boxGeometry args={[0.40, Math.max(0.04, hFees), 0.40]} />
        <meshStandardMaterial color="#10b981" roughness={0.4} />
      </mesh>
      {/* Bar 2: Moving Truck */}
      <mesh position={[0, hTruck / 2, 0]} castShadow>
        <boxGeometry args={[0.40, Math.max(0.04, hTruck), 0.40]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.4} />
      </mesh>
      {/* Bar 3: Police / Sheriff */}
      <mesh position={[0.56, hPolice / 2, 0]} castShadow>
        <boxGeometry args={[0.40, Math.max(0.04, hPolice), 0.40]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.4} />
      </mesh>
      {/* Giant Gold Total Bar slamming across top */}
      {localFrame >= 72 ? (
        <mesh position={[0, 1.14 + (1 - totalDrop) * 1.4, 0]} castShadow>
          <boxGeometry args={[1.64, 0.22, 0.46]} />
          <meshStandardMaterial color="#eab308" metalness={0.65} roughness={0.25} />
        </mesh>
      ) : null}
      <SignBoard
        position={[0, 1.72, -1.25]}
        width={1.66}
        height={0.74}
        title="FEES + TRUCK + POLICE"
        subtitle="TOTAL: $5,772 PAID!"
        bgColor="#064e3b"
        accentColor="#34d399"
      />
    </MacroStudioStage>
  );
};
