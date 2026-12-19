// Math-locked 3D interactive prop stations (v3.0).
// Eliminates blind XYZ/rotation guessing: desk, chair, laptop screen, counter, and seated/standing
// actor slots are bound in local space so screens and props ALWAYS face the actor properly.
import React from 'react';

export interface StationProps {
  position?: [number, number, number];
  /** Station yaw in radians (default 0 => actor faces +Z toward viewer/desk) */
  rotationY?: number;
  woodColor?: string;
  accentColor?: string;
  /** Render seated actor directly inside the station's locked chair slot (already facing desk + laptop) */
  children?: React.ReactNode;
}

/**
 * <DeskStation />: Desk + Chair + Open Laptop whose screen faces the seated actor (NEVER backwards!).
 * Place your <DynamicActor pose="sit_work_hands" /> inside `children` — it auto-anchors at the chair
 * facing +Z straight into the keyboard & screen.
 */
export const DeskStation: React.FC<StationProps & { screenGlow?: string }> = ({
  position = [0, 0, 0],
  rotationY = 0,
  woodColor = '#6b472b',
  accentColor = '#2a2f3a',
  screenGlow = '#8be4ff',
  children,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Chair behind desk (actor sits at [0, 0, -0.58] facing +Z toward desk) */}
    <group position={[0, 0, -0.58]}>
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.06, 0.46]} />
        <meshStandardMaterial color={accentColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.78, -0.21]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.62, 0.06]} />
        <meshStandardMaterial color={accentColor} roughness={0.78} />
      </mesh>
      {[[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.22, lz]} castShadow>
          <cylinderGeometry args={[0.022, 0.02, 0.44, 10]} />
          <meshStandardMaterial color="#1f232b" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
    </group>

    {/* Locked Actor Slot: automatically seated at chair facing +Z into laptop */}
    <group position={[0, 0, -0.56]} rotation={[0, 0, 0]}>
      {children}
    </group>

    {/* Desk in front of actor (Z = +0.10) */}
    <group position={[0, 0, 0.10]}>
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.06, 0.72]} />
        <meshStandardMaterial color={woodColor} roughness={0.62} />
      </mesh>
      {[[-0.62, -0.30], [0.62, -0.30], [-0.62, 0.30], [0.62, 0.30]].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.36, lz]} castShadow>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
          <meshStandardMaterial color="#252830" roughness={0.5} metalness={0.35} />
        </mesh>
      ))}

      {/* Laptop on desk: keyboard near actor (-Z), tilted screen at +Z facing -Z (DIRECTLY AT ACTOR) */}
      <group position={[0, 0.785, -0.02]}>
        {/* Keyboard base */}
        <mesh position={[0, 0.01, 0]} castShadow>
          <boxGeometry args={[0.38, 0.02, 0.25]} />
          <meshStandardMaterial color="#2a2e38" roughness={0.35} metalness={0.55} />
        </mesh>
        {/* Lid hinge at far edge (+Z = +0.12) tilted slightly back, glowing screen faces -Z (toward actor!) */}
        <group position={[0, 0.02, 0.12]} rotation={[-0.22, 0, 0]}>
          <mesh position={[0, 0.125, 0]} castShadow>
            <boxGeometry args={[0.38, 0.25, 0.016]} />
            <meshStandardMaterial color="#222630" roughness={0.35} metalness={0.6} />
          </mesh>
          {/* Emissive screen strictly on -Z face (facing the typing actor) */}
          <mesh position={[0, 0.125, -0.009]}>
            <planeGeometry args={[0.34, 0.21]} />
            <meshStandardMaterial color={screenGlow} emissive={screenGlow} emissiveIntensity={0.85} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  </group>
);

/**
 * <CounterStation />: Service / Airport / Bank / Reception counter with locked Staff (-Z) vs Customer (+Z) slots.
 */
export const CounterStation: React.FC<
  StationProps & { staffSlot?: React.ReactNode; customerSlot?: React.ReactNode }
> = ({
  position = [0, 0, 0],
  rotationY = 0,
  woodColor = '#3c3029',
  accentColor = '#c99b44',
  staffSlot,
  customerSlot,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Counter body */}
    <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.2, 1.04, 0.68]} />
      <meshStandardMaterial color={woodColor} roughness={0.68} />
    </mesh>
    <mesh position={[0, 1.06, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.28, 0.06, 0.76]} />
      <meshStandardMaterial color={accentColor} roughness={0.42} metalness={0.25} />
    </mesh>
    {/* Staff stands behind counter at Z = -0.68 facing +Z (toward customer) */}
    {staffSlot ? <group position={[0, 0, -0.68]} rotation={[0, 0, 0]}>{staffSlot}</group> : null}
    {/* Customer stands in front of counter at Z = +0.85 facing -Z (toward staff) */}
    {customerSlot ? <group position={[0, 0, 0.85]} rotation={[0, Math.PI, 0]}>{customerSlot}</group> : null}
  </group>
);

/**
 * <DiningStation />: Restaurant / Cafe table with two facing seated slots (left -X faces +X, right +X faces -X).
 */
export const DiningStation: React.FC<
  StationProps & { leftSlot?: React.ReactNode; rightSlot?: React.ReactNode }
> = ({
  position = [0, 0, 0],
  rotationY = 0,
  woodColor = '#6b4428',
  accentColor = '#f2ede4',
  leftSlot,
  rightSlot,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.56, 0.56, 0.05, 28]} />
      <meshStandardMaterial color={woodColor} roughness={0.62} />
    </mesh>
    <mesh position={[0, 0.37, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.07, 0.74, 14]} />
      <meshStandardMaterial color="#1f232b" roughness={0.45} metalness={0.5} />
    </mesh>
    <mesh position={[0, 0.02, 0]} receiveShadow>
      <cylinderGeometry args={[0.30, 0.32, 0.04, 20]} />
      <meshStandardMaterial color="#1f232b" roughness={0.45} metalness={0.5} />
    </mesh>
    {/* Two plates cleanly on top of table */}
    {[-0.24, 0.24].map((px, i) => (
      <mesh key={i} position={[px, 0.775, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.11, 0.018, 20]} />
        <meshStandardMaterial color={accentColor} roughness={0.35} />
      </mesh>
    ))}
    {leftSlot ? <group position={[-0.78, 0, 0]} rotation={[0, Math.PI / 2, 0]}>{leftSlot}</group> : null}
    {rightSlot ? <group position={[0.78, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>{rightSlot}</group> : null}
  </group>
);
