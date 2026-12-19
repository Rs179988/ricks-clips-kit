export type ExplainerTheme =
  | 'editorial_dark'
  | 'paper_cream'
  | 'blueprint_cyan'
  | 'noir_amber';

export type ExplainerMode = 'cutaway' | 'overlay';

export interface ExplainerBase {
  id: string;
  /** Inclusive start frame at 30fps */
  startF: number;
  /** Exclusive end frame at 30fps */
  endF: number;
  /** Visual plane mode: 'cutaway' opens a dedicated documentary canvas; 'overlay' floats over the 3D world */
  mode?: ExplainerMode;
  theme?: ExplainerTheme;
  /** Short kicker tag (1-3 words max, e.g., 'THE MATH', 'LOOPHOLE') */
  kicker?: string;
  /** Optional public SVG icon path fetched via asset_hub.mjs (e.g., 'assets/icons/gavel.svg') */
  icon?: string;
  /** Crisp headline (<= 6 words recommended for 1.5s glance readability) */
  title?: string;
}

export interface StatCounterSpec extends ExplainerBase {
  kind: 'stat_counter';
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel?: string;
  delta?: string;
  /** Normalized progress point [0.2..0.9] where the count finishes */
  finishAt?: number;
}

export interface RatioItem {
  label: string;
  value: number;
  display?: string;
  accent?: 'primary' | 'secondary' | 'danger' | 'muted';
}

export interface RatioCompareSpec extends ExplainerBase {
  kind: 'ratio_compare';
  items: readonly RatioItem[];
  footnote?: string;
}

export interface FlowNode {
  title: string;
  detail?: string;
  accent?: 'primary' | 'secondary' | 'danger' | 'muted';
}

export interface StepFlowSpec extends ExplainerBase {
  kind: 'step_flow';
  nodes: readonly FlowNode[];
  /** Optional arrow labels between consecutive nodes */
  connectors?: readonly string[];
}

export interface TimelineMarker {
  position: number; // 0..1
  tag: string;
  detail?: string;
  accent?: 'primary' | 'secondary' | 'danger' | 'muted';
}

export interface TimelineSpanSpec extends ExplainerBase {
  kind: 'timeline_span';
  startLabel: string;
  endLabel: string;
  markers: readonly TimelineMarker[];
}

export interface SplitSide {
  heading: string;
  value: string;
  detail?: string;
  accent?: 'primary' | 'secondary' | 'danger' | 'muted';
}

export interface SplitContrastSpec extends ExplainerBase {
  kind: 'split_contrast';
  left: SplitSide;
  right: SplitSide;
  verdict?: string;
}

export type ExplainerBeat =
  | StatCounterSpec
  | RatioCompareSpec
  | StepFlowSpec
  | TimelineSpanSpec
  | SplitContrastSpec;
