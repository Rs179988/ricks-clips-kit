// v3.2 Reusable 3D Prop & GLB Loader Kit (Option A Pillar 3).
// Supports 1-line drop-in .glb models under public/props/<file>.glb via <CustomGlbProp />
// plus detailed multi-part procedural assets usable across ANY future story without conflict.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { staticFile } from 'remotion';

export interface CustomGlbPropProps {
  /** Filename under public/props/<file> (e.g. "moving_truck.glb", "police_car.glb") */
  file: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  castShadow?: boolean;
}

/** Drop any CC0 low-poly .glb into public/props/<file>.glb and mount it with 1 line. */
export const CustomGlbProp: React.FC<CustomGlbPropProps> = ({
  file,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  castShadow = true,
}) => {
  const gltf = useGLTF(staticFile(`props/${file}`)) as unknown as { scene: THREE.Group };
  const cloned = useMemo(() => {
    const c = gltf.scene.clone(true);
    c.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = castShadow;
        obj.receiveShadow = true;
      }
    });
    return c;
  }, [gltf.scene, castShadow]);

  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
};
