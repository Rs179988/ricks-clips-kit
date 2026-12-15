// STAGE — 07_vip_lounge (Xi'an Airport VIP Lounge Hack, 2013-2014).
// Custom story cast, SPEAKER_SPANS-driven lip-sync (isSpeaking), dynamic 3D diorama & mid-video CutawayStage.
import "./cast";
import {TOTAL, shotAt, T, SPEAKER_SPANS, isSpeaking, type V3} from "../../engine/core/clock";
import {autoGaze, pathAt, type Key} from "../../engine/core/staging";
import {PersonP, seq} from "../../engine/chars/rig";
import type {CarP, MeterP, Things} from "../../engine/kits/downtown/street";
import type {CartP} from "../../engine/kits/grocery/store";
import type {LoungeFx} from "./loungeSet";
import {BUFFET_POS, KIOSK_POS} from "./loungeData";
import {SHOT_START} from "./timeline";

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  isCutaway: boolean;
  fx: LoungeFx;
};

const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
type Act = Parameters<typeof seq>[1];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const sc = s.name;
  const P: PersonP[] = [];

  const mgrTalk = isSpeaking(SPEAKER_SPANS, "manager", f);
  const zhangTalk = isSpeaking(SPEAKER_SPANS, "zhang", f);

  const fx: LoungeFx = {
    boardMode: "normal",
    loopCount: 1,
    kioskMode: "checkin",
    cutawayStage: 0,
  };

  const ZH = (p: V3, list: Act, o: Partial<PersonP> = {}) =>
    P.push({who: "zhang", p, ...seq(f, list), ...o});

  const MG = (p: V3, list: Act, o: Partial<PersonP> = {}) =>
    P.push({who: "manager", p, ...seq(f, list), ...o});

  switch (sc) {
    case "hook": {
      fx.boardMode = "normal";
      fx.kioskMode = "checkin";
      const zP: V3 = [-0.55, 0, 0.72];
      ZH(
        zP,
        [
          [0, "present", "grin"],
          [w("hook", "bina") - 2, "think", "smirk"],
          [w("hook", "poore") - 2, "proud", "smug"],
        ],
        {gaze: "cam"},
      );
      fx.heldTicket = [zP[0] + 0.38, 1.06 + 0.04 * Math.sin(f * 0.14), zP[2] + 0.18];
      fx.activeSlam = {
        id: "hook_slam",
        kicker: "XI'AN VIP LOUNGE",
        text: "1 TICKET · 1 YEAR",
        sub: "300+ FREE 5-STAR MEALS",
        atFrame: w("hook", "poore"),
        tone: "gold",
        pos: [0.58, 1.56, 0.15],
        scale: 0.78,
      };
      break;
    }

    case "setup": {
      fx.boardMode = "normal";
      fx.kioskMode = "checkin";
      const zKeys: Key[] = [
        [SHOT_START.setup, -0.35, 1.45],
        [w("setup", "Zhang"), 0.05, 0.85],
        [w("setup", "refundable"), 0.45, 0.35],
        [SHOT_START.lounge, 0.45, 0.35],
      ];
      const [zx, zz] = pathAt(zKeys, f);
      const zWalk = f < w("setup", "refundable");
      ZH(
        [zx, 0, zz],
        [
          [SHOT_START.setup, "walk", "happy"],
          [w("setup", "refundable"), "present", "grin"],
        ],
        {gaze: zWalk ? undefined : [1.45, 1.25, -0.15]},
      );
      MG(
        [1.45, 0, -0.05],
        [
          [SHOT_START.setup, "wave", "happy"],
          [w("setup", "refundable"), "present", "grin"],
        ],
        {gaze: [zx, 1.2, zz]},
      );
      if (f >= w("setup", "refundable") - 2) {
        fx.heldTicket = [zx + 0.38, 1.05 + 0.04 * Math.sin(f * 0.14), zz + 0.05];
      }
      break;
    }

    case "lounge": {
      fx.boardMode = "normal";
      fx.kioskMode = "checkin";
      const zKeys: Key[] = [
        [SHOT_START.lounge, -0.75, -0.20],
        [w("lounge", "drinks"), -0.75, -0.20],
        [w("lounge", "sofa,"), -0.65, 0.78],
        [SHOT_START.trick, -0.65, 0.78],
      ];
      const [zx, zz] = pathAt(zKeys, f);
      const zWalk = f >= w("lounge", "drinks") && f < w("lounge", "sofa,");
      ZH(
        [zx, 0, zz],
        [
          [SHOT_START.lounge, "present", "happy"],
          [w("lounge", "garam"), "cheer", "grin"],
          [w("lounge", "drinks"), "walk", "happy"],
          [w("lounge", "sofa,"), "proud", "smug"],
        ],
        {gaze: zWalk ? undefined : f < w("lounge", "drinks") ? [BUFFET_POS[0], 1.05, BUFFET_POS[2]] : "cam"},
      );
      fx.heldTicket = [zx + 0.36, 1.04 + 0.03 * Math.sin(f * 0.15), zz + 0.12];
      break;
    }

    case "trick": {
      fx.boardMode = f >= w("trick", "shift") ? "rebooked" : "normal";
      fx.kioskMode = f >= w("trick", "shift") ? "shifted" : "checkin";
      const zKeys: Key[] = [
        [SHOT_START.trick, -0.82, -0.10],
        [w("trick", "boarding"), -0.75, -0.05],
        [w("trick", "counter"), 0.55, 0.15],
        [SHOT_START.quote1, 0.55, 0.15],
      ];
      const [zx, zz] = pathAt(zKeys, f);
      const zWalk = f >= w("trick", "boarding") && f < w("trick", "counter");
      ZH(
        [zx, 0, zz],
        [
          [SHOT_START.trick, "cheer", "happy"],
          [w("trick", "boarding"), "walk", "smirk"],
          [w("trick", "counter"), "present", "smug"],
        ],
        {gaze: zWalk ? undefined : f < w("trick", "boarding") ? [BUFFET_POS[0], 1.0, BUFFET_POS[2]] : [1.45, 1.2, -0.05]},
      );
      MG(
        [1.45, 0, -0.05],
        [
          [SHOT_START.trick, "idle", "happy"],
          [w("trick", "counter"), "wave", "grin"],
        ],
        {gaze: [zx, 1.2, zz]},
      );
      fx.heldTicket = [zx + 0.35, 1.04, zz + 0.08];
      break;
    }

    case "quote1": {
      fx.boardMode = "rebooked";
      fx.kioskMode = "shifted";
      MG(
        [1.15, 0, 0.35],
        [
          [SHOT_START.quote1, "present", "happy"],
          [w("quote1", "Sir,"), "wave", "grin"],
        ],
        {talk: mgrTalk, gaze: "cam"},
      );
      break;
    }

    case "cutaway_loophole": {
      fx.boardMode = "loop300";
      fx.cutawayStage =
        f < w("cutaway_loophole", "roz")
          ? 0
          : f < w("cutaway_loophole", "phir")
          ? 1
          : f < w("cutaway_loophole", "na")
          ? 2
          : 3;
      // Characters exit cleanly during dark-radial CutawayStage diagram beat
      break;
    }

    case "loop300": {
      fx.boardMode = "loop300";
      fx.kioskMode = "shifted";
      const tProg = Math.min(1, Math.max(0, (f - SHOT_START.loop300) / Math.max(1, w("loop300", "300") - SHOT_START.loop300)));
      fx.loopCount = Math.max(7, Math.round(7 + 293 * tProg));
      const zP: V3 = [-0.62, 0, 0.65];
      ZH(
        zP,
        [
          [SHOT_START.loop300, "present", "grin"],
          [w("loop300", "300") - 2, "proud", "smug"],
        ],
        {gaze: "cam"},
      );
      fx.heldTicket = [zP[0] + 0.36, 1.06 + 0.04 * Math.sin(f * 0.16), zP[2] + 0.16];
      fx.activeSlam = {
        id: "loop300_slam",
        kicker: "365 DAYS · ZERO FLIGHTS",
        text: "REBOOKED x 300",
        sub: "SAME FIRST-CLASS TICKET",
        atFrame: w("loop300", "300"),
        tone: "crimson",
        pos: [0.58, 1.54, 0.18],
        scale: 0.80,
      };
      break;
    }

    case "caught": {
      fx.boardMode = "alert";
      fx.kioskMode = "alert";
      MG(
        [0.85, 0, -0.05],
        [
          [SHOT_START.caught, "think", "surprised"],
          [w("caught", "alert") - 2, "shrug", "shock"],
        ],
        {gaze: [KIOSK_POS[0] - 0.22, 1.18, KIOSK_POS[2]]},
      );
      fx.activeSlam = {
        id: "caught_slam",
        kicker: "AIRLINE RED ALERT",
        text: "300x DATE CHANGE",
        sub: "1 PASSENGER · 1 TICKET",
        atFrame: w("caught", "alert"),
        tone: "crimson",
        pos: [-0.38, 1.56, 0.18],
        scale: 0.78,
      };
      break;
    }

    case "quote2": {
      fx.boardMode = "alert";
      fx.kioskMode = "alert";
      MG(
        [0.95, 0, 0.42],
        [
          [SHOT_START.quote2, "point", "shock"],
          [w("quote2", "ek") - 2, "flex", "manic"],
        ],
        {talk: mgrTalk, gaze: "cam"},
      );
      break;
    }

    case "confront": {
      fx.boardMode = "alert";
      fx.kioskMode = "alert";
      ZH(
        [-0.78, 0, 0.55],
        [
          [SHOT_START.confront, "idle", "neutral"],
          [w("confront", "jail"), "cross", "smirk"],
        ],
        {gaze: [0.48, 1.2, 0.42]},
      );
      const mKeys: Key[] = [
        [SHOT_START.confront, 1.25, 0.35],
        [w("confront", "pahuncha."), 0.48, 0.42],
        [SHOT_START.twist, 0.48, 0.42],
      ];
      const [mx, mz] = pathAt(mKeys, f);
      const mWalk = f < w("confront", "pahuncha.");
      MG(
        [mx, 0, mz],
        [
          [SHOT_START.confront, "walk", "angry"],
          [w("confront", "pahuncha."), "point", "rage"],
        ],
        {gaze: mWalk ? undefined : [-0.78, 1.2, 0.55]},
      );
      const sKeys: Key[] = [
        [SHOT_START.confront, 1.95, 0.72],
        [w("confront", "pahuncha."), 1.32, 0.68],
        [SHOT_START.twist, 1.32, 0.68],
      ];
      const [sx, sz] = pathAt(sKeys, f);
      const sWalk = f < w("confront", "pahuncha.");
      P.push({
        who: "staff",
        p: [sx, 0, sz],
        ...seq(f, [
          [SHOT_START.confront, "walk", "angry"],
          [w("confront", "pahuncha."), "cross", "angry"],
        ]),
        gaze: sWalk ? undefined : [-0.78, 1.2, 0.55],
      });
      break;
    }

    case "twist": {
      fx.boardMode = "refund";
      fx.kioskMode = "refund";
      const zP: V3 = [-0.58, 0, 0.62];
      ZH(
        zP,
        [
          [SHOT_START.twist, "present", "smug"],
          [w("twist", "Free") - 2, "proud", "grin"],
        ],
        {gaze: "cam"},
      );
      MG(
        [1.18, 0, 0.45],
        [
          [SHOT_START.twist, "idle", "surprised"],
          [w("twist", "Free") - 2, "slump", "worried"],
        ],
        {gaze: [zP[0], 1.2, zP[2]]},
      );
      fx.heldTicket = [zP[0] + 0.38, 1.06 + 0.04 * Math.sin(f * 0.14), zP[2] + 0.18];
      fx.activeSlam = {
        id: "twist_slam",
        kicker: "AIRLINE FINE PRINT",
        text: "100% LEGAL POLICY",
        sub: "FREE RESCHEDULE + FULL REFUND",
        atFrame: w("twist", "Free"),
        tone: "emerald",
        pos: [0.22, 1.62, 0.15],
        scale: 0.80,
      };
      break;
    }

    case "quote3": {
      fx.boardMode = "refund";
      fx.kioskMode = "refund";
      const zP: V3 = [-0.55, 0, 0.68];
      ZH(
        zP,
        [
          [SHOT_START.quote3, "present", "smug"],
          [w("quote3", "cancel") - 2, "proud", "smug"],
        ],
        {talk: zhangTalk, gaze: "cam"},
      );
      fx.heldTicket = [zP[0] + 0.38, 1.05, zP[2] + 0.18];
      break;
    }

    case "settle": {
      fx.boardMode = "refund";
      fx.kioskMode = "refund";
      ZH(
        [-0.65, 0, 0.58],
        [
          [SHOT_START.settle, "proud", "grin"],
          [w("settle", "paisa"), "cheer", "smug"],
        ],
        {gaze: [0.78, 1.2, 0.52]},
      );
      MG(
        [0.78, 0, 0.52],
        [
          [SHOT_START.settle, "slump", "sad"],
          [w("settle", "paisa"), "tired", "sad"],
        ],
        {gaze: [-0.65, 1.2, 0.58]},
      );
      fx.refundCash = [0.06, 0.98 + 0.04 * Math.sin(f * 0.15), 0.62];
      break;
    }

    case "receipt": {
      fx.boardMode = "refund";
      fx.kioskMode = "refund";
      const zP: V3 = [-0.62, 0, 0.68];
      ZH(
        zP,
        [
          [SHOT_START.receipt, "proud", "smug"],
          [w("receipt", "100%") - 2, "present", "grin"],
        ],
        {gaze: "cam"},
      );
      fx.refundCash = [zP[0] - 0.36, 1.04 + 0.03 * Math.sin(f * 0.14), zP[2] + 0.16];
      fx.activeSlam = {
        id: "receipt_slam",
        kicker: "300 VIP MEALS · ZERO PAID",
        text: "0 COST · 100% REFUND",
        sub: "KARMIC RECEIPT · CASE CLOSED",
        atFrame: SHOT_START.receipt + 2,
        tone: "emerald",
        pos: [0.58, 1.52, 0.18],
        scale: 0.84,
      };
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 9 + f / 30 / 120,
    nStoryCars: 0,
    isCutaway: sc === "cutaway_loophole",
    fx,
  };
}
