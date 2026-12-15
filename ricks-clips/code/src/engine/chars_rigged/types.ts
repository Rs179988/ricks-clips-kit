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
  emotion?: RigEmotionId;
  /** Playback speed multiplier (default 1.0) */
  speed?: number;
  /** Whether to loop this clip (default true for idle/walk/talk, false for one-shots) */
  loop?: boolean;
}

export type RigEmotionId =
  | 'happy_open'
  | 'laugh_squint'
  | 'cute_smile'
  | 'wink_smile'
  | 'heart_eyes'
  | 'peaceful_closed'
  | 'puppy_sad'
  | 'joy_blush'
  | 'giggle_squint'
  | 'cool_shades'
  | 'tear_sad'
  | 'shock_o'
  | 'cry_waterfall'
  | 'angry_vein'
  | 'huff_annoyed'
  | 'love_bliss'
  | 'kiss_wink'
  | 'derp_tongue'
  | 'star_eyes'
  | 'dizzy_spiral'
  | 'playful_tongue'
  | 'nervous_grit'
  | 'worried_sweat'
  | 'cat_smug'
  | 'neutral_blush'
  | 'soft_cat_smile'
  | 'eureka_excited'
  | 'deadpan_flat'
  | 'confused_question'
  | 'surprised_bang'
  | 'in_love_hearts'
  | 'sleepy_zzz'
  | 'content_smile'
  | 'wink_tongue'
  | 'happy_cat_squint'
  | 'begging_plead'
  | 'crying_laugh'
  | 'shy_nervous'
  | 'big_grin'
  | 'wide_stare_shock'
  | 'sad_closed'
  | 'sweet_heart'
  | 'panic_sweat'
  | 'furious_steam'
  | 'star_grin'
  | 'suspicious_flat'
  | 'silly_happy_tongue'
  | 'cute_bow_wink'
  | 'sparkle_happy'
  | 'teary_pout'
  | 'cheeky_grin'
  | 'bawling_cry'
  | 'gentle_blush_smile'
  | 'smug_side_smirk'
  | 'panic_sweat_heavy'
  | 'sparkle_plead'
  | 'lonely_tear'
  | 'beaming_happy';
