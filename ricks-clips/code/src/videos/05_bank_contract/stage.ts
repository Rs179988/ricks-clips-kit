// STAGE — 05_bank_contract (Dmitry Agarkov vs Bank, Voronezh 2008-2013).
// Maps scene directly from shotAt(f).name so stage and camera cut on the exact same frame.
import {TOTAL, shotAt, T, type V3} from "../../engine/core/clock";
import {autoGaze, pathAt, type Key} from "../../engine/core/staging";
import {PersonP, seq} from "../../engine/chars/rig";
import type {CarP, MeterP, Things} from "../../engine/kits/downtown/street";
import type {CartP} from "../../engine/kits/grocery/store";
import type {BankFx} from "./bankSet";
import {
  BANK_EXT, CLAUSE_1, CLAUSE_2, CLAUSE_3, CONTRACT_BOARD, DESK, MAILBOX,
} from "./bankData";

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
  fx: BankFx;
};

const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];

const BEAT_SCENE: Record<string, string> = {
  hook: "hook",
  offer: "offer",
  fineprint: "fineprint",
  scan: "scan",
  rule1: "rule1",
  rule2: "rule2",
  rule3: "rule3",
  mail: "mail",
  approve: "approve",
  sue: "sue",
  judge: "judge",
  dismiss: "dismiss",
  twist: "twist",
  settle: "settle",
  end: "end",
};

const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name] ?? "hook";

export function stage(f: number): Stage {
  const P: PersonP[] = [];
  const fx: BankFx = {roomMode: "home", contractState: "bank"};
  const sc = sceneOf(f);
  const extra: string[] = [];

  const DM = (p: V3, list: Act, o: Partial<PersonP> = {}) =>
    P.push({who: "youngman", p, ...seq(f, list), ...o});

  const [dx, , dz] = DESK;
  const BANK_CX = (BANK_EXT.x0 + BANK_EXT.x1) / 2;

  switch (sc) {
    case "hook": {
      fx.contractState =
        f < w("hook", "badal") ? "bank" : f < w("hook", "sign") ? "edited" : "approved";
      const dmP: V3 = [CONTRACT_BOARD[0] - 2.45, 0, 2.05];
      DM(
        dmP,
        [
          [0, "present", "grin"],
          [w("hook", "chupke") - 2, "think", "smirk"],
          [w("hook", "badal") - 2, "point", "grin"],
          [w("hook", "sign") - 2, "proud", "smug"],
        ],
        {
          gaze:
            f < w("hook", "chupke")
              ? "cam"
              : f < w("hook", "sign")
              ? [CONTRACT_BOARD[0], 1.7, CONTRACT_BOARD[2] + 0.1]
              : "cam",
        },
      );
      P.push({
        who: "shopper2",
        p: [CONTRACT_BOARD[0] + 2.45, 0, 2.05],
        ...seq(f, [
          [0, "proud", "smug"],
          [w("hook", "bina") - 2, "cross", "smug"],
          [w("hook", "sign") - 2, "wave", "grin"],
        ]),
        gaze: f < w("hook", "bina") ? [dmP[0], 1.4, dmP[2]] : [CONTRACT_BOARD[0], 1.7, CONTRACT_BOARD[2] + 0.1],
      });
      break;
    }

    case "offer": {
      fx.calExt = "2008|RUSSIA";
      const dmKeys: Key[] = [
        [F(10.12), -31.2, 2.95],
        [w("offer", "Dmitry"), -31.0, 2.95],
        [w("offer", "credit"), -28.85, 2.85],
        [F(16.36), -28.85, 2.85],
      ];
      const [dmx, dmz] = pathAt(dmKeys, f);
      const dmWalk = f >= w("offer", "Dmitry") && f < w("offer", "credit");
      DM(
        [dmx, 0, dmz],
        [
          [F(10.12), "idle", "neutral"],
          [w("offer", "Dmitry"), "walk", "happy"],
          [w("offer", "credit") - 2, "present", "surprised"],
          [w("offer", "offer") - 2, "think", "happy"],
        ],
        {
          gaze: dmWalk ? undefined : [MAILBOX[0], 1.15, MAILBOX[2]],
        },
      );
      if (f >= w("offer", "credit") - 2) {
        fx.heldEnvelope = [dmx + 0.45, 1.24 + 0.05 * Math.sin(f * 0.16), dmz - 0.15];
      }
      const clKeys: Key[] = [
        [F(10.12), -26.3, 2.95],
        [w("offer", "bank"), -25.8, 3.0],
        [F(16.36), -24.2, 3.1],
      ];
      const [clx, clz] = pathAt(clKeys, f);
      P.push({
        who: "magee",
        p: [clx, 0, clz],
        ...seq(f, [
          [F(10.12), "wave", "grin"],
          [w("offer", "bank"), "walk", "smug"],
        ]),
        gaze: f < w("offer", "bank") ? [dmx, 1.4, dmz] : undefined,
      });
      break;
    }

    case "fineprint": {
      fx.contractState = "fineprint";
      fx.magnifier = k01(f, w("fineprint", "neeche") - 2, w("fineprint", "mota") + 6);
      DM(
        [CONTRACT_BOARD[0] - 2.15, 0, 2.0],
        [
          [F(16.36), "present", "happy"],
          [w("fineprint", "neeche") - 2, "think", "surprised"],
          [w("fineprint", "bhaari") - 2, "shrug", "worried"],
        ],
        {gaze: [CONTRACT_BOARD[0], 1.6, CONTRACT_BOARD[2] + 0.1]},
      );
      break;
    }

    case "scan": {
      fx.roomMode = "home";
      fx.calInt = "2008";
      fx.pcScan = k01(f, w("scan", "scan") - 2, w("scan", "deen.") + 4);
      fx.deskDoc = "scan";
      fx.deskDocPop = k01(f, w("scan", "apni") - 2, w("scan", "deen.") + 6);
      DM(
        [dx, 0, dz - 0.85],
        [
          [F(25.0), "think", "smirk"],
          [w("scan", "scan") - 2, "point", "grin"],
          [w("scan", "apni") - 2, "proud", "smug"],
        ],
        {
          sit: true,
          gaze: f < w("scan", "apni") ? [dx - 0.75, 1.2, dz - 0.08] : [dx + 0.05, 0.95, dz + 0.06],
        },
      );
      break;
    }

    case "rule1": {
      fx.contractState = "edited";
      fx.clause1 = k01(f, w("rule1", "pehli,") - 1, w("rule1", "0%") + 8);
      DM(
        [CLAUSE_1[0], 0, 2.1],
        [
          [F(31.68), "point", "grin"],
          [w("rule1", "0%"), "proud", "smug"],
        ],
        {gaze: [CLAUSE_1[0], CLAUSE_1[1], CLAUSE_1[2]]},
      );
      break;
    }

    case "rule2": {
      fx.contractState = "edited";
      fx.clause1 = 1;
      fx.clause2 = k01(f, w("rule2", "doosri,") - 1, w("rule2", "fees") + 8);
      DM(
        [CLAUSE_2[0], 0, 2.2],
        [
          [F(34.36), "present", "grin"],
          [w("rule2", "unlimited") - 2, "cheer", "happy"],
        ],
        {gaze: [CLAUSE_2[0], CLAUSE_2[1], CLAUSE_2[2]]},
      );
      break;
    }

    case "rule3": {
      fx.contractState = "edited";
      fx.clause1 = 1;
      fx.clause2 = 1;
      fx.clause3 = k01(f, w("rule3", "teesri,") - 1, w("rule3", "contract") + 8);
      DM(
        [CLAUSE_3[0], 0, 2.1],
        [
          [F(37.7), "point", "smug"],
          [w("rule3", "laakhon") - 2, "flex", "grin"],
        ],
        {gaze: f < w("rule3", "laakhon") ? [CLAUSE_3[0], CLAUSE_3[1], CLAUSE_3[2]] : "cam"},
      );
      break;
    }

    case "mail": {
      fx.calExt = "2008";
      const tDrop = ease(k01(f, w("mail", "waapas") - 2, w("mail", "diya.") + 4));
      DM(
        [-28.85, 0, 2.85],
        [
          [F(43.17), "present", "smirk"],
          [w("mail", "waapas") - 2, "wave", "grin"],
        ],
        {gaze: [MAILBOX[0], 1.15, MAILBOX[2]]},
      );
      fx.heldEnvelope = [
        -28.35 + (MAILBOX[0] + 28.35) * tDrop,
        1.24 - 0.12 * tDrop,
        2.58 + (MAILBOX[2] + 0.16 - 2.58) * tDrop,
      ];
      break;
    }

    case "approve": {
      fx.roomMode = "bank";
      fx.calInt = "2008";
      fx.deskDoc = "approved";
      fx.deskDocPop = k01(f, w("approve", "signature") - 2, w("approve", "APPROVED") + 4);
      fx.stampSlam = k01(f, w("approve", "APPROVED") - 2, w("approve", "muhar") + 6);
      fx.goldCard = k01(f, w("approve", "card") - 2, w("approve", "diya.") + 4);
      P.push({
        who: "shopper2",
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(45.83), "cross", "smug"],
          [w("approve", "signature") - 2, "wave", "grin"],
          [w("approve", "APPROVED") - 2, "point", "proud"],
          [w("approve", "card") - 2, "present", "happy"],
        ]),
        gaze: [dx + 0.25, 1.0, dz + 0.25],
      });
      P.push({
        who: "magee",
        p: [dx + 1.95, 0, dz + 1.35],
        ...seq(f, [
          [F(45.83), "idle", "happy"],
          [w("approve", "APPROVED") - 2, "cheer", "grin"],
        ]),
        gaze: [dx, 1.35, dz - 0.4],
      });
      break;
    }

    case "sue": {
      fx.roomMode = "bank";
      fx.calInt = "2010";
      fx.deskDoc = "sue45k";
      fx.deskDocPop = k01(f, w("sue", "45,000") - 2, w("sue", "case") + 6);
      P.push({
        who: "shopper2",
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(54.34), "point", "angry"],
          [w("sue", "45,000") - 2, "flex", "rage"],
        ]),
        gaze: [dx - 1.5, 1.4, dz + 1.2],
      });
      DM(
        [dx - 1.85, 0, dz + 1.35],
        [
          [F(54.34), "shrug", "surprised"],
          [w("sue", "45,000") - 2, "cross", "smirk"],
        ],
        {gaze: [dx, 1.35, dz - 0.5]},
      );
      break;
    }

    case "judge": {
      fx.roomMode = "court";
      fx.calInt = "2013";
      fx.deskDoc = "scan";
      fx.deskDocPop = 1;
      P.push({
        who: "preacher",
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(61.26), "think", "neutral"],
          [w("judge", "sign") - 2, "point", "angry"],
        ]),
        gaze: f < w("judge", "sign") ? [dx + 0.05, 0.95, dz + 0.06] : [dx + 1.4, 1.4, dz + 1.2],
      });
      DM(
        [dx - 1.85, 0, dz + 1.35],
        [
          [F(61.26), "proud", "smirk"],
          [w("judge", "sign") - 2, "proud", "grin"],
        ],
        {gaze: [dx, 1.35, dz - 0.5]},
      );
      P.push({
        who: "shopper2",
        p: [dx + 1.65, 0, dz + 1.35],
        ...seq(f, [
          [F(61.26), "idle", "worried"],
          [w("judge", "padhna") - 2, "slump", "shock"],
        ]),
        gaze: [dx, 1.35, dz - 0.5],
      });
      break;
    }

    case "dismiss": {
      fx.roomMode = "court";
      fx.calInt = "2013";
      fx.gavelSlam = k01(f, w("dismiss", "khaarij") - 2, w("dismiss", "khaarij") + 10);
      fx.deskDoc = "dismissed";
      fx.deskDocPop = k01(f, w("dismiss", "extra") - 1, w("dismiss", "khaarij") + 6);
      P.push({
        who: "preacher",
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(67.78), "point", "proud"],
          [w("dismiss", "khaarij"), "proud", "neutral"],
        ]),
        gaze: [dx + 0.05, 0.95, dz + 0.06],
      });
      DM([dx - 1.85, 0, dz + 1.35], [[F(67.78), "cheer", "grin"]], {gaze: [dx, 1.35, dz - 0.5]});
      P.push({
        who: "shopper2",
        p: [dx + 1.65, 0, dz + 1.35],
        ...seq(f, [[F(67.78), "slump", "shock"]]),
        gaze: [dx, 1.35, dz - 0.5],
      });
      break;
    }

    case "twist": {
      fx.roomMode = "court";
      fx.calInt = "2013";
      fx.deskDoc = "counter24m";
      fx.deskDocPop = k01(f, w("twist", "24") - 2, w("twist", "ulta") + 6);
      P.push({
        who: "preacher",
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(70.86), "idle", "surprised"],
          [w("twist", "24") - 2, "shrug", "surprised"],
        ]),
        gaze: [dx - 1.5, 1.4, dz + 1.2],
      });
      DM(
        [dx - 1.85, 0, dz + 1.35],
        [
          [F(70.86), "present", "smug"],
          [w("twist", "Dmitry") - 2, "point", "grin"],
          [w("twist", "24") - 2, "flex", "smug"],
        ],
        {gaze: f < w("twist", "Dmitry") ? "cam" : [dx + 1.65, 1.4, dz + 1.35]},
      );
      P.push({
        who: "shopper2",
        p: [dx + 1.65, 0, dz + 1.35],
        ...seq(f, [
          [F(70.86), "idle", "worried"],
          [w("twist", "24") - 2, "slump", "shock"],
          [w("twist", "ulta") - 2, "tired", "shock"],
        ]),
        gaze: [dx - 1.85, 1.4, dz + 1.35],
      });
      break;
    }

    case "settle": {
      const mP: V3 = [BANK_CX - 1.35, 0, 2.65];
      const dP: V3 = [BANK_CX + 1.35, 0, 2.65];
      P.push({
        who: "shopper2",
        p: mP,
        ...seq(f, [
          [F(80.14), "slump", "sad"],
          [w("settle", "samjhauta") - 2, "shrug", "worried"],
        ]),
        gaze: [dP[0], 1.4, dP[2]],
      });
      DM(
        dP,
        [
          [F(80.14), "proud", "grin"],
          [w("settle", "samjhauta") - 2, "cheer", "smug"],
        ],
        {gaze: [mP[0], 1.4, mP[2]]},
      );
      fx.heldEnvelope = [BANK_CX - 0.1, 1.24 + 0.04 * Math.sin(f * 0.14), 2.58];
      break;
    }

    case "end": {
      fx.contractState = "terms";
      DM(
        [CONTRACT_BOARD[0] - 2.05, 0, 2.05],
        [
          [F(84.18), "present", "happy"],
          [w("end", "Terms") - 2, "point", "grin"],
          [w("end", "par") - 2, "proud", "smug"],
        ],
        {gaze: f >= w("end", "Terms") && f < w("end", "par") ? [CONTRACT_BOARD[0], 1.7, CONTRACT_BOARD[2] + 0.1] : "cam"},
      );
      P.push({
        who: "shopper2",
        p: [CONTRACT_BOARD[0] + 2.15, 0, 2.05],
        ...seq(f, [
          [F(84.18), "slump", "sad"],
          [w("end", "phans") - 2, "tired", "shock"],
        ]),
        gaze: [CONTRACT_BOARD[0], 1.5, CONTRACT_BOARD[2] + 0.1],
      });
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra,
    cars: [],
    meters: [],
    things: {},
    clock: 0,
    nStoryCars: 0,
    fx,
  };
}
