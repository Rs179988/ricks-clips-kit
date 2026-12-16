// v4.0 Storyboard-Faithful 3D Macro Inserts & Accents for 08_bank_foreclosure.
// Uses StoryCard3D (crisp canvas-textured stamps, legal papers, numbered calendars, cheques, wooden signs) — ZERO ugly dark SignBoards!
import React from 'react';
import * as THREE from 'three';
import {
  StampBadge3D,
  LegalPaper3D,
  CalendarCard3D,
  WoodenSign3D,
} from '../../engine/world360/StoryCard3D';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Animated 3D yellow exclamation sparks (Shot 01, 02, 05, 09, 13) */
export const ExclamationSparks3D: React.FC<{
  position: [number, number, number];
  frame: number;
  scale?: number;
}> = ({ position, frame, scale = 1 }) => {
  const pulse = 1 + Math.sin(frame * 0.35) * 0.12;
  return (
    <group position={position} scale={scale * pulse}>
      {[-0.22, 0, 0.22].map((dx, i) => (
        <group key={i} position={[dx, Math.abs(dx) * -0.15, 0]} rotation={[0, 0, -dx * 1.4]}>
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[0.065, 0.24, 0.065]} />
            <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[0.065, 0.065, 0.065]} />
            <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.5} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Animated 3D blue sweat drops for panicked Manager (Shot 13) */
export const SweatDrops3D: React.FC<{ position: [number, number, number]; frame: number }> = ({
  position,
  frame,
}) => {
  const drop = (frame % 18) / 18;
  return (
    <group position={position}>
      {[-0.32, 0.32].map((dx, i) => (
        <mesh key={i} position={[dx, -drop * 0.22, 0.14]} scale={[1, 1.35, 1]}>
          <sphereGeometry args={[0.048, 10, 10]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
};

const MacroStudioStage: React.FC<{ bg?: string; wall?: string; table?: string; children: React.ReactNode }> = ({
  bg = '#312e81',
  wall = '#3730a3',
  table = '#4a3222',
  children,
}) => (
  <group>
    <mesh>
      <sphereGeometry args={[28, 20, 16]} />
      <meshBasicMaterial color={bg} side={THREE.BackSide} />
    </mesh>
    <ambientLight intensity={0.9} color="#ffffff" />
    <directionalLight position={[3, 6, 4]} intensity={2.0} color="#fff7ed" castShadow />
    <directionalLight position={[-4, 3, -2]} intensity={0.85} color="#93c5fd" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 14]} />
      <meshStandardMaterial color={table} roughness={0.62} />
    </mesh>
    <mesh position={[0, 3, -3.2]}>
      <boxGeometry args={[14, 7, 0.2]} />
      <meshStandardMaterial color={wall} roughness={0.85} />
    </mesh>
    {children}
  </group>
);

/** SHOT 03 (f437..f540): Sunny 3D Warm Wood-Plank "FLORIDA 2011" Signpost + Swaying Palm Trees! */
export const Florida2011SignSet: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const rise = clamp01(localFrame / 16);
  const sway = Math.sin(localFrame * 0.09) * 0.08;
  return (
    <group>
      <mesh>
        <sphereGeometry args={[36, 24, 16]} />
        <meshBasicMaterial color="#60a5fa" side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.98} color="#fffbeb" />
      <directionalLight position={[6, 10, 8]} intensity={2.1} color="#fef3c7" castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#4ade80" roughness={0.85} />
      </mesh>
      {/* Distant Florida skyline */}
      {[-3.2, -1.8, 1.9, 3.4].map((bx, i) => (
        <mesh key={i} position={[bx, 1.8 + (i % 2) * 0.9, -9.5]}>
          <boxGeometry args={[1.1, 3.6 + (i % 2) * 1.8, 1.0]} />
          <meshStandardMaterial color="#93c5fd" roughness={0.6} />
        </mesh>
      ))}
      {/* Swaying 3D Palm Trees */}
      {[-2.1, 2.1].map((px, idx) => (
        <group key={idx} position={[px, 0, -2.4]} rotation={[0, 0, sway * (idx === 0 ? 1 : -1)]}>
          <mesh position={[0, 1.9, 0]} rotation={[0, 0, idx === 0 ? -0.1 : 0.1]}>
            <cylinderGeometry args={[0.14, 0.22, 3.8, 10]} />
            <meshStandardMaterial color="#92400e" roughness={0.85} />
          </mesh>
          {[0, 1.1, 2.2, 3.3, 4.4, 5.5].map((ang, li) => (
            <mesh
              key={li}
              position={[Math.cos(ang) * 0.75, 3.85, Math.sin(ang) * 0.75]}
              rotation={[0.35, -ang, 0.25]}
            >
              <boxGeometry args={[1.45, 0.08, 0.36]} />
              <meshStandardMaterial color="#16a34a" roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Rising Wooden Plank FLORIDA 2011 Signpost */}
      <group position={[0, (rise - 1) * 1.5, 0]}>
        <mesh position={[-0.68, 0.72, -0.08]} castShadow>
          <boxGeometry args={[0.16, 1.5, 0.16]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
        <mesh position={[0.68, 0.72, -0.08]} castShadow>
          <boxGeometry args={[0.16, 1.5, 0.16]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
        <WoodenSign3D position={[0, 1.52, 0]} title="FLORIDA" subtitle="2011" width={1.95} height={1.08} />
      </group>
    </group>
  );
};

/** SHOT 05 (f705..f876): Crisp White Bank of America Paper + Red FORECLOSURE NOTICE Stamp + Sparks! */
export const ForeclosureStampMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const slam = clamp01((localFrame - 16) / 8);
  const stampZ = 0.25 + (1 - slam) * 1.4;
  return (
    <MacroStudioStage bg="#1e293b" wall="#334155" table="#452b1b">
      <LegalPaper3D
        position={[0, 1.15, -0.15]}
        rotation={[0, 0, -0.04]}
        width={1.62}
        height={1.98}
        title1="FORECLOSURE"
        title2="OFFICIAL BANK NOTICE"
        highlight="FORECLOSURE!"
        variant="foreclosure"
      />
      {/* Red Stamp slamming onto front of document */}
      <group position={[0.08, 0.85, stampZ]} rotation={[Math.PI / 2, 0, -0.12]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.76, 0.14, 0.34]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.13, 0.38, 14]} />
          <meshStandardMaterial color="#1f2937" roughness={0.45} />
        </mesh>
      </group>
      {slam > 0.85 ? <ExclamationSparks3D position={[-0.78, 1.85, 0.15]} frame={localFrame} scale={0.82} /> : null}
    </MacroStudioStage>
  );
};

/** SHOT 08 (f1296..f1513): 3 Crisp Numbered Spiral Calendars (Month 1, Month 2, Month 5) + Red STILL NOT PAID! Stamp! */
export const ThreeCalendarMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const s1 = clamp01(localFrame / 10);
  const s2 = clamp01((localFrame - 53) / 10);
  const s5 = clamp01((localFrame - 94) / 10);
  const stampIn = clamp01((localFrame - 142) / 10);

  return (
    <MacroStudioStage bg="#312e81" wall="#3730a3" table="#3b2618">
      {localFrame >= 0 ? (
        <CalendarCard3D position={[-0.64, 1.48, -0.25]} rotation={[0, 0, 0.06]} monthNumber="1" scale={Math.max(0.01, s1)} />
      ) : null}
      {localFrame >= 50 ? (
        <CalendarCard3D position={[0.0, 1.48, -0.22]} rotation={[0, 0, -0.02]} monthNumber="2" scale={Math.max(0.01, s2)} />
      ) : null}
      {localFrame >= 90 ? (
        <CalendarCard3D position={[0.64, 1.48, -0.25]} rotation={[0, 0, -0.06]} monthNumber="5" scale={Math.max(0.01, s5)} />
      ) : null}

      {localFrame >= 140 ? (
        <>
          <StampBadge3D
            position={[0, 0.65 + (1 - stampIn) * 0.85, 0.25]}
            rotation={[0, 0, -0.05]}
            width={1.68}
            height={0.68}
            line1="STILL"
            line2="NOT PAID!"
            borderColor="#dc2626"
            textColor="#b91c1c"
            scale={0.78 + stampIn * 0.22}
          />
          <ExclamationSparks3D position={[-0.78, 0.42, 0.3]} frame={localFrame} scale={0.58} />
        </>
      ) : null}
    </MacroStudioStage>
  );
};

/** SHOT 14b (f2395..f2516): 3D Rising Cost Tower + Crisp White/Green Stamp Badge! */
export const CostTowerMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const hFees = clamp01(localFrame / 16) * 0.95;
  const hTruck = clamp01((localFrame - 20) / 16) * 0.72;
  const hPolice = clamp01((localFrame - 40) / 16) * 0.82;
  const totalDrop = clamp01((localFrame - 62) / 12);
  return (
    <MacroStudioStage bg="#0f172a" wall="#1e293b" table="#3b2618">
      <mesh position={[-0.54, hFees / 2, 0]} castShadow>
        <boxGeometry args={[0.38, Math.max(0.04, hFees), 0.38]} />
        <meshStandardMaterial color="#10b981" roughness={0.4} />
      </mesh>
      <mesh position={[0, hTruck / 2, 0]} castShadow>
        <boxGeometry args={[0.38, Math.max(0.04, hTruck), 0.38]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.4} />
      </mesh>
      <mesh position={[0.54, hPolice / 2, 0]} castShadow>
        <boxGeometry args={[0.38, Math.max(0.04, hPolice), 0.38]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.4} />
      </mesh>
      {localFrame >= 60 ? (
        <mesh position={[0, 1.14 + (1 - totalDrop) * 1.4, 0]} castShadow>
          <boxGeometry args={[1.58, 0.22, 0.44]} />
          <meshStandardMaterial color="#eab308" metalness={0.65} roughness={0.25} />
        </mesh>
      ) : null}
      <StampBadge3D
        position={[0, 1.85, -0.95]}
        rotation={[0, 0, 0]}
        width={1.65}
        height={0.72}
        line1="FEES + TRUCK + POLICE"
        line2="TOTAL: $5,772!"
        borderColor="#059669"
        textColor="#065f46"
        showCheck
      />
    </MacroStudioStage>
  );
};
