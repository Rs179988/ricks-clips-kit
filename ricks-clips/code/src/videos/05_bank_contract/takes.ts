// TAKES — 05_bank_contract (Dmitry Agarkov vs Bank, Voronezh 2008-2013)
import {SHOT_REAL as R, T} from "../../engine/core/clock";
import {K, type Take, type Kick, type Whip, type Flash, type Props} from "../../engine/camera/takes_api";
import {
  BANK_EXT, CAL_EXT, CAL_INT, CLAUSE_1, CLAUSE_2, CLAUSE_3,
  CONTRACT_BOARD, DESK, DESK_H, MAILBOX,
} from "./bankData";

const t = T;
const [dx, , dz] = DESK;
const BANK_CX = (BANK_EXT.x0 + BANK_EXT.x1) / 2;

export const PROPS: Props = {
  calExt: [[CAL_EXT[0], CAL_EXT[1], CAL_EXT[2]], [0.46, 0.6, 0.15]],
  calInt: [[CAL_INT[0], CAL_INT[1], CAL_INT[2]], [0.45, 0.58, 0.15]],
  mailbox: [[MAILBOX[0], 0.85, MAILBOX[2]], [0.5, 0.7, 0.3]],
  bankSign: [[BANK_CX, 4.9, 0.2], [2.7, 0.9, 0.35]],
  contractBoard: [[CONTRACT_BOARD[0], 1.78, CONTRACT_BOARD[2] + 0.1], [1.35, 1.45, 0.2]],
  magnifier: [[CONTRACT_BOARD[0] + 0.15, 1.55, CONTRACT_BOARD[2] + 0.28], [0.75, 0.8, 0.2]],
  clause1: [[CLAUSE_1[0], CLAUSE_1[1], CLAUSE_1[2]], [1.2, 0.75, 0.2]],
  clause2: [[CLAUSE_2[0], CLAUSE_2[1], CLAUSE_2[2]], [1.25, 0.78, 0.2]],
  clause3: [[CLAUSE_3[0], CLAUSE_3[1], CLAUSE_3[2]], [1.2, 0.75, 0.2]],
  pcScreen: [[dx - 0.75, DESK_H + 0.4, dz - 0.08], [0.42, 0.35, 0.25]],
  deskPaper: [[dx + 0.05, DESK_H + 0.1, dz + 0.06], [0.5, 0.12, 0.58]],
  goldCard: [[dx + 0.62, DESK_H + 0.36, dz + 0.18], [0.38, 0.24, 0.1]],
};

export const TAKES: Take[] = [
  {
    name: "hook",
    why: "Hero Arena: Dmitry secretly alters the bank credit contract and bank signs it blind",
    keys: [
      K(R.hook, ["youngman", "prop:contractBoard", "shopper2"], "FS", -6, 6, 42, {push: 1.03}),
      K(t("hook", "chupke") - 0.1, ["youngman", "prop:contractBoard"], "MS", -15, 4, 36, {move: "dolly", lead: 0.15, dur: 0.75, push: 1.05}),
      K(t("hook", "sign") - 0.1, ["prop:contractBoard", "shopper2"], "MS", 15, 4, 36, {move: "arc", lead: 0.15, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: "offer",
    why: "2008 Russia: Calendar reveal then Dmitry receives credit card offer at Voronezh apartment mailbox",
    keys: [
      K(R.offer, "prop:calExt", "MCU", -6, 3, 36, {push: 1.05}),
      K(t("offer", "Dmitry") - 0.1, ["youngman", "prop:mailbox"], "FS", -8, 6, 40, {move: "dolly", lead: 0.15, dur: 0.8, track: 12, push: 1.03}),
      K(t("offer", "offer") - 0.1, ["youngman", "prop:mailbox"], "MS", 8, 4, 36, {move: "arc", lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: "fineprint",
    why: "Hero Contract Board: Big cheap-loan headline vs red magnifying glass exposing tiny heavy-fee fine print",
    keys: [
      K(R.fineprint, ["youngman", "prop:contractBoard"], "FS", -8, 5, 40, {push: 1.03}),
      K(t("fineprint", "neeche") - 0.1, ["prop:contractBoard", "prop:magnifier"], "MS", 4, 3, 34, {move: "dolly", lead: 0.15, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: "scan",
    why: "Home Study: Dmitry scans the form on PC, matches the exact font, and types his own clauses",
    keys: [
      K(R.scan, ["youngman", "prop:pcScreen"], "MS", -12, 10, 36, {push: 1.04}),
      K(t("scan", "scan") - 0.1, ["youngman", "prop:pcScreen", "prop:deskPaper"], "FS", 8, 14, 38, {move: "arc", lead: 0.15, dur: 0.8, push: 1.04}),
      K(t("scan", "apni") - 0.1, ["youngman", "prop:deskPaper"], "MS", -16, 22, 36, {move: "dolly", lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: "rule1",
    why: "Clause 1 pops in Hero Arena: 0% Interest",
    keys: [
      K(R.rule1, ["youngman", "prop:clause1"], "FS", -8, 5, 38, {push: 1.05}),
    ],
  },
  {
    name: "rule2",
    why: "Clause 2 pops in Hero Arena: No Fees, Unlimited Limit",
    keys: [
      K(R.rule2, ["youngman", "prop:clause2"], "FS", 4, 5, 38, {push: 1.05}),
    ],
  },
  {
    name: "rule3",
    why: "Clause 3 pops (Bank Penalty Millions) then wide showcase of all 3 rewritten clauses",
    keys: [
      K(R.rule3, ["youngman", "prop:clause3"], "FS", 8, 5, 38, {push: 1.04}),
      K(t("rule3", "laakhon") - 0.1, ["prop:clause1", "prop:clause2", "prop:clause3", "youngman"], "WS", 0, 6, 42, {move: "pullpush", bump: 0.15, lead: 0.15, dur: 0.85, push: 1.04}),
    ],
  },
  {
    name: "mail",
    why: "Voronezh Porch: Dmitry signs and drops the altered contract back into the mailbox",
    keys: [
      K(R.mail, ["youngman", "prop:mailbox"], "MS", -10, 5, 38, {push: 1.05}),
    ],
  },
  {
    name: "approve",
    why: "Bank Approval Office: Officers skip fine print, slam APPROVED stamp, and issue VIP gold card",
    keys: [
      K(R.approve, ["shopper2", "magee", "prop:deskPaper"], "FS", -8, 9, 40, {push: 1.03}),
      K(t("approve", "APPROVED") - 0.1, ["shopper2", "prop:deskPaper"], "MS", -16, 22, 36, {move: "arc", lead: 0.15, dur: 0.75, push: 1.05}),
      K(t("approve", "card") - 0.1, ["shopper2", "prop:goldCard"], "MS", -14, 16, 34, {move: "dolly", lead: 0.15, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: "sue",
    why: "2010 Bank Office: Bank shuts card and sues Dmitry for 45,000 rubles; Dmitry stays calmly smug",
    keys: [
      K(R.sue, "prop:calInt", "MCU", -6, 3, 36, {push: 1.05}),
      K(t("sue", "bank") - 0.1, ["shopper2", "youngman"], "FS", 6, 8, 40, {move: "pullpush", bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
      K(t("sue", "45,000") - 0.1, ["shopper2", "prop:deskPaper"], "MS", -16, 22, 36, {move: "arc", lead: 0.15, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: "judge",
    why: "2013 Voronezh Courtroom: Judge reads contract and scolds bank for not reading before signing",
    keys: [
      K(R.judge, "prop:calInt", "MCU", -6, 3, 36, {push: 1.05}),
      K(t("judge", "judge") - 0.1, ["preacher", "youngman", "shopper2"], "FS", 0, 8, 40, {move: "pullpush", bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
      K(t("judge", "sign") - 0.1, ["preacher", "prop:deskPaper"], "MS", -14, 20, 36, {move: "dolly", lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: "dismiss",
    why: "Judge slams gavel; all bank extra charges are officially DISMISSED",
    keys: [
      K(R.dismiss, ["preacher", "prop:deskPaper"], "MS", -16, 22, 36, {push: 1.06}),
    ],
  },
  {
    name: "twist",
    why: "Climax Twist: Dmitry files 24 Million Ruble counter-suit on the same contract; Bank Manager reels",
    keys: [
      K(R.twist, "youngman", "MCU", 8, 4, 34, {push: 1.06}),
      K(t("twist", "Dmitry") - 0.1, ["youngman", "preacher", "shopper2"], "FS", -6, 8, 40, {move: "pullpush", bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
      K(t("twist", "24") - 0.1, ["preacher", "prop:deskPaper"], "MS", -16, 22, 36, {move: "arc", lead: 0.15, dur: 0.75, push: 1.05}),
      K(t("twist", "ulta") - 0.1, "shopper2", "MCU", -12, 4, 34, {move: "dolly", lead: 0.15, dur: 0.65, push: 1.06}),
    ],
  },
  {
    name: "settle",
    why: "Grand Bank Exterior: Defeated bank quietly settles out of court with Dmitry",
    keys: [
      K(R.settle, ["shopper2", "youngman", "prop:bankSign"], "FS", -8, 6, 40, {push: 1.03}),
      K(t("settle", "samjhauta") - 0.1, ["shopper2", "youngman"], "MS", 6, 5, 36, {move: "dolly", lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: "end",
    why: "Hero Finale: Terms & Conditions board — Dmitry addresses viewer as bank manager slumps in defeat",
    keys: [
      K(R.end, ["youngman", "prop:contractBoard", "shopper2"], "FS", -8, 6, 40, {push: 1.04}),
      K(t("end", "par") - 0.1, "youngman", "MCU", 0, 3, 34, {move: "dolly", lead: 0.2, dur: 0.85, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T("hook", "sign"), a: 0.5, z: 0.01},
  {t: T("approve", "APPROVED"), a: 0.55, z: 0.012},
  {t: T("dismiss", "khaarij"), a: 0.55, z: 0.012},
  {t: T("twist", "24"), a: 0.6, z: 0.012},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
