// v3.3 15-Shot Storyboard-Faithful Animated 3D Sets & Macro Inserts for 08_bank_foreclosure.
// 100% Real Three.js 3D Geometry & Frame-Synced Animation (ZERO static PNG crops!):
//   - Shot 03: Florida2011SignSet (sunny sky dome, swaying 3D palm trees, wooden "FLORIDA 2011" signpost)
//   - Shot 05: ForeclosureStampMacro (tilted Bank of America document + smashing red FORECLOSURE NOTICE stamp + sparks)
//   - Shot 08: ThreeCalendarMacro (3 separate 3D calendars Month 1 -> Month 2 -> Month 5 + red STILL NOT PAID! stamp)
//   - Shot 14a: GiantChequeMacro (giant 3D Bank of America $5,772 cheque reveal + rising golden sparkle cubes)
//   - Shot 14b: CostTowerMacro (3D rising cost bars Fees + Truck + Police + gold $5,772 cap)
//   - Reusable 3D Animated Comic Accents: ExclamationSparks3D, SweatDrops3D, Sunglasses3D
import React from 'react';
import * as THREE from 'three';
import { SignBoard } from '../../engine/world360';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Animated 3D yellow exclamation sparks (for Shot 01, 02, 05, 09, 13) */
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
            <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.45} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[0.065, 0.065, 0.065]} />
            <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.45} roughness={0.35} />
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
      {[-0.28, 0.28].map((dx, i) => (
        <mesh key={i} position={[dx, -drop * 0.22, 0.12]} scale={[1, 1.35, 1]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
};

/** Cool black 3D sunglasses for Warren's Shot 15 Finale */
export const Sunglasses3D: React.FC = () => (
  <group position={[0, 0.055, 0.235]}>
    <mesh position={[-0.085, 0, 0]}>
      <boxGeometry args={[0.13, 0.075, 0.03]} />
      <meshStandardMaterial color="#09090b" roughness={0.15} metalness={0.6} />
    </mesh>
    <mesh position={[0.085, 0, 0]}>
      <boxGeometry args={[0.13, 0.075, 0.03]} />
      <meshStandardMaterial color="#09090b" roughness={0.15} metalness={0.6} />
    </mesh>
    <mesh position={[0, 0.01, 0]}>
      <boxGeometry args={[0.05, 0.022, 0.025]} />
      <meshStandardMaterial color="#18181b" roughness={0.3} />
    </mesh>
  </group>
);

const MacroStudioStage: React.FC<{ bg?: string; wall?: string; table?: string; children: React.ReactNode }> = ({
  bg = '#1e293b',
  wall = '#334155',
  table = '#4a3222',
  children,
}) => (
  <group>
    <mesh>
      <sphereGeometry args={[28, 20, 16]} />
      <meshBasicMaterial color={bg} side={THREE.BackSide} />
    </mesh>
    <ambientLight intensity={0.82} color="#f8fafc" />
    <directionalLight position={[3, 6, 4]} intensity={2.1} color="#fff7ed" castShadow />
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

/** SHOT 03 (f437..f540): Sunny 3D "FLORIDA 2011" Wooden Signpost + Swaying 3D Palm Trees! */
export const Florida2011SignSet: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const rise = clamp01(localFrame / 18);
  const sway = Math.sin(localFrame * 0.09) * 0.08;
  return (
    <group>
      {/* Bright daytime sky dome overriding NOIR */}
      <mesh>
        <sphereGeometry args={[36, 24, 16]} />
        <meshBasicMaterial color="#60a5fa" side={THREE.BackSide} />
      </mesh>
      <ambientLight intensity={0.95} color="#fffbeb" />
      <directionalLight position={[6, 10, 8]} intensity={2.2} color="#fef3c7" castShadow />

      {/* Sunlit Florida green grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#4ade80" roughness={0.85} />
      </mesh>

      {/* Distant stylized Florida skyline buildings */}
      {[-3.2, -1.8, 1.9, 3.4].map((bx, i) => (
        <mesh key={i} position={[bx, 1.8 + (i % 2) * 0.9, -9.5]}>
          <boxGeometry args={[1.1, 3.6 + (i % 2) * 1.8, 1.0]} />
          <meshStandardMaterial color="#93c5fd" roughness={0.6} />
        </mesh>
      ))}

      {/* Swaying 3D Palm Trees Left & Right */}
      {[-2.2, 2.2].map((px, idx) => (
        <group key={idx} position={[px, 0, -2.5]} rotation={[0, 0, sway * (idx === 0 ? 1 : -1)]}>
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

      {/* Rising Wooden 3D "FLORIDA 2011" Plank Signpost */}
      <group position={[0, (rise - 1) * 1.6, 0]}>
        <mesh position={[-0.72, 0.72, -0.08]} castShadow>
          <boxGeometry args={[0.16, 1.5, 0.16]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
        <mesh position={[0.72, 0.72, -0.08]} castShadow>
          <boxGeometry args={[0.16, 1.5, 0.16]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
        <SignBoard
          position={[0, 1.52, 0]}
          width={2.15}
          height={1.12}
          title="FLORIDA"
          subtitle="2011"
          bgColor="#b45309"
          accentColor="#fde68a"
        />
      </group>
    </group>
  );
};

/** SHOT 05 (f705..f876): 3D Bank of America Foreclosure Notice + Smashing Red Stamp + Sparks! */
export const ForeclosureStampMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const slam = clamp01((localFrame - 16) / 8);
  const stampY = 0.06 + (1 - slam) * 1.65;
  return (
    <MacroStudioStage bg="#1e293b" wall="#334155" table="#452b1b">
      {/* Cream/White Bank of America Document */}
      <mesh position={[0, 0.03, 0.1]} rotation={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[1.65, 0.04, 2.05]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.7} />
      </mesh>
      {/* Blue & Red Bank of America header stripes on document */}
      <mesh position={[-0.28, 0.055, -0.68]} rotation={[0, -0.06, 0]}>
        <boxGeometry args={[0.75, 0.01, 0.16]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.45} />
      </mesh>
      <mesh position={[0.42, 0.055, -0.68]} rotation={[0, -0.06, 0]}>
        <boxGeometry args={[0.48, 0.01, 0.16]} />
        <meshStandardMaterial color="#dc2626" roughness={0.45} />
      </mesh>
      {/* Red ink imprint once stamp hits */}
      {slam > 0.9 ? (
        <mesh position={[0, 0.056, 0.18]} rotation={[0, -0.16, 0]}>
          <boxGeometry args={[1.22, 0.01, 0.44]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.45} />
        </mesh>
      ) : null}
      <SignBoard
        position={[0, 1.15, -1.25]}
        width={1.68}
        height={0.72}
        title="BANK OF AMERICA"
        subtitle="FORECLOSURE NOTICE!"
        bgColor="#7f1d1d"
        accentColor="#fca5a5"
      />
      {/* Heavy Red Rubber Stamp smashing down */}
      <group position={[0.12, stampY, 0.22]} rotation={[0, -0.16, 0]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.82, 0.14, 0.36]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.14, 0.42, 14]} />
          <meshStandardMaterial color="#1f2937" roughness={0.45} />
        </mesh>
      </group>
      {slam > 0.85 ? <ExclamationSparks3D position={[-0.72, 0.65, 0.15]} frame={localFrame} scale={0.95} /> : null}
    </MacroStudioStage>
  );
};

/** SHOT 08 (f1296..f1513): THREE Separate 3D Calendars (Month 1 -> Month 2 -> Month 5) + Red STILL NOT PAID! Stamp! */
export const ThreeCalendarMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const s1 = clamp01(localFrame / 10);
  const s2 = clamp01((localFrame - 53) / 10); // f1349 "phir doosra"
  const s5 = clamp01((localFrame - 94) / 10); // f1390 "phir 5 mahine"
  const stampIn = clamp01((localFrame - 142) / 10); // f1438 "bank ne ek paisa nahi diya"

  const cals = [
    { x: -0.62, label: 'MONTH 1', scale: s1, show: localFrame >= 0, rotZ: 0.05 },
    { x: 0.0, label: 'MONTH 2', scale: s2, show: localFrame >= 50, rotZ: -0.02 },
    { x: 0.62, label: 'MONTH 5', scale: s5, show: localFrame >= 90, rotZ: -0.05 },
  ];

  return (
    <MacroStudioStage bg="#1e1b4b" wall="#312e81" table="#3b2618">
      {cals.map((c, idx) =>
        c.show ? (
          <group key={idx} position={[c.x, 1.15, -0.35]} rotation={[0, 0, c.rotZ]} scale={Math.max(0.01, c.scale)}>
            <mesh castShadow>
              <boxGeometry args={[0.52, 0.76, 0.14]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.6} />
            </mesh>
            {/* Red top spiral bar */}
            <mesh position={[0, 0.34, 0.02]}>
              <boxGeometry args={[0.54, 0.16, 0.16]} />
              <meshStandardMaterial color="#dc2626" roughness={0.45} />
            </mesh>
            {/* 3x3 Calendar date grid */}
            {[-0.13, 0, 0.13].map((gx, ci) =>
              [0.08, -0.08, -0.24].map((gy, ri) => (
                <mesh key={`${ci}-${ri}`} position={[gx, gy, 0.08]}>
                  <boxGeometry args={[0.085, 0.085, 0.015]} />
                  <meshStandardMaterial color={idx === 2 && ri === 0 ? '#ef4444' : '#94a3b8'} roughness={0.5} />
                </mesh>
              ))
            )}
          </group>
        ) : null
      )}

      {/* Top Month Counter SignBoard */}
      <SignBoard
        position={[0, 1.98, -1.1]}
        width={1.76}
        height={0.62}
        title={localFrame >= 90 ? 'MONTH 1  •  MONTH 2  •  MONTH 5' : localFrame >= 50 ? 'MONTH 1  •  MONTH 2' : 'MONTH 1'}
        subtitle={localFrame >= 140 ? 'BANK PAID: $0!' : 'WAITING FOR BANK...'}
        bgColor={localFrame >= 140 ? '#7f1d1d' : '#1e293b'}
        accentColor={localFrame >= 140 ? '#fca5a5' : '#fbbf24'}
      />

      {/* Red "STILL NOT PAID!" 3D Stamp slamming across bottom at f1438 */}
      {localFrame >= 140 ? (
        <group position={[0, 0.42 + (1 - stampIn) * 0.9, 0.35]} rotation={[0, 0, -0.05]} scale={0.75 + stampIn * 0.25}>
          <SignBoard
            position={[0, 0, 0]}
            width={1.72}
            height={0.54}
            title="STILL NOT PAID!"
            subtitle="$0 PAID IN 5 MONTHS"
            bgColor="#991b1b"
            accentColor="#fef08a"
          />
        </group>
      ) : null}
    </MacroStudioStage>
  );
};

/** SHOT 14b (f2395..f2516): 3D Rising Cost-Stacking Bar Tower (Fees + Truck + Police = $5,772)! */
export const CostTowerMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const hFees = clamp01(localFrame / 16) * 0.95;
  const hTruck = clamp01((localFrame - 20) / 16) * 0.72;
  const hPolice = clamp01((localFrame - 40) / 16) * 0.82;
  const totalDrop = clamp01((localFrame - 62) / 12);
  return (
    <MacroStudioStage bg="#0f172a" wall="#1e293b" table="#3b2618">
      <mesh position={[-0.56, hFees / 2, 0]} castShadow>
        <boxGeometry args={[0.4, Math.max(0.04, hFees), 0.4]} />
        <meshStandardMaterial color="#10b981" roughness={0.4} />
      </mesh>
      <mesh position={[0, hTruck / 2, 0]} castShadow>
        <boxGeometry args={[0.4, Math.max(0.04, hTruck), 0.4]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.4} />
      </mesh>
      <mesh position={[0.56, hPolice / 2, 0]} castShadow>
        <boxGeometry args={[0.4, Math.max(0.04, hPolice), 0.4]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.4} />
      </mesh>
      {localFrame >= 60 ? (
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
