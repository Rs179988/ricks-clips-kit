// TAKES — 07_vip_lounge: Dastavez-Noir framing, MCU/CU speaker push-ins, CutawayStage explainer, EvidenceSlam3D beats.
import {SHOT_REAL as R, T} from "../../engine/core/clock";
import {K, type Take, type Kick, type Whip, type Flash, type Props} from "../../engine/camera/takes_api";
import {BOARD_POS, BUFFET_POS, KIOSK_POS, SOFA_POS} from "./loungeData";

const t = T;

export const PROPS: Props = {
  board: [BOARD_POS, [1.65, 0.62, 0.12]],
  buffet: [[BUFFET_POS[0], 0.95, BUFFET_POS[2]], [0.76, 0.60, 0.46]],
  sofa: [[SOFA_POS[0], 0.88, SOFA_POS[2] + 0.12], [0.68, 0.35, 0.40]],
  kiosk: [[KIOSK_POS[0], 1.05, KIOSK_POS[2]], [0.72, 0.52, 0.42]],
  cutaway: [[0, 1.45, -0.55], [0.95, 0.72, 0.45]],
  hookSlam: [[0.58, 1.56, 0.15], [0.70, 0.46, 0.18]],
  loopSlam: [[0.58, 1.54, 0.18], [0.72, 0.48, 0.18]],
  caughtSlam: [[-0.38, 1.56, 0.18], [0.70, 0.46, 0.18]],
  twistSlam: [[0.22, 1.62, 0.15], [0.72, 0.48, 0.18]],
  receiptSlam: [[0.58, 1.52, 0.18], [0.74, 0.48, 0.18]],
};

export const TAKES: Take[] = [
  {
    name: "hook",
    why: "Opening VIP lounge spotlight on Zhang holding Gold First-Class Ticket + 1 TICKET 1 YEAR EvidenceSlam3D",
    keys: [
      K(R.hook, ["zhang", "prop:board"], "FS", -8, 10, 42, {push: 1.03}),
      K(t("hook", "poore") - 0.1, ["zhang", "prop:hookSlam"], "FS", 8, 8, 40, {move: "arc", lead: 0.15, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: "setup",
    why: "2013 Xi'an Airport VIP Lounge establishing view as Zhang walks to check-in desk for refundable First-Class ticket",
    keys: [
      K(R.setup, ["zhang", "manager", "prop:board"], "WS", -6, 12, 44, {push: 1.03, track: 12}),
      K(t("setup", "refundable") - 0.1, ["zhang", "manager"], "FS", 10, 9, 40, {move: "dolly", lead: 0.15, dur: 0.75, push: 1.04}),
    ],
  },
  {
    name: "lounge",
    why: "Warm tungsten VIP buffet counter with steaming gold noodle bowls -> plush emerald lounge sofa",
    keys: [
      K(R.lounge, ["zhang", "prop:buffet"], "FS", 12, 10, 42, {push: 1.04}),
      K(t("lounge", "sofa,") - 0.1, ["zhang", "prop:sofa"], "FS", -12, 10, 40, {move: "arc", lead: 0.15, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: "trick",
    why: "Daily routine: Zhang strolls from buffet to check-in desk to shift flight to tomorrow before boarding",
    keys: [
      K(R.trick, ["zhang", "prop:buffet"], "FS", 10, 10, 42, {push: 1.03, track: 14}),
      K(t("trick", "counter") - 0.1, ["zhang", "manager"], "FS", -8, 9, 40, {move: "dolly", lead: 0.15, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: "quote1",
    why: "SPEAKER_SPAN #1: MCU push-in on smiling Manager saying Sir, aapki flight kal par shift ho gayi!",
    keys: [
      K(R.quote1, "manager", "MCU", -10, 4, 36, {push: 1.06}),
    ],
  },
  {
    name: "cutaway_loophole",
    why: "Mid-video dark-radial CutawayStage visual explainer: 1 Gold Ticket -> VIP Buffet -> +1 Day x 300 -> 0 Fees",
    keys: [
      K(R.cutaway_loophole, "prop:cutaway", "MS", 0, 3, 40, {push: 1.06}),
    ],
  },
  {
    name: "loop300",
    why: "Split-flap departure board spins up to REBOOKED x 300 with crimson EvidenceSlam3D beside calm Zhang",
    keys: [
      K(R.loop300, ["zhang", "prop:board"], "FS", -8, 10, 42, {push: 1.04}),
      K(t("loop300", "300") - 0.1, ["zhang", "prop:loopSlam"], "FS", 8, 8, 40, {move: "arc", lead: 0.15, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: "caught",
    why: "One year later: Crimson RED ALERT flashes on airline check-in terminal as Manager spots 300x change",
    keys: [
      K(R.caught, ["manager", "prop:kiosk"], "FS", -12, 10, 40, {push: 1.04}),
      K(t("caught", "alert") - 0.1, ["manager", "prop:caughtSlam"], "FS", 8, 8, 40, {move: "dolly", lead: 0.15, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: "quote2",
    why: "SPEAKER_SPAN #2: Tight MCU on manic spiral-eyed Manager yelling Ek hi ticket, 300 baar reschedule kaise?",
    keys: [
      K(R.quote2, "manager", "MCU", 10, 3, 34, {push: 1.08}),
    ],
  },
  {
    name: "confront",
    why: "Manager and airline staff rush into VIP lounge confronting deadpan Zhang",
    keys: [
      K(R.confront, ["zhang", "manager", "staff"], "FS", -6, 9, 42, {push: 1.04, track: 12}),
      K(t("confront", "jail") - 0.1, ["zhang", "manager"], "FS", 8, 8, 40, {move: "dolly", lead: 0.15, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: "twist",
    why: "Climax gold spotlight: Zhang reveals 100% LEGAL POLICY EvidenceSlam3D while Manager slumps",
    keys: [
      K(R.twist, ["zhang", "manager"], "FS", -8, 9, 42, {push: 1.03}),
      K(t("twist", "Free") - 0.1, ["zhang", "prop:twistSlam", "manager"], "FS", 6, 9, 42, {move: "arc", lead: 0.15, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: "quote3",
    why: "SPEAKER_SPAN #3: Crisp MCU on deadpan Zhang saying Theek hai, cancel karo, poora refund do!",
    keys: [
      K(R.quote3, "zhang", "MCU", -8, 3, 35, {push: 1.07}),
    ],
  },
  {
    name: "settle",
    why: "Defeated Manager hands full refund cash bundle across to smiling Zhang",
    keys: [
      K(R.settle, ["zhang", "manager"], "FS", 6, 9, 40, {push: 1.05}),
    ],
  },
  {
    name: "receipt",
    why: "Karmic Receipt Slam finale: Zhang gazing at camera beside emerald 0 COST · 100% REFUND plaque",
    keys: [
      K(R.receipt, ["zhang", "prop:receiptSlam"], "FS", 4, 8, 40, {push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T("hook", "poore"), a: 0.55, z: 0.012},
  {t: T("loop300", "300"), a: 0.60, z: 0.012},
  {t: T("caught", "alert"), a: 0.55, z: 0.012},
  {t: T("receipt", "300"), a: 0.65, z: 0.014},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
