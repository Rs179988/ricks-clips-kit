// v4.0 Macro Inserts & Hand Props for 09_six_years_absent (Zero dark voids, 9:16-safe framing)
import React from 'react';
import { StampBadge3D, CalendarCard3D } from '../../engine/world360/StoryCard3D';
import { CashStack3D } from './sets_09';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Shot 02 Macro: No Fake ID, No Hack — Pure File Confusion */
export const FileConfusionMacro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const folderSlide = clamp01((localFrame - 95) / 20);
  const stampPop = clamp01((localFrame - 118) / 14);
  const leftX = -1.6 + folderSlide * 1.15;
  const rightX = 1.6 - folderSlide * 1.15;

  return (
    <group>
      {/* Warm wooden desk macro backdrop (fully enclosed, zero dark void) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#b45309" roughness={0.62} />
      </mesh>
      <mesh position={[0, 2.5, -3.5]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#f1ece1" roughness={0.85} />
      </mesh>

      {/* No Fake ID & No Hack badges */}
      <StampBadge3D
        position={[-0.78, 1.92, -0.4]}
        rotation={[0, 0, 0.06]}
        width={1.18}
        height={0.56}
        line1="NO FAKE ID"
        line2="X"
        borderColor="#dc2626"
        textColor="#991b1b"
        scale={clamp01(localFrame / 14)}
      />
      <StampBadge3D
        position={[0.78, 1.92, -0.4]}
        rotation={[0, 0, -0.06]}
        width={1.18}
        height={0.56}
        line1="NO HACK"
        line2="X"
        borderColor="#dc2626"
        textColor="#991b1b"
        scale={clamp01((localFrame - 35) / 14)}
      />

      {/* Colliding 3D File Folders: Water Board vs City Hall */}
      <group position={[leftX, 0.85, 0.25]} rotation={[0.15, 0.12, -0.08]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.68, 0.08]} />
          <meshStandardMaterial color="#0284c7" roughness={0.55} />
        </mesh>
        <StampBadge3D
          position={[0, 0, 0.06]}
          rotation={[0, 0, 0]}
          width={0.78}
          height={0.42}
          line1="WATER"
          line2="BOARD"
          borderColor="#0369a1"
          textColor="#0c4a6e"
        />
      </group>

      <group position={[rightX, 0.85, 0.25]} rotation={[0.15, -0.12, 0.08]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.68, 0.08]} />
          <meshStandardMaterial color="#dc2626" roughness={0.55} />
        </mesh>
        <StampBadge3D
          position={[0, 0, 0.06]}
          rotation={[0, 0, 0]}
          width={0.78}
          height={0.42}
          line1="CITY"
          line2="HALL"
          borderColor="#b91c1c"
          textColor="#7f1d1d"
        />
      </group>

      {stampPop > 0.05 && (
        <StampBadge3D
          position={[0, 1.25, 0.85]}
          rotation={[0, 0, -0.05]}
          width={1.68}
          height={0.72}
          line1="FILE"
          line2="CONFUSION!"
          borderColor="#d97706"
          textColor="#b45309"
          scale={0.5 + 0.5 * stampPop}
        />
      )}
    </group>
  );
};

/** Shot 05a Macro: Month 1 -> Month 2 -> Full Year Calendar Progression */
export const ThreeCalendarMacro09: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const c1 = clamp01(localFrame / 14);
  const c2 = clamp01((localFrame - 38) / 14);
  const c3 = clamp01((localFrame - 76) / 14);

  return (
    <group>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#e7d7c1" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.5, -3.5]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.85} />
      </mesh>

      <CalendarCard3D
        position={[-1.08, 1.32, 0.0]}
        rotation={[0, 0.08, 0]}
        monthNumber="1M"
        scale={0.85 * c1}
      />
      <CalendarCard3D
        position={[0.0, 1.32, 0.15]}
        rotation={[0, 0, 0]}
        monthNumber="2M"
        scale={0.85 * c2}
      />
      <CalendarCard3D
        position={[1.08, 1.32, 0.0]}
        rotation={[0, -0.08, 0]}
        monthNumber="1Y"
        scale={0.85 * c3}
      />

      {c2 > 0.1 && <CashStack3D position={[0, 0.25, 0.65]} scale={1.1} />}
      {c3 > 0.1 && (
        <StampBadge3D
          position={[0, 2.18, 0.35]}
          rotation={[0, 0, -0.04]}
          width={1.72}
          height={0.68}
          line1="SALARY: 100%"
          line2="WORK: 0%"
          borderColor="#16a34a"
          textColor="#15803d"
          showCheck
          scale={0.5 + 0.5 * c3}
        />
      )}
    </group>
  );
};

/** Gold Award Trophy mounted in Mayor's Right Hand */
export const GoldTrophyProp: React.FC = () => (
  <group position={[0, 0.08, 0]}>
    <mesh position={[0, 0.04, 0]} castShadow>
      <boxGeometry args={[0.14, 0.08, 0.14]} />
      <meshStandardMaterial color="#451a03" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.16, 0]} castShadow>
      <cylinderGeometry args={[0.03, 0.05, 0.16, 10]} />
      <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.3, 0]} castShadow>
      <cylinderGeometry args={[0.12, 0.06, 0.18, 14]} />
      <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.18} />
    </mesh>
  </group>
);

/** Leather Briefcase mounted in Joaquin's Hand */
export const BriefcaseProp: React.FC = () => (
  <group position={[0, -0.18, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.08, 0.28, 0.38]} />
      <meshStandardMaterial color="#78350f" roughness={0.55} />
    </mesh>
    <mesh position={[0, 0.16, 0]}>
      <boxGeometry args={[0.04, 0.05, 0.14]} />
      <meshStandardMaterial color="#451a03" roughness={0.5} />
    </mesh>
  </group>
);

/** Coffee Mug mounted in Joaquin's Hand */
export const CoffeeMugProp: React.FC = () => (
  <group position={[0, 0.04, 0]}>
    <mesh castShadow>
      <cylinderGeometry args={[0.055, 0.05, 0.12, 12]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.055, 0]}>
      <cylinderGeometry args={[0.048, 0.048, 0.01, 12]} />
      <meshStandardMaterial color="#451a03" roughness={0.4} />
    </mesh>
  </group>
);

/** Wooden Judge Gavel mounted in Judge's Right Hand */
export const JudgeGavelProp09: React.FC = () => (
  <group rotation={[0.4, 0, 0.2]}>
    <mesh position={[0, -0.12, 0]} castShadow>
      <cylinderGeometry args={[0.025, 0.028, 0.34, 10]} />
      <meshStandardMaterial color="#78350f" roughness={0.65} />
    </mesh>
    <mesh position={[0, -0.28, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.068, 0.068, 0.22, 12]} />
      <meshStandardMaterial color="#92400e" roughness={0.55} />
    </mesh>
  </group>
);
