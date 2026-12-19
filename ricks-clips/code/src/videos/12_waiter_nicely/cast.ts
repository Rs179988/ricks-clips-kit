// Cast palettes for 12_waiter_nicely (Mr A Abbas v RSA Leisure Ltd, Dunblane, Scotland)
import type { DynamicPalette } from '../../engine/chars_dynamic';

export const PAL: Record<'abbas' | 'singh' | 'judge' | 'clerk' | 'cook1' | 'cook2', DynamicPalette> = {
  // Asif Abbas — dignified 54-year-old waiter: crisp white shirt, dark slate trousers, silver-grey hair
  abbas: { skin: '#c6906a', shirt: '#f1f5f9', pants: '#1e293b', shoes: '#18181b', hair: '#cbd5e1', tie: '#0f172a' },
  // Rajinder Singh — restaurant manager: dark charcoal waistcoat/suit, deep crimson tie, dark hair
  singh: { skin: '#c28a63', shirt: '#1f2937', pants: '#0f172a', shoes: '#0f172a', hair: '#18181b', tie: '#b91c1c' },
  // Judge Robert Phillips — UK Employment Tribunal judge: solemn black robe, silver hair
  judge: { skin: '#e8c4a6', shirt: '#111827', pants: '#090d16', shoes: '#090d16', hair: '#d1d5db', tie: '#94a3b8' },
  // Tribunal clerk — navy blazer
  clerk: { skin: '#dfbc9c', shirt: '#1e3a5f', pants: '#0f172a', shoes: '#18181b', hair: '#451a03' },
  // Line cooks — warm off-white chef jackets
  cook1: { skin: '#c8926c', shirt: '#e2e8f0', pants: '#334155', shoes: '#18181b', hair: '#1c1917' },
  cook2: { skin: '#be845d', shirt: '#e2e8f0', pants: '#334155', shoes: '#18181b', hair: '#27272a' },
};
