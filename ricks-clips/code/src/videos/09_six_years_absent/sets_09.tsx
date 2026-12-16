// v4.0 360° Enclosed Micro-Sets & Hero Props for 09_six_years_absent
import React from 'react';
import { StampBadge3D, LegalPaper3D, CalendarCard3D, WoodenSign3D } from '../../engine/world360/StoryCard3D';

export const CashStack3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.28, 0.08, 0.14]} />
      <meshStandardMaterial color="#16a34a" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[0.07, 0.084, 0.144]} />
      <meshStandardMaterial color="#fef08a" roughness={0.4} />
    </mesh>
    <mesh position={[0.02, 0.122, 0.01]} rotation={[0, 0.18, 0]} castShadow>
      <boxGeometry args={[0.28, 0.08, 0.14]} />
      <meshStandardMaterial color="#22c55e" roughness={0.6} />
    </mesh>
    <mesh position={[0.02, 0.122, 0.01]} rotation={[0, 0.18, 0]}>
      <boxGeometry args={[0.07, 0.084, 0.144]} />
      <meshStandardMaterial color="#fef08a" roughness={0.4} />
    </mesh>
  </group>
);

export const GoldenTrophy3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.05, 0]} castShadow>
      <boxGeometry args={[0.18, 0.1, 0.18]} />
      <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.2} />
    </mesh>
    <mesh position={[0, 0.17, 0]} castShadow>
      <cylinderGeometry args={[0.03, 0.05, 0.14, 16]} />
      <meshStandardMaterial color="#eab308" roughness={0.2} metalness={0.85} />
    </mesh>
    <mesh position={[0, 0.30, 0]} castShadow>
      <cylinderGeometry args={[0.11, 0.04, 0.16, 20]} />
      <meshStandardMaterial color="#facc15" roughness={0.18} metalness={0.9} />
    </mesh>
    <mesh position={[0, 0.41, 0]}>
      <octahedronGeometry args={[0.055, 0]} />
      <meshStandardMaterial color="#fef08a" emissive="#eab308" emissiveIntensity={0.4} roughness={0.2} metalness={0.8} />
    </mesh>
  </group>
);

export const OfficeChair3D: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.06, 0]} castShadow>
      <cylinderGeometry args={[0.26, 0.28, 0.04, 12]} />
      <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.6} />
    </mesh>
    <mesh position={[0, 0.24, 0]} castShadow>
      <cylinderGeometry args={[0.035, 0.035, 0.34, 12]} />
      <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.8} />
    </mesh>
    <mesh position={[0, 0.44, 0]} castShadow>
      <boxGeometry args={[0.48, 0.08, 0.46]} />
      <meshStandardMaterial color="#334155" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.74, -0.20]} castShadow>
      <boxGeometry args={[0.46, 0.52, 0.07]} />
      <meshStandardMaterial color="#334155" roughness={0.7} />
    </mesh>
  </group>
);

const EnclosedRoom: React.FC<{
  floorColor: string;
  wallColor: string;
  trimColor: string;
  ceilingColor?: string;
}> = ({ floorColor, wallColor, trimColor, ceilingColor = '#e2e8f0' }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[12, 14]} />
      <meshStandardMaterial color={floorColor} roughness={0.82} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.4, 0]}>
      <planeGeometry args={[12, 14]} />
      <meshStandardMaterial color={ceilingColor} roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.2, -3.8]} receiveShadow>
      <boxGeometry args={[12, 4.4, 0.2]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.2, 6.8]}>
      <boxGeometry args={[12, 4.4, 0.2]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[-5.2, 2.2, 1.5]} receiveShadow>
      <boxGeometry args={[0.2, 4.4, 14]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[5.2, 2.2, 1.5]} receiveShadow>
      <boxGeometry args={[0.2, 4.4, 14]} />
      <meshStandardMaterial color={wallColor} roughness={0.85} />
    </mesh>
    <mesh position={[0, 0.08, -3.68]}>
      <boxGeometry args={[10.4, 0.16, 0.06]} />
      <meshStandardMaterial color={trimColor} roughness={0.6} />
    </mesh>
  </group>
);

export const CityHallStageSet: React.FC<{ showZeroStamp?: boolean }> = ({ showZeroStamp = false }) => (
  <group>
    <EnclosedRoom floorColor="#78350f" wallColor="#991b1b" trimColor="#facc15" ceilingColor="#fef3c7" />
    <mesh position={[0, 0.12, -0.4]} receiveShadow>
      <boxGeometry args={[5.4, 0.24, 3.4]} />
      <meshStandardMaterial color="#92400e" roughness={0.65} />
    </mesh>
    <mesh position={[0, 2.2, -3.55]}>
      <boxGeometry args={[7.2, 4.0, 0.14]} />
      <meshStandardMaterial color="#7f1d1d" roughness={0.9} />
    </mesh>
    {[-2.2, 2.2].map((x, i) => (
      <mesh key={i} position={[x, 2.1, -3.4]}>
        <cylinderGeometry args={[0.14, 0.16, 4.0, 16]} />
        <meshStandardMaterial color="#eab308" roughness={0.35} metalness={0.7} />
      </mesh>
    ))}
    <mesh position={[0, 0.72, -0.02]} castShadow receiveShadow>
      <boxGeometry args={[0.85, 0.96, 0.56]} />
      <meshStandardMaterial color="#78350f" roughness={0.55} />
    </mesh>
    <mesh position={[0, 1.22, -0.02]} castShadow>
      <boxGeometry args={[0.95, 0.06, 0.64]} />
      <meshStandardMaterial color="#eab308" roughness={0.35} metalness={0.6} />
    </mesh>
    <WoodenSign3D
      position={[-0.15, 2.75, -3.35]}
      title="CITY HALL"
      subtitle="20 YEARS"
      width={1.65}
      height={0.72}
    />
    {showZeroStamp && (
      <group>
        <OfficeChair3D position={[-0.95, 0.24, -0.55]} rotationY={0.4} />
        <LegalPaper3D
          position={[0.72, 1.42, -0.1]}
          rotation={[0, -0.18, 0]}
          title1="ATTENDANCE"
          title2="6 YEARS: 0%"
          highlight="0 DAYS"
          variant="foreclosure"
          scale={0.68}
        />
        <StampBadge3D
          position={[0.58, 2.08, 0.15]}
          rotation={[0, -0.12, -0.08]}
          line1="ABSENT"
          line2="6 YEARS!"
          scale={0.65}
        />
      </group>
    )}
  </group>
);

export const MacroDeskSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#334155" wallColor="#e2e8f0" trimColor="#475569" />
    <mesh position={[0, 0.72, -0.4]} castShadow receiveShadow>
      <boxGeometry args={[4.4, 0.12, 2.2]} />
      <meshStandardMaterial color="#b45309" roughness={0.55} />
    </mesh>
    <mesh position={[0, 0.35, -0.4]} receiveShadow>
      <boxGeometry args={[4.1, 0.70, 1.9]} />
      <meshStandardMaterial color="#78350f" roughness={0.7} />
    </mesh>
    <StampBadge3D
      position={[-0.95, 1.18, -0.35]}
      rotation={[-0.1, 0.12, -0.08]}
      line1="NO FAKE ID"
      line2="NO HACK"
      borderColor="#64748b"
      textColor="#334155"
      scale={0.75}
    />
    <LegalPaper3D
      position={[0.72, 1.38, -0.25]}
      rotation={[-0.08, -0.14, 0.04]}
      title1="OFFICIAL FILE"
      title2="SUPERVISOR"
      highlight="CONFUSION"
      variant="court"
      scale={0.95}
    />
    <StampBadge3D
      position={[0.72, 0.96, 0.08]}
      rotation={[-0.25, -0.1, 0.06]}
      line1="FILE"
      line2="CONFUSION"
      scale={0.54}
    />
  </group>
);

export const WaterPlantOfficeSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#cbd5e1" wallColor="#e0f2fe" trimColor="#0284c7" ceilingColor="#f8fafc" />
    <mesh position={[0, 3.1, -3.55]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.11, 0.11, 9.6, 16]} />
      <meshStandardMaterial color="#0284c7" roughness={0.35} metalness={0.65} />
    </mesh>
    <mesh position={[-2.2, 1.8, -3.55]}>
      <cylinderGeometry args={[0.09, 0.09, 3.6, 16]} />
      <meshStandardMaterial color="#0369a1" roughness={0.35} metalness={0.65} />
    </mesh>
    <WoodenSign3D
      position={[0, 2.55, -3.45]}
      title="SPAIN"
      subtitle="PLANT"
      width={1.95}
      height={0.82}
    />
    <mesh position={[0.45, 0.74, -0.65]} castShadow receiveShadow>
      <boxGeometry args={[1.9, 0.09, 0.95]} />
      <meshStandardMaterial color="#d97706" roughness={0.55} />
    </mesh>
    {[[-0.4, -1.05], [1.3, -1.05], [-0.4, -0.25], [1.3, -0.25]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.36, z]} castShadow>
        <boxGeometry args={[0.08, 0.72, 0.08]} />
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </mesh>
    ))}
    <OfficeChair3D position={[0.45, 0.004, -1.35]} rotationY={0.1} />
    <StampBadge3D
      position={[0.38, 1.18, -0.62]}
      rotation={[0, -0.1, 0]}
      line1="ZERO WORK"
      line2="EMPTY DESK"
      scale={0.64}
    />
  </group>
);

export const BureaucracyCrackSet: React.FC = () => (
  <group>
    <EnclosedRoom floorColor="#1e293b" wallColor="#334155" trimColor="#64748b" ceilingColor="#475569" />
    <mesh position={[-1.05, 0.72, -0.8]} castShadow receiveShadow>
      <boxGeometry args={[1.2, 0.12, 0.95]} />
      <meshStandardMaterial color="#0284c7" roughness={0.5} />
    </mesh>
    <StampBadge3D
      position={[-0.98, 1.48, -0.8]}
      rotation={[0, 0.12, 0]}
      line1="WATER BOARD"
      line2="-> CITY HALL"
      borderColor="#0284c7"
      textColor="#0369a1"
      scale={0.62}
    />
    <mesh position={[1.05, 0.72, -0.8]} castShadow receiveShadow>
      <boxGeometry args={[1.2, 0.12, 0.95]} />
      <meshStandardMaterial color="#b91c1c" roughness={0.5} />
    </mesh>
    <StampBadge3D
      position={[0.98, 1.48, -0.8]}
      rotation={[0, -0.12, 0]}
      line1="CITY HALL"
      line2="<- WATER BOARD"
      borderColor="#b91c1c"
      textColor="#991b1b"
      scale={0.62}
    />
    <mesh position={[0, 0.01, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.38, 4.2]} />
      <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.85} />
    </mesh>
    <StampBadge3D
      position={[0, 2.35, -0.8]}
      rotation={[0, 0, -0.05]}
      line1="SYSTEM"
      line2="CRACK!"
      scale={0.78}
    />
  </group>
);

export const HomeLivingSet: React.FC<{
  monthCount: 1 | 2 | 6;
  showCourtFine?: boolean;
}> = ({ monthCount, showCourtFine = false }) => (
  <group>
    <EnclosedRoom floorColor="#d6d3d1" wallColor="#fef3c7" trimColor="#92400e" ceilingColor="#fffbeb" />
    <mesh position={[0, 0.005, 0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[3.6, 2.6]} />
      <meshStandardMaterial color="#b45309" roughness={0.95} />
    </mesh>
    <mesh position={[-0.5, 0.28, -0.35]} castShadow receiveShadow>
      <boxGeometry args={[2.1, 0.46, 0.92]} />
      <meshStandardMaterial color="#0f766e" roughness={0.8} />
    </mesh>
    <mesh position={[-0.5, 0.72, -0.72]} castShadow>
      <boxGeometry args={[2.1, 0.62, 0.2]} />
      <meshStandardMaterial color="#115e59" roughness={0.8} />
    </mesh>
    <mesh position={[0.4, 0.36, 0.78]} castShadow receiveShadow>
      <boxGeometry args={[1.25, 0.07, 0.72]} />
      <meshStandardMaterial color="#78350f" roughness={0.5} />
    </mesh>
    <CashStack3D position={[0.3, 0.40, 0.75]} scale={1.1} />
    <CashStack3D position={[0.66, 0.40, 0.82]} scale={0.95} />
    <CalendarCard3D
      position={[0.35, 1.88, -0.85]}
      rotation={[0, -0.15, 0]}
      monthNumber={String(monthCount)}
      scale={0.62}
    />
    <StampBadge3D
      position={[0.25, 1.15, -0.15]}
      rotation={[0, -0.12, 0.05]}
      line1="30 LAKH/YR"
      line2="FREE SALARY"
      borderColor="#16a34a"
      textColor="#15803d"
      showCheck
      scale={0.55}
    />
    {showCourtFine && (
      <LegalPaper3D
        position={[-0.72, 1.52, -0.15]}
        rotation={[0, 0.16, -0.04]}
        title1="COURT FINE"
        title2="6 YRS LATE"
        highlight="TOO LATE!"
        variant="court"
        scale={0.56}
      />
    )}
  </group>
);
