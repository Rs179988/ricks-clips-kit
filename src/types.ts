export type Vec3 = [number, number, number];

export type CameraPace = 'action' | 'story' | 'calm';

export type CameraIntentId =
  | 'HOOK_ORBIT_PULLBACK'
  | 'FULL_ORBIT_180'
  | 'ORBIT_360_HERO'
  | 'CRANE_BOOM_UP_REVEAL'
  | 'CONTEXT_HIGH_WIDE'
  | 'DOLLY_ZOOM_VERTIGO'
  | 'DUTCH_TILT_TENSION'
  | 'RACK_PUSH_PUNCHIN'
  | 'WHIP_PAN_REVEAL'
  | 'TWIST_CU_TO_PULLBACK'
  | 'DIALOGUE_2SHOT_TO_OTS'
  | 'SIDE_TRACK_WALK'
  | 'PENDULUM_PARALLAX_GLIDE'
  | 'PROP_MACRO_CU'
  | 'MACRO_TOPDOWN_DESK'
  | 'LOW_ANGLE_POWER'
  | 'INWORLD_XRAY_HOLD'
  | 'KARMIC_CALM_ENDING';

export interface RoomBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface CameraKeyframe {
  frame: number;
  pos: Vec3;
  lookAt: Vec3;
  fov: number;
  roll?: number;
  pace: CameraPace;
  cut?: boolean;
  intentId?: CameraIntentId;
}

export interface ActorNode {
  id: string;
  label: string;
  position: Vec3;
  rotationY: number;
  pose: string;
  emotion: string;
  palette: {
    skin: string;
    shirt: string;
    pants: string;
    shoes: string;
    hair?: string;
    tie?: string;
  };
  headGear?: string;
  glasses?: string;
  mustache?: boolean;
}

export interface ProceduralPropNode {
  id: string;
  kind: 'box' | 'cylinder' | 'stamp_badge' | 'legal_paper' | 'cash_stack' | 'custom_mesh';
  position: Vec3;
  rotation?: Vec3;
  scale?: number;
  color?: string;
  label?: string;
  params?: Record<string, string | number | boolean>;
}

export interface ShotNode {
  id: string;
  label: string;
  startFrame: number;
  endFrame: number;
  locationSetId: string;
  roomBounds: RoomBounds;
  cameraIntent?: CameraIntentId;
  cameraKeyframes: CameraKeyframe[];
  actors: ActorNode[];
  props: ProceduralPropNode[];
  mood: 'hook' | 'struggle' | 'climax';
}

export interface SfxCue {
  id: string;
  timeSec: number;
  sound: string;
  volume: number;
  reason: string;
}

export interface AssetRecord {
  id: string;
  category: '3d_model' | 'texture' | 'hdri' | 'icon_svg' | 'lottie' | 'sfx' | 'world_template';
  name: string;
  pathOrUrl: string;
  license: 'CC0' | 'MIT' | 'Apache-2.0' | 'Custom';
  tags: string[];
}

export interface StudioProject {
  projectId: string;
  title: string;
  fps: number;
  resolution: { width: number; height: number };
  aspect: '9:16' | '16:9';
  shots: ShotNode[];
  sfxCues: SfxCue[];
  assets: AssetRecord[];
  updatedAt: string;
}

export interface ValidationIssue {
  severity: 'error' | 'warn';
  code: string;
  shotId?: string;
  message: string;
}
