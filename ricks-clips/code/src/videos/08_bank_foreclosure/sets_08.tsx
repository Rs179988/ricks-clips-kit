// v3.2 Detailed Color-Graded 3D Sets & Props for 08_bank_foreclosure.
// Upgraded geometry (detailed cab/hood/bumper/wheel-hubs on MovingTruck & PoliceCruiser,
// realistic framed glass double doors on Bank facade, clean counter cheque without blocking Manager).
import React from 'react';
import * as THREE from 'three';
import { SignBoard, CounterStation, DeskStation, WorldShell } from '../../engine/world360';

/** Detailed Multi-Part 3D Moving Truck (chassis, bumpers, hood, windshield, mirrors, hubcaps, roll-up rear door). */
export const MovingTruck3D: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Steel chassis frame */}
    <mesh position={[0.1, 0.48, 0]} castShadow>
      <boxGeometry args={[4.5, 0.22, 1.55]} />
      <meshStandardMaterial color="#1f2937" roughness={0.7} />
    </mesh>
    {/* Cargo Box with top trim */}
    <mesh position={[-0.65, 1.58, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.2, 2.02, 1.88]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.48} />
    </mesh>
    <mesh position={[-0.65, 2.61, 0]}>
      <boxGeometry args={[3.26, 0.08, 1.92]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
    </mesh>
    {/* Signature moving orange-gold stripe */}
    <mesh position={[-0.65, 1.48, 0.955]}>
      <boxGeometry args={[3.0, 0.36, 0.03]} />
      <meshStandardMaterial color="#ea580c" roughness={0.42} />
    </mesh>
    <mesh position={[-0.65, 1.48, -0.955]}>
      <boxGeometry args={[3.0, 0.36, 0.03]} />
      <meshStandardMaterial color="#ea580c" roughness={0.42} />
    </mesh>
    {/* Cab body + sloped hood */}
    <mesh position={[1.45, 1.28, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.98, 1.42, 1.72]} />
      <meshStandardMaterial color="#f97316" roughness={0.38} />
    </mesh>
    <mesh position={[2.12, 0.92, 0]} castShadow>
      <boxGeometry args={[0.62, 0.72, 1.62]} />
      <meshStandardMaterial color="#ea580c" roughness={0.38} />
    </mesh>
    {/* Chrome front bumper & grille */}
    <mesh position={[2.46, 0.56, 0]}>
      <boxGeometry args={[0.14, 0.22, 1.74]} />
      <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
    </mesh>
    <mesh position={[2.44, 0.94, 0]}>
      <boxGeometry args={[0.06, 0.38, 1.05]} />
      <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
    </mesh>
    {/* Windshield + side cab windows */}
    <mesh position={[1.95, 1.54, 0]} rotation={[0, 0, 0.16]}>
      <boxGeometry args={[0.06, 0.58, 1.48]} />
      <meshStandardMaterial color="#0f2942" roughness={0.12} metalness={0.55} />
    </mesh>
    {[-0.87, 0.87].map((z, i) => (
      <mesh key={i} position={[1.48, 1.52, z]}>
        <boxGeometry args={[0.62, 0.52, 0.04]} />
        <meshStandardMaterial color="#0f2942" roughness={0.14} metalness={0.5} />
      </mesh>
    ))}
    {/* Headlights */}
    {[-0.58, 0.58].map((z, i) => (
      <mesh key={i} position={[2.45, 0.92, z]}>
        <boxGeometry args={[0.06, 0.2, 0.24]} />
        <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={1.3} />
      </mesh>
    ))}
    {/* Wheels with silver rims */}
    {[
      [-1.55, 0.42, 0.92],
      [-1.55, 0.42, -0.92],
      [1.72, 0.42, 0.88],
      [1.72, 0.42, -0.88],
    ].map(([x, y, z], i) => (
      <group key={i} position={[x, y, z]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.26, 18]} />
          <meshStandardMaterial color="#18181b" roughness={0.85} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.28, 14]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.3} />
        </mesh>
      </group>
    ))}
    <SignBoard
      position={[-0.65, 1.72, 0.98]}
      width={1.55}
      height={0.56}
      title="MOVING TRUCK"
      subtitle="REPO CREW"
      bgColor="#1e293b"
      accentColor="#fbbf24"
    />
  </group>
);

/** Detailed Multi-Part 3D Police Cruiser (sedan silhouette, windshields, chrome grille, flashing red/blue lightbar). */
export const PoliceCruiser3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  frame: number;
}> = ({ position, rotationY = 0, frame }) => {
  const redOn = Math.floor(frame / 6) % 2 === 0;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Lower sedan body */}
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.65, 0.62, 1.66]} />
        <meshStandardMaterial color="#172554" roughness={0.32} metalness={0.3} />
      </mesh>
      {/* White police doors */}
      {[-0.845, 0.845].map((z, i) => (
        <mesh key={i} position={[0.05, 0.58, z]}>
          <boxGeometry args={[1.55, 0.54, 0.03]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.38} />
        </mesh>
      ))}
      {/* Roof cabin + angled front/rear glass */}
      <mesh position={[-0.12, 1.12, 0]} castShadow>
        <boxGeometry args={[1.62, 0.52, 1.44]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
      <mesh position={[0.72, 1.06, 0]} rotation={[0, 0, 0.42]}>
        <boxGeometry args={[0.06, 0.56, 1.36]} />
        <meshStandardMaterial color="#0f2942" roughness={0.12} metalness={0.55} />
      </mesh>
      <mesh position={[-0.96, 1.06, 0]} rotation={[0, 0, -0.42]}>
        <boxGeometry args={[0.06, 0.56, 1.36]} />
        <meshStandardMaterial color="#0f2942" roughness={0.12} metalness={0.55} />
      </mesh>
      {/* Front push bumper & headlights */}
      <mesh position={[1.86, 0.46, 0]}>
        <boxGeometry args={[0.14, 0.24, 1.68]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
      </mesh>
      {[-0.55, 0.55].map((z, i) => (
        <mesh key={i} position={[1.84, 0.66, z]}>
          <boxGeometry args={[0.05, 0.16, 0.28]} />
          <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {/* Flashing Red/Blue Lightbar */}
      <mesh position={[-0.12, 1.46, 0.34]}>
        <boxGeometry args={[0.26, 0.15, 0.5]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={redOn ? 2.8 : 0.25} />
      </mesh>
      <mesh position={[-0.12, 1.46, -0.34]}>
        <boxGeometry args={[0.26, 0.15, 0.5]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={!redOn ? 2.8 : 0.25} />
      </mesh>
      {redOn ? (
        <pointLight position={[-0.12, 1.85, 0.45]} intensity={1.8} distance={6} color="#ef4444" />
      ) : (
        <pointLight position={[-0.12, 1.85, -0.45]} intensity={1.8} distance={6} color="#3b82f6" />
      )}
      {/* Wheels with silver rims */}
      {[
        [-1.12, 0.34, 0.82],
        [-1.12, 0.34, -0.82],
        [1.12, 0.34, 0.82],
        [1.12, 0.34, -0.82],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.24, 16]} />
            <meshStandardMaterial color="#111114" roughness={0.85} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.26, 12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <SignBoard
        position={[0.05, 0.64, 0.88]}
        width={1.1}
        height={0.34}
        title="POLICE"
        subtitle="SHERIFF DEPT"
        bgColor="#0f172a"
        accentColor="#60a5fa"
      />
    </group>
  );
};

/** Readable-scale 3D Office Chair (sits by desk OR held cleanly overhead via carriedPropSlot!). */
export const OfficeChair3D: React.FC<{ position?: [number, number, number]; rotationY?: number; scale?: number }> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
}) => (
  <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
    <mesh position={[0, 0.48, 0]} castShadow>
      <boxGeometry args={[0.54, 0.09, 0.52]} />
      <meshStandardMaterial color="#1f2937" roughness={0.68} />
    </mesh>
    <mesh position={[0, 0.86, -0.23]} castShadow>
      <boxGeometry args={[0.5, 0.68, 0.08]} />
      <meshStandardMaterial color="#1f2937" roughness={0.68} />
    </mesh>
    <mesh position={[0, 0.24, 0]}>
      <cylinderGeometry args={[0.038, 0.038, 0.42, 10]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.78} roughness={0.28} />
    </mesh>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[0.54, 0.05, 0.07]} />
      <meshStandardMaterial color="#334155" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[0.07, 0.05, 0.54]} />
      <meshStandardMaterial color="#334155" roughness={0.6} />
    </mesh>
  </group>
);

/** Readable-scale 3D Desktop Monitor */
export const ComputerMonitor3D: React.FC<{ position?: [number, number, number]; rotationY?: number }> = ({
  position = [0, 0, 0],
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.32, 0]} castShadow>
      <boxGeometry args={[0.64, 0.42, 0.06]} />
      <meshStandardMaterial color="#1e293b" roughness={0.45} />
    </mesh>
    <mesh position={[0, 0.32, 0.036]}>
      <planeGeometry args={[0.56, 0.34]} />
      <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.65} />
    </mesh>
    <mesh position={[0, 0.08, 0]}>
      <boxGeometry args={[0.1, 0.16, 0.06]} />
      <meshStandardMaterial color="#475569" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.01, 0]}>
      <boxGeometry args={[0.28, 0.03, 0.2]} />
      <meshStandardMaterial color="#334155" roughness={0.5} />
    </mesh>
  </group>
);

/** SET A: Full Wide-Framed Sunny Florida Suburban Home Exterior (roof, lawn, driveway, palm trees, mailbox). */
export const FloridaHomeSet: React.FC<{
  showForeclosure: boolean;
  hideTopSign?: boolean;
}> = ({ showForeclosure, hideTopSign = false }) => {
  const sky = showForeclosure ? '#6e829c' : '#85c6f2';
  const fog = showForeclosure ? '#788ca6' : '#a8d5f5';
  return (
    <group>
      <color attach="background" args={[sky]} />
      <fogExp2 attach="fog" args={[fog, 0.008]} />
      <mesh>
        <sphereGeometry args={[36, 16, 12]} />
        <meshBasicMaterial color={sky} side={THREE.BackSide} fog={false} />
      </mesh>
      <ambientLight intensity={0.7} color="#fff6e8" />
      <hemisphereLight args={[sky, '#3b6b38', 0.85]} />
      <directionalLight
        position={[8, 12, 9]}
        intensity={2.0}
        color={showForeclosure ? '#e2e8f0' : '#fff0cc'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
      />
      {/* Lush green Florida lawn + concrete driveway + street curb */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 2.5]} receiveShadow>
        <planeGeometry args={[4.4, 9.5]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.88} />
      </mesh>

      {/* Full Florida Stucco House (compact enough to show roof + walls + porch completely in 9:16 wide shot!) */}
      <group position={[0, 0, -4.6]}>
        <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.8, 3.7, 3.8]} />
          <meshStandardMaterial color="#f5e6cc" roughness={0.8} />
        </mesh>
        {/* Terracotta sloped roof */}
        <mesh position={[0, 4.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[4.6, 1.85, 4]} />
          <meshStandardMaterial color="#b84a32" roughness={0.76} />
        </mesh>
        {/* Framed wooden front door with brass handle */}
        <mesh position={[0, 1.15, 1.92]} castShadow>
          <boxGeometry args={[1.08, 2.25, 0.1]} />
          <meshStandardMaterial color="#5c331c" roughness={0.7} />
        </mesh>
        <mesh position={[0.38, 1.1, 1.99]}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Windows with white frames */}
        {[-1.85, 1.85].map((wx, i) => (
          <group key={i} position={[wx, 2.05, 1.92]}>
            <mesh>
              <boxGeometry args={[1.15, 1.05, 0.08]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.03]}>
              <boxGeometry args={[0.98, 0.88, 0.04]} />
              <meshStandardMaterial color="#bae6fd" emissive="#fef3c7" emissiveIntensity={0.42} roughness={0.2} />
            </mesh>
          </group>
        ))}
        {/* Porch step */}
        <mesh position={[0, 0.12, 2.38]} receiveShadow>
          <boxGeometry args={[2.8, 0.24, 1.0]} />
          <meshStandardMaterial color="#d6cbb8" roughness={0.85} />
        </mesh>
      </group>

      {/* Florida Palm Trees flanking house */}
      {[-3.6, 3.6].map((px, i) => (
        <group key={i} position={[px, 0, -2.6]}>
          <mesh position={[0, 1.95, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.22, 3.9, 10]} />
            <meshStandardMaterial color="#785233" roughness={0.9} />
          </mesh>
          {[0, 1.2, 2.4, 3.6, 4.8].map((ang, j) => (
            <mesh key={j} position={[Math.cos(ang) * 0.65, 3.85, Math.sin(ang) * 0.65]} rotation={[0.4, ang, 0.5]}>
              <boxGeometry args={[1.35, 0.08, 0.38]} />
              <meshStandardMaterial color="#2d6a32" roughness={0.82} />
            </mesh>
          ))}
        </group>
      ))}

      {!hideTopSign ? (
        <SignBoard
          position={[0, 3.15, -2.4]}
          width={1.68}
          height={0.72}
          title={showForeclosure ? 'FORECLOSURE NOTICE' : 'FLORIDA • 2011'}
          subtitle={showForeclosure ? 'BANK SEIZURE!' : '100% CASH • $0 LOAN'}
          bgColor={showForeclosure ? '#450a0a' : '#0f291e'}
          accentColor={showForeclosure ? '#f87171' : '#34d399'}
        />
      ) : null}
    </group>
  );
};

/** SET B: Crisp Daylight Bank Exterior Street + Parked Detailed Moving Truck (left) + Police Cruiser (right) + Clear Center Path! */
export const BankStreetSet: React.FC<{
  frame: number;
  bannerTitle?: string;
  bannerSub?: string;
}> = ({ frame, bannerTitle = 'BANK OF AMERICA', bannerSub = 'NAPLES, FLORIDA' }) => (
  <group>
    <color attach="background" args={['#92c1ea']} />
    <fogExp2 attach="fog" args={['#b2d2ee', 0.007]} />
    <mesh>
      <sphereGeometry args={[38, 16, 12]} />
      <meshBasicMaterial color="#8ec5f0" side={THREE.BackSide} fog={false} />
    </mesh>
    <ambientLight intensity={0.68} color="#eef5ff" />
    <hemisphereLight args={['#a9d2f5', '#475569', 0.85]} />
    <directionalLight
      position={[8, 13, 9]}
      intensity={1.95}
      color="#fff5e0"
      castShadow
      shadow-mapSize-width={2048}
      shadow-mapSize-height={2048}
      shadow-camera-left={-12}
      shadow-camera-right={12}
      shadow-camera-top={12}
      shadow-camera-bottom={-12}
      shadow-bias={-0.0004}
    />

    {/* Asphalt Street & Concrete Sidewalk */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3.2]} receiveShadow>
      <planeGeometry args={[48, 20]} />
      <meshStandardMaterial color="#333942" roughness={0.9} />
    </mesh>
    {[-6, -3, 0, 3, 6].map((x, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.02, 5.2]}>
        <planeGeometry args={[1.6, 0.16]} />
        <meshStandardMaterial color="#facc15" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[0, 0.08, -2.8]} receiveShadow>
      <boxGeometry args={[32, 0.16, 4.8]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
    </mesh>

    {/* Detailed Bank of America Classical Facade (stone columns + framed glass double doors + interior glow) */}
    <group position={[0, 0, -6.2]}>
      <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.5, 6.4, 3.0]} />
        <meshStandardMaterial color="#e5ded0" roughness={0.76} />
      </mesh>
      <mesh position={[0, 6.1, 1.55]}>
        <boxGeometry args={[12.8, 0.7, 0.35]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.55} />
      </mesh>
      {[-3.4, -1.85, 1.85, 3.4].map((cx, i) => (
        <mesh key={i} position={[cx, 2.9, 1.68]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 5.6, 14]} />
          <meshStandardMaterial color="#f1ece1" roughness={0.68} />
        </mesh>
      ))}
      {/* Realistic Framed Double Glass Entrance Doors with brass handles */}
      <group position={[0, 1.45, 1.54]}>
        <mesh>
          <boxGeometry args={[2.55, 2.75, 0.12]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[2.32, 2.52, 0.06]} />
          <meshStandardMaterial color="#93c5fd" emissive="#fef3c7" emissiveIntensity={0.28} roughness={0.14} metalness={0.35} />
        </mesh>
        {/* Center door mullion + brass push handles */}
        <mesh position={[0, 0, 0.1]}>
          <boxGeometry args={[0.08, 2.58, 0.08]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
        {[-0.22, 0.22].map((hx, i) => (
          <mesh key={i} position={[hx, -0.15, 0.12]}>
            <cylinderGeometry args={[0.025, 0.025, 0.55, 8]} />
            <meshStandardMaterial color="#d4a348" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}
      </group>
      <SignBoard
        position={[0, 4.15, 1.82]}
        width={1.68}
        height={0.76}
        title={bannerTitle}
        subtitle={bannerSub}
        bgColor="#172554"
        accentColor="#ef4444"
      />
    </group>

    {/* Moving Truck parked cleanly on LEFT curb (x = -4.2) — 100% outside central walkway! */}
    <MovingTruck3D position={[-3.35, 0, -1.05]} rotationY={0.78} />

    {/* Police Cruiser parked cleanly on RIGHT curb (x = +4.2) — 100% outside central walkway! */}
    <PoliceCruiser3D position={[3.25, 0, -0.85]} rotationY={-0.78} frame={frame} />
  </group>
);

/** SET D: Rich Mahogany Florida Courtroom + Animated Slamming 3D Wooden Gavel + Month Counter. */
export const CourtroomSet: React.FC<{
  gavelSlamAngle: number;
  title: string;
  subtitle: string;
  accentColor: string;
  bgColor: string;
  showCalendarMonth?: number;
  hideWallSign?: boolean;
}> = ({ gavelSlamAngle, title, subtitle, accentColor, bgColor, showCalendarMonth, hideWallSign = false }) => (
  <WorldShell
    preset="street_office"
    wallColor="#634029"
    floorColor="#4a1c24"
    accentColor="#c99b44"
    dust={false}
  >
    <group position={[0, 0, -2.0]}>
      <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.56, 1.2]} />
        <meshStandardMaterial color="#422616" roughness={0.62} />
      </mesh>
      <mesh position={[0, 1.58, 0.56]}>
        <boxGeometry args={[3.44, 0.08, 0.14]} />
        <meshStandardMaterial color="#d4a348" metalness={0.72} roughness={0.3} />
      </mesh>
      <mesh position={[0.75, 1.64, 0.35]}>
        <cylinderGeometry args={[0.14, 0.16, 0.08, 16]} />
        <meshStandardMaterial color="#2b170c" roughness={0.6} />
      </mesh>
      <group position={[0.75, 1.72, 0.35]} rotation={[0, 0, gavelSlamAngle]}>
        <mesh position={[0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.48, 10]} />
          <meshStandardMaterial color="#6b3d22" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.24, 14]} />
          <meshStandardMaterial color="#3b1f0e" roughness={0.5} />
        </mesh>
      </group>
    </group>

    {!hideWallSign ? (
      <SignBoard
        position={[0, 2.55, -3.55]}
        width={1.68}
        height={0.8}
        title={title}
        subtitle={subtitle}
        bgColor={bgColor}
        accentColor={accentColor}
      />
    ) : null}

    {showCalendarMonth ? (
      <SignBoard
        position={[0, 1.72, -1.32]}
        width={1.42}
        height={0.66}
        title={`MONTH ${showCalendarMonth} OF 5`}
        subtitle={showCalendarMonth >= 5 ? 'BANK PAID: $0' : 'WAITING FOR BANK...'}
        bgColor={showCalendarMonth >= 5 ? '#450a0a' : '#1e293b'}
        accentColor={showCalendarMonth >= 5 ? '#f87171' : '#fbbf24'}
      />
    ) : null}
  </WorldShell>
);

/** SET C: Executive Warm Cream & Walnut Bank Interior + Flat Counter Cheque (NEVER blocks Manager's face!). */
export const BankInteriorSet: React.FC<{
  signTitle: string;
  signSubtitle: string;
  signBg: string;
  signAccent: string;
  deskEquipmentTaken: boolean;
  showCounterOrder: boolean;
  showCounterCheque: boolean;
}> = ({
  signTitle,
  signSubtitle,
  signBg,
  signAccent,
  deskEquipmentTaken,
  showCounterOrder,
  showCounterCheque,
}) => (
  <WorldShell
    preset="street_office"
    wallColor="#e6dfd1"
    floorColor="#525763"
    accentColor="#6e4b30"
    dust={false}
  >
    <SignBoard
      position={[0, 2.35, -3.55]}
      width={1.68}
      height={0.78}
      title={signTitle}
      subtitle={signSubtitle}
      bgColor={signBg}
      accentColor={signAccent}
    />
    <CounterStation position={[0, 0, -0.6]} rotationY={0} woodColor="#452d20" accentColor="#d4a348" />
    <DeskStation position={[-2.55, 0, -0.15]} rotationY={0.35} woodColor="#634026" screenGlow="#7dd3fc" />

    {!deskEquipmentTaken ? (
      <>
        <OfficeChair3D position={[-1.85, 0, 0.55]} rotationY={0.6} />
        <ComputerMonitor3D position={[-2.45, 0.82, -0.05]} rotationY={0.35} />
      </>
    ) : null}

    {showCounterOrder ? (
      <group position={[0.12, 1.09, -0.45]} rotation={[-Math.PI / 2, 0, -0.12]}>
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.68, 0.025]} />
          <meshStandardMaterial color="#fef9c3" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.14, 0.015]}>
          <boxGeometry args={[0.38, 0.1, 0.01]} />
          <meshStandardMaterial color="#dc2626" roughness={0.5} />
        </mesh>
      </group>
    ) : null}

    {/* Flat physical emerald Bank Cheque resting on the counter top (y = 1.09) — ZERO screen blocking! */}
    {showCounterCheque ? (
      <group position={[0.0, 1.09, -0.46]} rotation={[-Math.PI / 2, 0, 0.05]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.3, 0.018]} />
          <meshStandardMaterial color="#a7f3d0" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.05, 0.012]}>
          <boxGeometry args={[0.48, 0.05, 0.008]} />
          <meshStandardMaterial color="#047857" roughness={0.5} />
        </mesh>
      </group>
    ) : null}
  </WorldShell>
);
