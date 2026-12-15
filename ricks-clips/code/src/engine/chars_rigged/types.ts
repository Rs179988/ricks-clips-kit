export type RigActionId =
  | 'idle_neutral'
  | 'idle_sad'
  | 'walk_normal'
  | 'walk_female'
  | 'run_panic'
  | 'walk_sneak'
  | 'talk_normal'
  | 'talk_arguing'
  | 'action_point'
  | 'react_shrug'
  | 'action_think'
  | 'react_laugh'
  | 'react_thankful'
  | 'sit_idle'
  | 'sit_talk'
  | 'sit_laugh'
  | 'sit_clap'
  | 'prop_phone'
  | 'prop_typing'
  | 'prop_pickup_stand'
  | 'prop_pickup_bend'
  | 'prop_throw'
  | 'action_wave'
  | 'action_wave_two_hands'
  | 'action_look_around'
  | 'crouch_look_around'
  | 'crouch_peek_corner'
  | 'react_shock'
  | 'react_panic'
  | 'react_defeated'
  | 'react_angry'
  | 'react_clap'
  | 'react_dance_silly'
  | 'react_dance_twerk';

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
  /** Start frame (local to the actor or scene) */
  startFrame: number;
  action: RigActionId;
  emotion?: string;
  /** Playback speed multiplier (default 1.0) */
  speed?: number;
  /** Whether to loop this clip (default true for idle/walk/talk, false for one-shots) */
  loop?: boolean;
}
