// Strongly typed animation, v3.0 16-emotion catalog & v3.2 procedural dynamic arm/prop poses for hero_rigged.glb
export type RigActionId =
  | 'idle_neutral'
  | 'idle_sad'
  | 'idle_angry'
  | 'idle_confident'
  | 'walk_normal'
  | 'walk_sad'
  | 'run_panic'
  | 'talk_normal'
  | 'talk_argue'
  | 'talk_yell'
  | 'talk_whisper'
  | 'sit_idle'
  | 'sit_talk'
  | 'sit_clap'
  | 'sit_disbelief'
  | 'sit_laugh'
  | 'react_shock'
  | 'react_shrug'
  | 'react_laugh'
  | 'react_clap'
  | 'react_defeated'
  | 'react_head_shake'
  | 'react_nod'
  | 'react_terrified'
  | 'react_dance_silly'
  | 'prop_phone'
  | 'prop_typing'
  | 'prop_texting'
  | 'prop_carry_box'
  | 'action_wave'
  | 'action_point'
  | 'action_think'
  | 'action_bow'
  | 'action_salute';

/** v3.2 Procedural Upper-Body & Arm Acting Overrides (applied on top of Mixamo skeleton for dynamic storytelling) */
export type ArmPoseId =
  | 'none'
  | 'carry_overhead'
  | 'carry_front'
  | 'slam_counter'
  | 'write_cheque'
  | 'hand_over'
  | 'point_forward'
  | 'hands_up_panic'
  | 'hold_gavel';

/** Clean v3.0 16-expression storytelling pack (public/emotions/<id>.png) */
export type RigEmotionId =
  | 'neutral'
  | 'happy'
  | 'smug'
  | 'laughing'
  | 'talking'
  | 'thinking'
  | 'confused'
  | 'suspicious'
  | 'worried'
  | 'scared'
  | 'shocked'
  | 'deadpan'
  | 'angry'
  | 'yelling'
  | 'sad'
  | 'exhausted';

/** Legacy v2.1 emotion aliases accepted for backward compatibility with older episodes */
export type AnyRigEmotionId = RigEmotionId | (string & {});

export type FabricPreset = 'cotton' | 'knit' | 'wool' | 'denim' | 'leather';

export interface RiggedPalette {
  skin: string;
  shirt: string;
  pants: string;
  shoes: string;
  shirtFabric?: FabricPreset;
  pantsFabric?: FabricPreset;
}

export interface RiggedBeat {
  startFrame: number;
  action: RigActionId;
  /** Optional v3.2 procedural upper-body/arm pose layered dynamically over the clip */
  armPose?: ArmPoseId;
  emotion?: AnyRigEmotionId;
  speed?: number;
  loop?: boolean;
  /** Optional world position [x, y, z] at start of this beat (y = 0 keeps feet grounded) */
  pos?: [number, number, number];
  /** Optional destination [x, y, z] interpolated smoothly across this beat (prevents treadmill walk) */
  toPos?: [number, number, number];
  /** Optional explicit facing yaw in radians (overrides autoFaceMove when provided) */
  facingY?: number;
  /** When true (default) and pos -> toPos moves > 0.05m, automatically orient facingY along movement */
  autoFaceMove?: boolean;
}
