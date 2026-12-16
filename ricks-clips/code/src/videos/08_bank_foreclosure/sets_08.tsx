// v3.1 Story-Specific Color-Graded Micro-Sets & Readable-Scale 3D Props for 08_bank_foreclosure.
// Keeps src/engine/ untouched and dynamically satisfies RULE 0 (>=80% literal VO-to-Screen coverage) + 13 Hard Bans.
import React from 'react';
import { SignBoard, CounterStation, DeskStation, WorldShell } from '../../engine/world360';

/** Readable-scale 3D Moving Truck (Ban #11 compliant: full cab, cargo box, wheels, ramp). */
export const MovingTruck3D: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Cargo Box */}
    <mesh position={[-0.6, 1.55, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.4, 2.05, 1.85]} />
      <meshStandardMaterial color="#f5f3ee" roughness={0.55} />
    </mesh>
    {/* Yellow moving stripe */}
    <mesh position={[-0.6, 1.45, 0.94]}>
      <boxGeometry args={[3.2, 0.42, 0.03]} />
      <meshStandardMaterial color="#f59e0b" roughness={0.4} />
    </mesh>
    <mesh position={[-0.6, 1.45, -0.94]}>
      <boxGeometry args={[3.2, 0.42, 0.03]} />
      <meshStandardMaterial color="#f59e0b" roughness={0.4} />
    </mesh>
    {/* Truck Cab */}
    <mesh position={[1.65, 1.15, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.15, 1.35, 1.72]} />
      <meshStandardMaterial color="#d97706" roughness={0.42} />
    </mesh>
    {/* Cab Windshield */}
    <mesh position={[2.24, 1.35, 0]}>
      <boxGeometry args={[0.05, 0.58, 1.48]} />
      <meshStandardMaterial color="#1e3a5f" roughness={0.18} metalness={0.4} />
    </mesh>
    {/* Headlights */}
    {[-0.58, 0.58].map((z, i) => (
      <mesh key={i} position={[2.24, 0.72, z]}>
        <boxGeometry args={[0.06, 0.2, 0.28]} />
        <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={1.2} />
      </mesh>
    ))}
    {/* Wheels */}
    {[
      [-1.55, 0.42, 0.92],
      [-1.55, 0.42, -0.92],
      [1.55, 0.42, 0.88],
      [1.55, 0.42, -0.88],
    ].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.28, 16]} />
        <meshStandardMaterial color="#18181b" roughness={0.85} />
      </mesh>
    ))}
    {/* Side SignBoard on Cargo Box */}
    <SignBoard
      position={[-0.6, 1.72, 0.96]}
      width={1.55}
      height={0.58}
      title="MOVING TRUCK"
      subtitle="REPO CREW"
      bgColor="#1e293b"
      accentColor="#fbbf24"
    />
  </group>
);

/** Readable-scale 3D Police Cruiser with animated flashing red/blue roof lightbar. */
export const PoliceCruiser3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  frame: number;
}> = ({ position, rotationY = 0, frame }) => {
  const redOn = Math.floor(frame / 6) % 2 === 0;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Lower body */}
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 0.72, 1.65]} />
        <meshStandardMaterial color="#172554" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* White police doors */}
      <mesh position={[0.05, 0.65, 0.84]}>
        <boxGeometry args={[1.45, 0.62, 0.03]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>
      <mesh position={[0.05, 0.65, -0.84]}>
        <boxGeometry args={[1.45, 0.62, 0.03]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>
      {/* Roof cabin */}
      <mesh position={[-0.1, 1.18, 0]} castShadow>
        <boxGeometry args={[1.75, 0.56, 1.48]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
      {/* Flashing Red/Blue Lightbar */}
      <mesh position={[-0.1, 1.54, 0.34]}>
        <boxGeometry args={[0.28, 0.16, 0.52]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={redOn ? 2.6 : 0.25}
        />
      </mesh>
      <mesh position={[-0.1, 1.54, -0.34]}>
        <boxGeometry args={[0.28, 0.16, 0.52]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={!redOn ? 2.6 : 0.25}
        />
      </mesh>
      {redOn ? (
        <pointLight position={[-0.1, 1.9, 0.5]} intensity={1.8} distance={6} color="#ef4444" />
      ) : (
        <pointLight position={[-0.1, 1.9, -0.5]} intensity={1.8} distance={6} color="#3b82f6" />
      )}
      {/* Wheels */}
      {[
        [-1.1, 0.34, 0.82],
        [-1.1, 0.34, -0.82],
        [1.1, 0.34, 0.82],
        [1.1, 0.34, -0.82],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.24, 14]} />
          <meshStandardMaterial color="#111114" roughness={0.85} />
        </mesh>
      ))}
      <SignBoard
        position={[0.05, 0.72, 0.87]}
        width={1.1}
        height={0.36}
        title="POLICE"
        subtitle="SHERIFF DEPT"
        bgColor="#0f172a"
        accentColor="#60a5fa"
      />
    </group>
  );
};

/** Readable-scale 3D Office Chair (can sit by bank desk OR be lifted & carried by Mover!). */
export const OfficeChair3D: React.FC<{ position: [number, number, number]; rotationY?: number; tiltX?: number }> = ({
  position,
  rotationY = 0,
  tiltX = 0,
}) => (
  <group position={position} rotation={[tiltX, rotationY, 0]}>
    {/* Seat cushion */}
    <mesh position={[0, 0.48, 0]} castShadow>
      <boxGeometry args={[0.56, 0.1, 0.54]} />
      <meshStandardMaterial color="#1f2937" roughness={0.7} />
    </mesh>
    {/* Backrest */}
    <mesh position={[0, 0.88, -0.24]} castShadow>
      <boxGeometry args={[0.52, 0.72, 0.09]} />
      <meshStandardMaterial color="#1f2937" roughness={0.7} />
    </mesh>
    {/* Central chrome stem & 4-star base */}
    <mesh position={[0, 0.24, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 0.44, 10]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[0.58, 0.05, 0.08]} />
      <meshStandardMaterial color="#334155" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[0.08, 0.05, 0.58]} />
      <meshStandardMaterial color="#334155" roughness={0.6} />
    </mesh>
  </group>
);

/** Readable-scale 3D Desktop Monitor (lifted off bank desk by Mover!). */
export const ComputerMonitor3D: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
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

/** SET A: Warm Sunny Florida Suburban Home Exterior (Warren's 100% Cash House + Slamming Foreclosure Notice). */
export const FloridaHomeSet: React.FC<{
  showForeclosure: boolean;
  slamProgress: number;
  subtitleOverride?: string;
}> = ({ showForeclosure, slamProgress, subtitleOverride }) => {
  const sky = showForeclosure ? '#6c7e96' : '#87c5f0';
  const fog = showForeclosure ? '#75879e' : '#a8d5f5';
  const slamZ = -2.05 + (1 - slamProgress) * 1.4;
  return (
    <group>
      <color attach="background" args={[sky]} />
      <fogExp2 attach="fog" args={[fog, 0.014]} />
      <ambientLight intensity={0.68} color="#fff6e8" />
      <hemisphereLight args={[sky, '#3b6b38', 0.85]} />
      <directionalLight
        position={[7, 11, 7]}
        intensity={2.0}
        color={showForeclosure ? '#e2e8f0' : '#fff0cc'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0004}
      />
      {/* Lush green Florida lawn + concrete driveway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2.2]} receiveShadow>
        <planeGeometry args={[5.2, 8.5]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.88} />
      </mesh>

      {/* Warren's Stucco Florida House (warm cream walls + terracotta roof + porch) */}
      <group position={[0, 0, -4.4]}>
        <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 4.2, 4.4]} />
          <meshStandardMaterial color="#f5e6cc" roughness={0.8} />
        </mesh>
        {/* Terracotta sloped roof */}
        <mesh position={[0, 4.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[5.8, 2.1, 4]} />
          <meshStandardMaterial color="#b84a32" roughness={0.78} />
        </mesh>
        {/* Warm wooden front door */}
        <mesh position={[0, 1.2, 2.23]} castShadow>
          <boxGeometry args={[1.15, 2.3, 0.08]} />
          <meshStandardMaterial color="#6b3d22" roughness={0.72} />
        </mesh>
        {/* House windows */}
        {[-2.2, 2.2].map((wx, i) => (
          <mesh key={i} position={[wx, 2.1, 2.23]}>
            <boxGeometry args={[1.25, 1.15, 0.08]} />
            <meshStandardMaterial color="#bae6fd" emissive="#fef3c7" emissiveIntensity={0.45} roughness={0.2} />
          </mesh>
        ))}
        {/* Porch step */}
        <mesh position={[0, 0.14, 2.75]} receiveShadow>
          <boxGeometry args={[3.2, 0.28, 1.2]} />
          <meshStandardMaterial color="#d6cbb8" roughness={0.85} />
        </mesh>
      </group>

      {/* Florida Palm Trees flanking house */}
      {[-4.6, 4.6].map((px, i) => (
        <group key={i} position={[px, 0, -2.8]}>
          <mesh position={[0, 2.1, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.24, 4.2, 10]} />
            <meshStandardMaterial color="#785233" roughness={0.9} />
          </mesh>
          {[0, 1.2, 2.4, 3.6, 4.8].map((ang, j) => (
            <mesh key={j} position={[Math.cos(ang) * 0.7, 4.1, Math.sin(ang) * 0.7]} rotation={[0.4, ang, 0.5]}>
              <boxGeometry args={[1.5, 0.08, 0.42]} />
              <meshStandardMaterial color="#2d6a32" roughness={0.82} />
            </mesh>
          ))}
        </group>
      ))}

      {/* 9:16-Safe House Status Board */}
      <SignBoard
        position={[0, 3.35, -2.05]}
        width={1.68}
        height={0.74}
        title={showForeclosure ? 'FORECLOSURE NOTICE' : 'FLORIDA • 2011'}
        subtitle={subtitleOverride ?? (showForeclosure ? 'BANK SEIZURE!' : '100% CASH • $0 LOAN')}
        bgColor={showForeclosure ? '#450a0a' : '#0f291e'}
        accentColor={showForeclosure ? '#f87171' : '#34d399'}
      />

      {/* Giant Red Slamming Foreclosure Placard right on the front door */}
      {showForeclosure ? (
        <group position={[0, 1.45, slamZ]}>
          <SignBoard
            position={[0, 0, 0]}
            width={1.45}
            height={0.68}
            title="FORECLOSURE"
            subtitle="VACATE HOUSE"
            bgColor="#7f1d1d"
            accentColor="#fca5a5"
          />
        </group>
      ) : null}
    </group>
  );
};

/** SET B: Crisp Daylight Bank Exterior Street + 3D Moving Truck + 3D Police Cruiser. */
export const BankStreetSet: React.FC<{
  frame: number;
  truckX: number;
  bannerTitle?: string;
  bannerSub?: string;
}> = ({ frame, truckX, bannerTitle = 'BANK OF AMERICA', bannerSub = 'NAPLES, FLORIDA' }) => (
  <group>
    <color attach="background" args={['#96c2e8']} />
    <fogExp2 attach="fog" args={['#b2d2ee', 0.012]} />
    <ambientLight intensity={0.65} color="#eef5ff" />
    <hemisphereLight args={['#a9d2f5', '#475569', 0.85]} />
    <directionalLight
      position={[8, 12, 8]}
      intensity={1.95}
      color="#fff5e0"
      castShadow
      shadow-mapSize-width={2048}
      shadow-mapSize-height={2048}
      shadow-camera-left={-11}
      shadow-camera-right={11}
      shadow-camera-top={11}
      shadow-camera-bottom={-11}
      shadow-bias={-0.0004}
    />

    {/* Asphalt Street & Concrete Sidewalk */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.5]} receiveShadow>
      <planeGeometry args={[42, 18]} />
      <meshStandardMaterial color="#333942" roughness={0.9} />
    </mesh>
    {/* Yellow dashed road lane stripes */}
    {[-6, -3, 0, 3, 6].map((x, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.02, 4.2]}>
        <planeGeometry args={[1.6, 0.16]} />
        <meshStandardMaterial color="#facc15" roughness={0.7} />
      </mesh>
    ))}
    {/* Bank concrete sidewalk */}
    <mesh position={[0, 0.08, -2.2]} receiveShadow>
      <boxGeometry args={[28, 0.16, 4.6]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
    </mesh>

    {/* Bank of America Classical Facade (navy/cream stone + 4 columns + glass doors) */}
    <group position={[0, 0, -5.8]}>
      <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.5, 6.4, 3.2]} />
        <meshStandardMaterial color="#e5ded0" roughness={0.78} />
      </mesh>
      {/* Navy bank cornice */}
      <mesh position={[0, 6.1, 1.65]}>
        <boxGeometry args={[12.8, 0.7, 0.35]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.6} />
      </mesh>
      {/* Classical stone columns */}
      {[-3.6, -1.8, 1.8, 3.6].map((cx, i) => (
        <mesh key={i} position={[cx, 2.9, 1.75]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 5.6, 14]} />
          <meshStandardMaterial color="#f1ece1" roughness={0.7} />
        </mesh>
      ))}
      {/* Bank glass entrance doors */}
      <mesh position={[0, 1.45, 1.64]}>
        <boxGeometry args={[2.5, 2.7, 0.1]} />
        <meshStandardMaterial color="#1e3a5f" emissive="#1d4ed8" emissiveIntensity={0.28} roughness={0.2} />
      </mesh>
      <SignBoard
        position={[0, 4.15, 1.88]}
        width={1.68}
        height={0.76}
        title={bannerTitle}
        subtitle={bannerSub}
        bgColor="#172554"
        accentColor="#ef4444"
      />
    </group>

    {/* 3D Moving Truck parked/rolling outside branch */}
    <MovingTruck3D position={[truckX, 0, -0.35]} rotationY={0.22} />

    {/* 3D Police Cruiser with flashing red/blue lightbar */}
    <PoliceCruiser3D position={[2.85, 0, -0.25]} rotationY={-0.25} frame={frame} />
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
}> = ({ gavelSlamAngle, title, subtitle, accentColor, bgColor, showCalendarMonth }) => (
  <group>
    <WorldShell
      preset="street_office"
      wallColor="#634029"
      floorColor="#4a1c24"
      accentColor="#c99b44"
      dust={false}
    >
      {/* Elevated Mahogany Judge's Bench */}
      <group position={[0, 0, -2.0]}>
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.56, 1.2]} />
          <meshStandardMaterial color="#422616" roughness={0.62} />
        </mesh>
        {/* Brass trim rail on bench */}
        <mesh position={[0, 1.58, 0.56]}>
          <boxGeometry args={[3.44, 0.08, 0.14]} />
          <meshStandardMaterial color="#d4a348" metalness={0.72} roughness={0.3} />
        </mesh>
        {/* Sound block & Animated 3D Wooden Gavel */}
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

      {/* Courtroom Main Order / Month Counter SignBoard */}
      <SignBoard
        position={[0, 2.55, -3.55]}
        width={1.68}
        height={0.8}
        title={title}
        subtitle={subtitle}
        bgColor={bgColor}
        accentColor={accentColor}
      />

      {/* Giant Readable 3D Wall Calendar / Month Counter during 5-Month Wait */}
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
  </group>
);

/** SET C: Executive Warm Cream & Walnut Bank Interior (ZERO dull mono-grey box!) + Removable Chair/Monitor + Counter Props. */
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

    {/* Removable Bank Office Chair & Desktop Monitor right beside desk (disappear when Mover picks them up!) */}
    {!deskEquipmentTaken ? (
      <>
        <OfficeChair3D position={[-1.85, 0, 0.55]} rotationY={0.6} />
        <ComputerMonitor3D position={[-2.45, 0.82, -0.05]} rotationY={0.35} />
      </>
    ) : null}

    {/* Readable 3D Seizure Order slammed flat onto the Bank Counter */}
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

    {/* Readable 3D Emerald $5,772 Cheque on Counter */}
    {showCounterCheque ? (
      <SignBoard
        position={[0.0, 1.48, -0.42]}
        width={1.18}
        height={0.5}
        title="BANK CHEQUE"
        subtitle="PAY $5,772.00"
        bgColor="#064e3b"
        accentColor="#34d399"
      />
    ) : null}
  </WorldShell>
);
