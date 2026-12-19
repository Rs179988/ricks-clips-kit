// v5.0 Cast sheet for 12_waiter_nicely_v5: distinct bodyBuild + headScale + height + palette per character.
import type { BodyBuild, DynamicPalette } from '../../engine/chars_dynamic';

export type CastSpec = {
  palette: DynamicPalette;
  bodyBuild: BodyBuild;
  headScale: number;
  scale: number;
  headGear: 'none' | 'spiky_hair' | 'parted_hair' | 'grey_curly' | 'judge_wig' | 'police_cap' | 'mover_cap';
  glasses?: 'none' | 'black_frames' | 'sunglasses';
  mustache?: boolean;
};

export const CAST: Record<'abbas' | 'singh' | 'judge' | 'clerk' | 'cook1' | 'cook2', CastSpec> = {
  // Asif Abbas — dignified 54-year-old veteran waiter: slim upright silhouette, silver hair
  abbas: {
    palette: { skin: '#c6906a', shirt: '#f1f5f9', pants: '#1e293b', shoes: '#18181b', hair: '#cbd5e1', tie: '#0f172a' },
    bodyBuild: 'slim',
    headScale: 0.96,
    scale: 1.0,
    headGear: 'parted_hair',
    mustache: true,
  },
  // Rajinder Singh — imposing manager/owner: stout broad presence, charcoal suit + crimson tie
  singh: {
    palette: { skin: '#c28a63', shirt: '#1f2937', pants: '#0f172a', shoes: '#0f172a', hair: '#18181b', tie: '#b91c1c' },
    bodyBuild: 'stout',
    headScale: 1.04,
    scale: 1.04,
    headGear: 'spiky_hair',
    mustache: true,
  },
  // Judge Robert Phillips — solemn UK Employment Tribunal judge: broad robe, wig, black frames
  judge: {
    palette: { skin: '#e8c4a6', shirt: '#111827', pants: '#090d16', shoes: '#090d16', hair: '#d1d5db', tie: '#94a3b8' },
    bodyBuild: 'broad',
    headScale: 0.95,
    scale: 1.06,
    headGear: 'judge_wig',
    glasses: 'black_frames',
  },
  // Tribunal clerk — slim navy blazer assistant
  clerk: {
    palette: { skin: '#dfbc9c', shirt: '#1e3a5f', pants: '#0f172a', shoes: '#18181b', hair: '#451a03' },
    bodyBuild: 'slim',
    headScale: 1.0,
    scale: 0.96,
    headGear: 'parted_hair',
  },
  // Kitchen line cooks — distinct builds & heights for non-cloned background life
  cook1: {
    palette: { skin: '#c8926c', shirt: '#e2e8f0', pants: '#334155', shoes: '#18181b', hair: '#1c1917' },
    bodyBuild: 'broad',
    headScale: 1.02,
    scale: 0.98,
    headGear: 'spiky_hair',
  },
  cook2: {
    palette: { skin: '#be845d', shirt: '#e2e8f0', pants: '#334155', shoes: '#18181b', hair: '#27272a' },
    bodyBuild: 'average',
    headScale: 0.98,
    scale: 1.03,
    headGear: 'parted_hair',
  },
};
