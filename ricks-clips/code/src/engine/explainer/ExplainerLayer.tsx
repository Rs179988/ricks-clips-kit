import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import type {
  ExplainerBeat,
  ExplainerTheme,
  RatioCompareSpec,
  SplitContrastSpec,
  StatCounterSpec,
  StepFlowSpec,
  TimelineSpanSpec,
} from './types';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutQuint = (x: number) => 1 - Math.pow(1 - clamp01(x), 5);

interface Palette {
  bg: string;
  grid: string;
  cardBg: string;
  cardBorder: string;
  ink: string;
  muted: string;
  primary: string;
  secondary: string;
  danger: string;
}

const PALETTES: Record<ExplainerTheme, Palette> = {
  editorial_dark: {
    bg: 'radial-gradient(circle at 50% 24%, #1f2836 0%, #10141c 62%, #090c12 100%)',
    grid: 'rgba(255, 255, 255, 0.045)',
    cardBg: 'rgba(22, 28, 39, 0.94)',
    cardBorder: 'rgba(255, 255, 255, 0.14)',
    ink: '#f6f7f9',
    muted: '#9ba7b8',
    primary: '#f5b942',
    secondary: '#52d1dc',
    danger: '#f05f5c',
  },
  paper_cream: {
    bg: 'radial-gradient(circle at 50% 20%, #f8f3e8 0%, #efe6d5 65%, #e2d5be 100%)',
    grid: 'rgba(25, 22, 18, 0.06)',
    cardBg: 'rgba(255, 251, 244, 0.95)',
    cardBorder: 'rgba(28, 25, 20, 0.18)',
    ink: '#1a1713',
    muted: '#5e5548',
    primary: '#c95c21',
    secondary: '#1d6b73',
    danger: '#b83232',
  },
  blueprint_cyan: {
    bg: 'radial-gradient(circle at 50% 28%, #102a40 0%, #091a2a 66%, #050f19 100%)',
    grid: 'rgba(82, 209, 220, 0.09)',
    cardBg: 'rgba(10, 31, 49, 0.92)',
    cardBorder: 'rgba(82, 209, 220, 0.30)',
    ink: '#eff9fb',
    muted: '#86b5c4',
    primary: '#52d1dc',
    secondary: '#ffd454',
    danger: '#ff6d6d',
  },
  noir_amber: {
    bg: 'radial-gradient(circle at 50% 26%, #241f18 0%, #12100d 62%, #0a0907 100%)',
    grid: 'rgba(245, 185, 66, 0.06)',
    cardBg: 'rgba(26, 22, 17, 0.95)',
    cardBorder: 'rgba(245, 185, 66, 0.28)',
    ink: '#faf6ef',
    muted: '#b4a58d',
    primary: '#f5b942',
    secondary: '#d8c5a0',
    danger: '#e85b4d',
  },
};

const accentColor = (p: Palette, key?: 'primary' | 'secondary' | 'danger' | 'muted') => {
  if (key === 'secondary') return p.secondary;
  if (key === 'danger') return p.danger;
  if (key === 'muted') return p.muted;
  return p.primary;
};

const formatNum = (val: number, decimals = 0) =>
  val.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});

const StatCounterView: React.FC<{spec: StatCounterSpec; t: number; p: Palette; k: number}> = ({spec, t, p, k}) => {
  const finishAt = spec.finishAt ?? 0.62;
  const countP = easeOutQuint(t / Math.max(0.15, finishAt));
  const current = spec.from + (spec.to - spec.from) * countP;
  const reveal = easeOutCubic(t / 0.22);
  const deltaIn = easeOutCubic((t - finishAt * 0.85) / 0.20);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%'}}>
      <div style={{
        fontFamily: '"Archivo Black", Impact, sans-serif',
        fontSize: 126 * k,
        lineHeight: 0.98,
        letterSpacing: -2 * k,
        color: p.primary,
        transform: `scale(${0.92 + 0.08 * reveal}) translateY(${(1 - reveal) * 28 * k}px)`,
        opacity: reveal,
        fontVariantNumeric: 'tabular-nums',
      }}>
        {spec.prefix ?? ''}{formatNum(current, spec.decimals ?? 0)}{spec.suffix ?? ''}
      </div>
      <div style={{
        marginTop: 20 * k,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontWeight: 800,
        fontSize: 38 * k,
        lineHeight: 1.15,
        color: p.ink,
        opacity: easeOutCubic((t - 0.12) / 0.22),
      }}>
        {spec.label}
      </div>
      {spec.sublabel && (
        <div style={{
          marginTop: 10 * k,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontWeight: 500,
          fontSize: 27 * k,
          color: p.muted,
          opacity: easeOutCubic((t - 0.22) / 0.25),
        }}>
          {spec.sublabel}
        </div>
      )}
      {spec.delta && (
        <div style={{
          marginTop: 26 * k,
          padding: `${10 * k}px ${22 * k}px`,
          borderRadius: 999,
          backgroundColor: `${p.secondary}22`,
          border: `${2 * k}px solid ${p.secondary}`,
          color: p.secondary,
          fontFamily: '"Archivo Black", Impact, sans-serif',
          fontSize: 26 * k,
          letterSpacing: 1 * k,
          transform: `translateY(${(1 - deltaIn) * 16 * k}px)`,
          opacity: deltaIn,
        }}>
          {spec.delta}
        </div>
      )}
    </div>
  );
};

const RatioCompareView: React.FC<{spec: RatioCompareSpec; t: number; p: Palette; k: number}> = ({spec, t, p, k}) => {
  const maxVal = Math.max(1e-6, ...spec.items.map((it) => it.value));
  const stepSpan = 0.55 / Math.max(1, spec.items.length);
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 28 * k, width: '100%'}}>
      {spec.items.map((item, idx) => {
        const localP = easeOutCubic((t - idx * stepSpan * 0.65) / 0.34);
        const pct = Math.max(4, (item.value / maxVal) * 100) * localP;
        const c = accentColor(p, item.accent ?? (idx === 0 ? 'primary' : 'secondary'));
        return (
          <div key={idx} style={{opacity: Math.min(1, localP * 1.4), transform: `translateX(${(1 - localP) * -22 * k}px)`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 * k}}>
              <span style={{fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 30 * k, color: p.ink}}>{item.label}</span>
              <span style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 34 * k, color: c, fontVariantNumeric: 'tabular-nums'}}>
                {item.display ?? formatNum(item.value)}
              </span>
            </div>
            <div style={{width: '100%', height: 34 * k, borderRadius: 10 * k, backgroundColor: `${p.ink}14`, overflow: 'hidden'}}>
              <div style={{width: `${pct}%`, height: '100%', borderRadius: 10 * k, backgroundColor: c}} />
            </div>
          </div>
        );
      })}
      {spec.footnote && (
        <div style={{marginTop: 8 * k, fontFamily: 'system-ui, sans-serif', fontWeight: 600, fontSize: 25 * k, color: p.ink, opacity: 0.88 * easeOutCubic((t - 0.55) / 0.25)}}>
          {spec.footnote}
        </div>
      )}
    </div>
  );
};

const StepFlowView: React.FC<{spec: StepFlowSpec; t: number; p: Palette; k: number}> = ({spec, t, p, k}) => {
  const n = Math.max(1, spec.nodes.length);
  const perNode = 0.72 / n;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: 8 * k}}>
      {spec.nodes.map((node, idx) => {
        const localP = easeOutCubic((t - idx * perNode) / 0.26);
        const isLast = idx === n - 1;
        const c = accentColor(p, node.accent ?? (isLast ? 'danger' : idx === 0 ? 'primary' : 'secondary'));
        const arrowP = easeOutCubic((t - (idx * perNode + 0.14)) / 0.20);
        return (
          <React.Fragment key={idx}>
            <div style={{
              width: '100%',
              padding: `${20 * k}px ${26 * k}px`,
              borderRadius: 18 * k,
              backgroundColor: p.cardBg,
              border: `${2.5 * k}px solid ${c}`,
              transform: `translateY(${(1 - localP) * 20 * k}px) scale(${0.96 + 0.04 * localP})`,
              opacity: localP,
              display: 'flex',
              alignItems: 'center',
              gap: 18 * k,
            }}>
              <div style={{
                width: 44 * k,
                height: 44 * k,
                borderRadius: 999,
                backgroundColor: c,
                color: '#0e1116',
                fontFamily: '"Archivo Black", Impact, sans-serif',
                fontSize: 24 * k,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>{idx + 1}</div>
              <div>
                <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 30 * k, color: p.ink, lineHeight: 1.15}}>{node.title}</div>
                {node.detail && <div style={{marginTop: 4 * k, fontFamily: 'system-ui, sans-serif', fontSize: 23 * k, color: p.muted}}>{node.detail}</div>}
              </div>
            </div>
            {!isLast && (
              <div style={{display: 'flex', alignItems: 'center', gap: 10 * k, opacity: arrowP, height: 34 * k}}>
                <svg width={32 * k} height={32 * k} viewBox="0 0 32 32">
                  <path d="M16 2 V26 M8 19 L16 27 L24 19" stroke={c} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {spec.connectors?.[idx] && (
                  <span style={{fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 22 * k, color: p.muted}}>{spec.connectors[idx]}</span>
                )}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const TimelineSpanView: React.FC<{spec: TimelineSpanSpec; t: number; p: Palette; k: number}> = ({spec, t, p, k}) => {
  const trackP = easeOutCubic(t / 0.72);
  return (
    <div style={{width: '100%', padding: `${28 * k}px 0`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 18 * k, fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 26 * k, color: p.muted}}>
        <span>{spec.startLabel}</span>
        <span>{spec.endLabel}</span>
      </div>
      <div style={{position: 'relative', height: 14 * k, borderRadius: 999, backgroundColor: `${p.ink}1a`}}>
        <div style={{width: `${trackP * 100}%`, height: '100%', borderRadius: 999, backgroundColor: p.primary}} />
        {spec.markers.map((m, idx) => {
          const hit = easeOutCubic((trackP - m.position + 0.08) / 0.14);
          const c = accentColor(p, m.accent ?? 'secondary');
          return (
            <div key={idx} style={{position: 'absolute', left: `${m.position * 100}%`, top: '50%', transform: 'translate(-50%, -50%)', opacity: hit}}>
              <div style={{width: 28 * k, height: 28 * k, borderRadius: 999, backgroundColor: c, border: `${4 * k}px solid ${p.cardBg}`}} />
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16 * k, marginTop: 38 * k}}>
        {spec.markers.map((m, idx) => {
          const hit = easeOutCubic((trackP - m.position + 0.06) / 0.16);
          const c = accentColor(p, m.accent ?? 'secondary');
          return (
            <div key={idx} style={{display: 'flex', alignItems: 'center', gap: 14 * k, opacity: hit, transform: `translateY(${(1 - hit) * 14 * k}px)`}}>
              <span style={{width: 14 * k, height: 14 * k, borderRadius: 999, backgroundColor: c, flexShrink: 0}} />
              <span style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 28 * k, color: p.ink}}>{m.tag}</span>
              {m.detail && <span style={{fontFamily: 'system-ui, sans-serif', fontSize: 24 * k, color: p.muted}}>— {m.detail}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SplitContrastView: React.FC<{spec: SplitContrastSpec; t: number; p: Palette; k: number}> = ({spec, t, p, k}) => {
  const leftP = easeOutCubic(t / 0.25);
  const rightP = easeOutCubic((t - 0.22) / 0.28);
  const verdictP = easeOutCubic((t - 0.56) / 0.22);
  const lColor = accentColor(p, spec.left.accent ?? 'muted');
  const rColor = accentColor(p, spec.right.accent ?? 'primary');
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 22 * k, width: '100%'}}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 * k}}>
        <div style={{padding: `${24 * k}px ${18 * k}px`, borderRadius: 18 * k, backgroundColor: p.cardBg, border: `${2.5 * k}px solid ${lColor}`, opacity: leftP, transform: `translateX(${(1 - leftP) * -22 * k}px)`, textAlign: 'center'}}>
          <div style={{fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 22 * k, color: p.muted, textTransform: 'uppercase', letterSpacing: 1 * k}}>{spec.left.heading}</div>
          <div style={{marginTop: 12 * k, fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 44 * k, color: lColor, lineHeight: 1.05}}>{spec.left.value}</div>
          {spec.left.detail && <div style={{marginTop: 10 * k, fontFamily: 'system-ui, sans-serif', fontSize: 22 * k, color: p.ink}}>{spec.left.detail}</div>}
        </div>
        <div style={{padding: `${24 * k}px ${18 * k}px`, borderRadius: 18 * k, backgroundColor: p.cardBg, border: `${2.5 * k}px solid ${rColor}`, opacity: rightP, transform: `translateX(${(1 - rightP) * 22 * k}px)`, textAlign: 'center'}}>
          <div style={{fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 22 * k, color: p.muted, textTransform: 'uppercase', letterSpacing: 1 * k}}>{spec.right.heading}</div>
          <div style={{marginTop: 12 * k, fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 44 * k, color: rColor, lineHeight: 1.05}}>{spec.right.value}</div>
          {spec.right.detail && <div style={{marginTop: 10 * k, fontFamily: 'system-ui, sans-serif', fontSize: 22 * k, color: p.ink}}>{spec.right.detail}</div>}
        </div>
      </div>
      {spec.verdict && (
        <div style={{textAlign: 'center', fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 30 * k, color: p.secondary, opacity: verdictP, transform: `translateY(${(1 - verdictP) * 14 * k}px)`}}>
          {spec.verdict}
        </div>
      )}
    </div>
  );
};

export interface ExplainerLayerProps {
  beats?: readonly ExplainerBeat[];
  f: number;
  width: number;
  height: number;
  /** When true (--layer explainer_only), renders on isolated dark backdrop even for overlays */
  isolated?: boolean;
}

/**
 * Deterministic documentary Motion-Graphics & Explainer Cutaway layer.
 * Keeps abstract math, rules, systems, and timelines cleanly separated from the 3D acting world.
 */
export const ExplainerLayer: React.FC<ExplainerLayerProps> = ({beats, f, width, height, isolated}) => {
  if (!beats || beats.length === 0) {
    return isolated ? (
      <AbsoluteFill style={{backgroundColor: '#0b0d12', alignItems: 'center', justifyContent: 'center', color: '#8a94a6', fontFamily: 'system-ui, sans-serif', fontSize: 36 * (width / 1080)}}>
        No EXPLAINER_BEATS exported for this episode
      </AbsoluteFill>
    ) : null;
  }

  const active = beats.find((b) => f >= b.startF && f < b.endF);
  if (!active) {
    return isolated ? <AbsoluteFill style={{backgroundColor: '#0b0d12'}} /> : null;
  }

  const k = width / 1080;
  const dur = Math.max(1, active.endF - active.startF);
  const t = clamp01((f - active.startF) / dur);
  const enter = easeOutCubic(Math.min(1, (f - active.startF) / 4));
  const exit = easeOutCubic(Math.min(1, (active.endF - f) / 4));
  const opacity = Math.min(enter, exit);

  const theme = active.theme ?? 'editorial_dark';
  const p = PALETTES[theme];
  const isCutaway = (active.mode ?? 'cutaway') === 'cutaway';

  return (
    <AbsoluteFill
      style={{
        background: isCutaway ? p.bg : isolated ? '#0b0d12' : 'transparent',
        opacity,
        pointerEvents: 'none',
      }}
    >
      {isCutaway && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${p.grid} 1px, transparent 1px), linear-gradient(90deg, ${p.grid} 1px, transparent 1px)`,
            backgroundSize: `${56 * k}px ${56 * k}px`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: (isCutaway ? 72 : 56) * k,
          right: (isCutaway ? 118 : 112) * k, // clears Shorts/Reels right-side action buttons
          top: isCutaway ? height * 0.14 : height * 0.055, // overlay hugs top sky/wall so humans below stay fully visible!
          bottom: isCutaway ? height * 0.34 : undefined,
          transform: isCutaway ? undefined : 'scale(0.84)',
          transformOrigin: isCutaway ? undefined : 'top center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: isCutaway ? 'center' : 'flex-start',
          padding: isCutaway ? 0 : `${20 * k}px ${26 * k}px`,
          borderRadius: isCutaway ? 0 : 22 * k,
          backgroundColor: isCutaway ? 'transparent' : p.cardBg,
          border: isCutaway ? 'none' : `${2.5 * k}px solid ${p.cardBorder}`,
          boxShadow: isCutaway ? undefined : `0 ${14 * k}px ${36 * k}px rgba(0,0,0,0.45)`,
        }}
      >
        {(active.kicker || active.title) && (
          <div style={{marginBottom: (isCutaway ? 30 : 16) * k, opacity: easeOutCubic(t / 0.18)}}>
            {(active.kicker || active.icon) && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: (isCutaway ? 10 : 8) * k,
                padding: `${(isCutaway ? 6 : 4) * k}px ${(isCutaway ? 16 : 12) * k}px`,
                borderRadius: 999,
                backgroundColor: `${p.primary}20`,
                border: `${2 * k}px solid ${p.primary}`,
                color: p.primary,
                fontFamily: '"Archivo Black", Impact, sans-serif',
                fontSize: (isCutaway ? 22 : 18) * k,
                letterSpacing: 2 * k,
                textTransform: 'uppercase',
              }}>
                {active.icon && (
                  <span style={{
                    display: 'inline-block',
                    width: (isCutaway ? 24 : 20) * k,
                    height: (isCutaway ? 24 : 20) * k,
                    backgroundColor: p.primary,
                    WebkitMaskImage: `url("${staticFile(active.icon)}")`,
                    maskImage: `url("${staticFile(active.icon)}")`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                    flexShrink: 0,
                  }} />
                )}
                {active.kicker}
              </div>
            )}
            {active.title && (
              <div style={{
                marginTop: (isCutaway ? 14 : 8) * k,
                fontFamily: '"Archivo Black", Impact, sans-serif',
                fontSize: (isCutaway ? 52 : 38) * k,
                lineHeight: 1.08,
                color: p.ink,
              }}>
                {active.title}
              </div>
            )}
          </div>
        )}

        {active.kind === 'stat_counter' && <StatCounterView spec={active} t={t} p={p} k={k} />}
        {active.kind === 'ratio_compare' && <RatioCompareView spec={active} t={t} p={p} k={k} />}
        {active.kind === 'step_flow' && <StepFlowView spec={active} t={t} p={p} k={k} />}
        {active.kind === 'timeline_span' && <TimelineSpanView spec={active} t={t} p={p} k={k} />}
        {active.kind === 'split_contrast' && <SplitContrastView spec={active} t={t} p={p} k={k} />}
      </div>
    </AbsoluteFill>
  );
};
