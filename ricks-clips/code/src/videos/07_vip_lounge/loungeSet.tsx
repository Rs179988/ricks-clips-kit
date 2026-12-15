// Custom 3D Xi'an Airport VIP First-Class Lounge Diorama Props (Dastavez-Noir matte-clay + brass + emerald/crimson evidence).
import React from "react";
import * as THREE from "three";
import {BOARD_POS, BUFFET_POS, KIOSK_POS, SOFA_POS, type V3} from "./loungeData";

export type BoardMode = "normal" | "rebooked" | "loop300" | "alert" | "refund";
export type KioskMode = "checkin" | "shifted" | "alert" | "refund";

export type LoungeFx = {
  boardMode: BoardMode;
  loopCount: number;        // 1 .. 300 animated counter on split-flap board
  kioskMode: KioskMode;
  heldTicket?: V3;          // Gleaming Gold First-Class Boarding Pass in world space
  refundCash?: V3;          // Green cash refund bundle on settle beat
  policyCard?: number;      // 0..1 pop for airline policy card on twist beat
  cutawayStage: number;     // 0: ticket, 1: buffet, 2: +1 day, 3: 0 fees
  activeSlam?: {
    id: string;
    kicker: string;
    text: string;
    sub: string;
    atFrame: number;
    tone: "gold" | "crimson" | "emerald" | "slate";
    pos: V3;
    scale?: number;
  };
};

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const SPH = new THREE.SphereGeometry(1, 16, 12);
const PLANE = new THREE.PlaneGeometry(1, 1);
const TORUS = new THREE.TorusGeometry(0.18, 0.032, 10, 24);

const MAT_CACHE = new Map<string, THREE.MeshStandardMaterial>();
const mat = (key: string, params: THREE.MeshStandardMaterialParameters) => {
  let m = MAT_CACHE.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial(params);
    MAT_CACHE.set(key, m);
  }
  return m;
};

const TEX_CACHE = new Map<string, THREE.CanvasTexture>();
const FONT = "\"Archivo Black\", Impact, sans-serif";

function canvasTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = TEX_CACHE.get(key);
  if (t) return t;
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  if (!g) return null;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  draw(g, w, h);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  TEX_CACHE.set(key, t);
  return t;
}

const fit = (g: CanvasRenderingContext2D, text: string, maxW: number, size: number) => {
  let s = size;
  g.font = `900 ${s}px ${FONT}`;
  while (g.measureText(text).width > maxW && s > 12) {
    s -= 2;
    g.font = `900 ${s}px ${FONT}`;
  }
  return s;
};

function boardTexture(mode: BoardMode, count: number) {
  const bucket = mode === "loop300" ? Math.min(300, Math.max(1, Math.round(count / 15) * 15 || 1)) : 0;
  const key = `board:${mode}:${bucket}`;
  return canvasTex(key, 1024, 384, (g, w, h) => {
    g.fillStyle = "#121620";
    g.fillRect(0, 0, w, h);
    const hdrBg =
      mode === "alert" ? "#b82424" : mode === "refund" ? "#1b6b45" : mode === "loop300" ? "#a62c24" : "#22344d";
    g.fillStyle = hdrBg;
    g.fillRect(16, 16, w - 32, 92);
    g.fillStyle = "#f7eedb";
    const hdr =
      mode === "alert"
        ? "AIRLINE SYSTEM RED ALERT!"
        : mode === "refund"
        ? "XI'AN AIRPORT · CASE CLOSED"
        : "XI'AN INTL · FIRST CLASS VIP LOUNGE";
    fit(g, hdr, w - 80, 44);
    g.fillText(hdr, w / 2, 64);

    // Split-flap mechanical rows
    g.fillStyle = "#1b2130";
    g.fillRect(28, 130, w - 56, 106);
    g.fillRect(28, 252, w - 56, 106);
    g.fillStyle = "#0b0e14";
    g.fillRect(28, 182, w - 56, 4);
    g.fillRect(28, 304, w - 56, 4);

    const row1 =
      mode === "normal"
        ? "MU-2101  ·  FIRST CLASS  ·  2013"
        : mode === "rebooked"
        ? "MU-2101  ·  SHIFTED +1 DAY"
        : mode === "loop300"
        ? `MU-2101  ·  REBOOKED  x ${bucket}`
        : mode === "alert"
        ? "PASSENGER: ZHANG  ·  300x CHANGE!"
        : "TICKET CANCELLED  ·  0 VIOLATIONS";

    const row2 =
      mode === "normal"
        ? "VIP BUFFET ACCESS: UNLIMITED FREE"
        : mode === "rebooked"
        ? "RESCHEDULE FEE: 0.00  ·  VIP OPEN"
        : mode === "loop300"
        ? "1 TICKET  ·  365 DAYS FREE FOOD"
        : mode === "alert"
        ? "0 FLIGHTS BOARDED  ·  STAFF DISPATCHED"
        : "100% FULL REFUND ISSUED";

    g.fillStyle = mode === "alert" ? "#ff6b6b" : mode === "refund" ? "#68e8a8" : "#f2be4c";
    fit(g, row1, w - 100, 52);
    g.fillText(row1, w / 2, 184);

    g.fillStyle = "#e8edf5";
    fit(g, row2, w - 100, 42);
    g.fillText(row2, w / 2, 306);
  });
}

function kioskTexture(mode: KioskMode) {
  return canvasTex(`kiosk:${mode}`, 512, 320, (g, w, h) => {
    g.fillStyle = mode === "alert" ? "#3a0e12" : "#122136";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = mode === "alert" ? "#ff4d4d" : "#e5a93c";
    g.lineWidth = 10;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = mode === "alert" ? "#ff5e5e" : mode === "refund" ? "#60e8a4" : "#f2be4c";
    const t1 =
      mode === "checkin"
        ? "VIP CHECK-IN"
        : mode === "shifted"
        ? "DATE SHIFTED"
        : mode === "alert"
        ? "RED ALERT!"
        : "REFUNDED 100%";
    fit(g, t1, w - 60, 58);
    g.fillText(t1, w / 2, 110);
    g.fillStyle = "#f4efe4";
    const t2 =
      mode === "checkin"
        ? "FIRST CLASS · FREE"
        : mode === "shifted"
        ? "+1 DAY · NO FEE"
        : mode === "alert"
        ? "300x RESCHEDULED"
        : "LEGAL POLICY OK";
    fit(g, t2, w - 60, 42);
    g.fillText(t2, w / 2, 220);
  });
}

function ticketTexture() {
  return canvasTex("gold_ticket", 512, 256, (g, w, h) => {
    g.fillStyle = "#e5a93c";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#182438";
    g.fillRect(14, 14, w - 28, 68);
    g.fillStyle = "#f9eed2";
    fit(g, "FIRST CLASS · VIP", w - 60, 42);
    g.fillText("FIRST CLASS · VIP", w / 2, 48);
    g.fillStyle = "#1b1d24";
    fit(g, "CHINA EASTERN", w - 60, 44);
    g.fillText("CHINA EASTERN", w / 2, 136);
    g.fillStyle = "#8a1e1a";
    fit(g, "100% REFUNDABLE", w - 60, 38);
    g.fillText("100% REFUNDABLE", w / 2, 206);
  });
}

function cashTexture() {
  return canvasTex("refund_cash", 384, 224, (g, w, h) => {
    g.fillStyle = "#1e7a4c";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#d8f5e3";
    g.lineWidth = 10;
    g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = "#fff8e8";
    fit(g, "100% REFUND", w - 50, 50);
    g.fillText("100% REFUND", w / 2, 112);
  });
}

const M_WALL = mat("l:wall", {color: "#1b202c", roughness: 0.86, metalness: 0.06});
const M_PANEL = mat("l:panel", {color: "#252c3b", roughness: 0.80, metalness: 0.08});
const M_BRASS = mat("l:brass", {color: "#cfa042", roughness: 0.34, metalness: 0.48});
const M_WOOD = mat("l:wood", {color: "#33241c", roughness: 0.78, metalness: 0.06});
const M_MARBLE = mat("l:marble", {color: "#dcd7cc", roughness: 0.50, metalness: 0.06});
const M_NAVY = mat("l:navy", {color: "#1b2c46", roughness: 0.72, metalness: 0.12});
const M_CRIMSON = mat("l:crimson", {color: "#a82924", roughness: 0.74, metalness: 0.06});
const M_SOFA = mat("l:sofa", {color: "#1a5248", roughness: 0.85, metalness: 0.04});
const M_SOFA_CUSH = mat("l:cush", {color: "#23685c", roughness: 0.84, metalness: 0.04});
const M_GOLD_BOWL = mat("l:goldbowl", {color: "#dfa842", roughness: 0.32, metalness: 0.45});
const M_NOODLE = mat("l:noodle", {color: "#f2d68a", roughness: 0.72, metalness: 0.02});
const M_STEAM = mat("l:steam", {color: "#f4f6fa", transparent: true, opacity: 0.45, roughness: 0.9});
const M_LAMP_GLOW = mat("l:glow", {color: "#ffdf9e", emissive: "#ffbe5c", emissiveIntensity: 1.5, roughness: 0.3});
const M_DARK_SLATE = mat("l:slate", {color: "#121620", roughness: 0.86, metalness: 0.08});

export const LoungeWorld: React.FC<{fx: LoungeFx; f: number}> = ({fx, f}) => {
  const bTex = boardTexture(fx.boardMode, fx.loopCount);
  const bMat = bTex
    ? mat(`bmat:${fx.boardMode}:${fx.boardMode === "loop300" ? Math.round(fx.loopCount / 15) * 15 : 0}`, {
        map: bTex,
        emissive: fx.boardMode === "alert" ? "#551212" : "#181d28",
        emissiveIntensity: 0.55,
        roughness: 0.48,
      })
    : M_DARK_SLATE;

  const kTex = kioskTexture(fx.kioskMode);
  const kMat = kTex
    ? mat(`kmat:${fx.kioskMode}`, {
        map: kTex,
        emissive: fx.kioskMode === "alert" ? "#661414" : "#162436",
        emissiveIntensity: 0.6,
        roughness: 0.42,
      })
    : M_NAVY;

  const tTex = ticketTexture();
  const tMat = tTex ? mat("tmat:gold", {map: tTex, roughness: 0.36, metalness: 0.25}) : M_GOLD_BOWL;

  const cTex = cashTexture();
  const cMat = cTex ? mat("cmat:refund", {map: cTex, roughness: 0.62, metalness: 0.05}) : M_SOFA;

  const steamLift = (offset: number) => ((f * 0.014 + offset) % 1) * 0.32;

  return (
    <group>
      {/* Subtle VIP Carpet Runner across center floor (y = 0.008 clear above plinth y=0) */}
      <mesh geometry={BOX} material={M_CRIMSON} position={[0, 0.008, 0.35]} scale={[1.65, 0.016, 4.1]} receiveShadow />
      <mesh geometry={BOX} material={M_BRASS} position={[-0.84, 0.01, 0.35]} scale={[0.04, 0.018, 4.12]} receiveShadow />
      <mesh geometry={BOX} material={M_BRASS} position={[0.84, 0.01, 0.35]} scale={[0.04, 0.018, 4.12]} receiveShadow />

      {/* Rear Feature Architectural Wall (z = -2.42) */}
      <mesh geometry={BOX} material={M_WALL} position={[0, 1.8, -2.42]} scale={[5.92, 3.6, 0.22]} receiveShadow />
      {[-2.2, -1.1, 0, 1.1, 2.2].map((x) => (
        <mesh key={x} geometry={BOX} material={M_PANEL} position={[x, 1.75, -2.29]} scale={[0.92, 3.3, 0.04]} receiveShadow />
      ))}
      <mesh geometry={BOX} material={M_BRASS} position={[0, 0.08, -2.27]} scale={[5.92, 0.14, 0.06]} />

      {/* Giant Split-Flap Departure Board (z = -2.24) */}
      <group position={BOARD_POS}>
        <mesh geometry={BOX} material={M_DARK_SLATE} position={[0, 0, -0.04]} scale={[3.36, 1.28, 0.08]} castShadow />
        <mesh geometry={BOX} material={M_BRASS} position={[0, 0, -0.015]} scale={[3.28, 1.20, 0.035]} />
        <mesh geometry={PLANE} material={bMat} position={[0, 0, 0.012]} scale={[3.18, 1.12, 1]} />
      </group>

      {/* Brass Velvet Rope Stanchions flanking the rear feature wall */}
      {[-2.35, -1.55, 1.55, 2.35].map((x) => (
        <group key={x} position={[x, 0, -1.85]}>
          <mesh geometry={CYL} material={M_BRASS} position={[0, 0.025, 0]} scale={[0.14, 0.05, 0.14]} castShadow />
          <mesh geometry={CYL} material={M_BRASS} position={[0, 0.46, 0]} scale={[0.03, 0.88, 0.03]} castShadow />
          <mesh geometry={SPH} material={M_BRASS} position={[0, 0.93, 0]} scale={[0.055, 0.055, 0.055]} />
        </group>
      ))}
      <mesh geometry={CYL} material={M_CRIMSON} position={[-1.95, 0.72, -1.85]} rotation={[0, 0, Math.PI / 2]} scale={[0.026, 0.78, 0.026]} />
      <mesh geometry={CYL} material={M_CRIMSON} position={[1.95, 0.72, -1.85]} rotation={[0, 0, Math.PI / 2]} scale={[0.026, 0.78, 0.026]} />

      {/* LEFT ZONE: Warm Tungsten-Lit Luxury VIP Buffet Counter */}
      <group position={BUFFET_POS}>
        <mesh geometry={BOX} material={M_WOOD} position={[0, 0.41, 0]} scale={[1.44, 0.82, 0.80]} castShadow receiveShadow />
        <mesh geometry={BOX} material={M_MARBLE} position={[0, 0.85, 0]} scale={[1.52, 0.06, 0.88]} castShadow receiveShadow />
        <mesh geometry={BOX} material={M_BRASS} position={[0, 0.805, 0]} scale={[1.54, 0.024, 0.90]} />

        {/* Steaming Gold Noodle Bowls */}
        {[-0.44, 0.02].map((bx, idx) => (
          <group key={idx} position={[bx, 0.88, 0.04]}>
            <mesh geometry={CYL} material={M_GOLD_BOWL} position={[0, 0.07, 0]} scale={[0.18, 0.14, 0.18]} castShadow />
            <mesh geometry={CYL} material={M_NOODLE} position={[0, 0.135, 0]} scale={[0.15, 0.03, 0.15]} />
            {/* Animated warm steam puffs */}
            <mesh geometry={SPH} material={M_STEAM} position={[0, 0.22 + steamLift(idx * 0.45), 0]} scale={[0.06, 0.05, 0.06]} />
            <mesh geometry={SPH} material={M_STEAM} position={[0.05, 0.28 + steamLift(idx * 0.45 + 0.35), -0.02]} scale={[0.045, 0.04, 0.045]} />
          </group>
        ))}

        {/* Luxury Cloche Dome + Drink Dispenser on right end of buffet */}
        <group position={[0.48, 0.88, -0.04]}>
          <mesh geometry={CYL} material={M_BRASS} position={[0, 0.02, 0]} scale={[0.19, 0.04, 0.19]} />
          <mesh geometry={SPH} material={M_GOLD_BOWL} position={[0, 0.09, 0]} scale={[0.16, 0.12, 0.16]} castShadow />
          <mesh geometry={SPH} material={M_BRASS} position={[0, 0.21, 0]} scale={[0.03, 0.03, 0.03]} />
        </group>

        {/* Warm Brass Buffet Pendant Lamp overhead */}
        <group position={[0, 2.55, 0]}>
          <mesh geometry={CYL} material={M_BRASS} position={[0, 0.35, 0]} scale={[0.015, 0.7, 0.015]} />
          <mesh geometry={CYL} material={M_BRASS} position={[0, 0, 0]} scale={[0.24, 0.14, 0.24]} />
          <mesh geometry={SPH} material={M_LAMP_GLOW} position={[0, -0.07, 0]} scale={[0.08, 0.06, 0.08]} />
        </group>
      </group>

      {/* FRONT-LEFT ZONE: Plush Emerald-Teal Velvet VIP Sofa */}
      <group position={SOFA_POS}>
        <mesh geometry={BOX} material={M_SOFA} position={[0, 0.24, 0]} scale={[1.36, 0.36, 0.78]} castShadow receiveShadow />
        <mesh geometry={BOX} material={M_SOFA_CUSH} position={[-0.31, 0.45, 0.04]} scale={[0.60, 0.12, 0.64]} castShadow />
        <mesh geometry={BOX} material={M_SOFA_CUSH} position={[0.31, 0.45, 0.04]} scale={[0.60, 0.12, 0.64]} castShadow />
        <mesh geometry={BOX} material={M_SOFA} position={[0, 0.62, -0.32]} scale={[1.36, 0.46, 0.18]} castShadow />
        <mesh geometry={BOX} material={M_SOFA} position={[-0.64, 0.46, 0]} scale={[0.16, 0.34, 0.78]} castShadow />
        <mesh geometry={BOX} material={M_SOFA} position={[0.64, 0.46, 0]} scale={[0.16, 0.34, 0.78]} castShadow />
        {[-0.58, 0.58].map((lx) =>
          [-0.3, 0.3].map((lz) => (
            <mesh key={`${lx}:${lz}`} geometry={CYL} material={M_BRASS} position={[lx, 0.05, lz]} scale={[0.03, 0.10, 0.03]} />
          )),
        )}
      </group>

      {/* RIGHT ZONE: Airline VIP Check-In Desk & Glowing Monitor */}
      <group position={KIOSK_POS}>
        <mesh geometry={BOX} material={M_NAVY} position={[0, 0.43, 0]} scale={[1.36, 0.86, 0.72]} castShadow receiveShadow />
        <mesh geometry={BOX} material={M_MARBLE} position={[0, 0.88, 0]} scale={[1.44, 0.06, 0.80]} castShadow receiveShadow />
        <mesh geometry={BOX} material={M_BRASS} position={[0, 0.835, 0]} scale={[1.46, 0.024, 0.82]} />
        <mesh geometry={BOX} material={M_CRIMSON} position={[0, 0.44, 0.37]} scale={[1.18, 0.12, 0.025]} />

        {/* Angled Check-in Monitor displaying dynamic status / RED ALERT */}
        <group position={[-0.22, 1.18, -0.05]} rotation={[-0.12, -0.22, 0]}>
          <mesh geometry={BOX} material={M_DARK_SLATE} position={[0, 0, -0.03]} scale={[0.74, 0.48, 0.05]} castShadow />
          <mesh geometry={PLANE} material={kMat} position={[0, 0, 0.006]} scale={[0.68, 0.42, 1]} />
          <mesh geometry={CYL} material={M_BRASS} position={[0, -0.26, -0.02]} scale={[0.04, 0.16, 0.04]} />
        </group>

        {/* Boarding Pass Scanner Pad */}
        <mesh geometry={BOX} material={M_DARK_SLATE} position={[0.42, 0.93, 0.12]} scale={[0.28, 0.04, 0.22]} />
        <mesh geometry={BOX} material={M_LAMP_GLOW} position={[0.42, 0.955, 0.12]} scale={[0.20, 0.01, 0.14]} />
      </group>

      {/* Gleaming 3D Gold First-Class Boarding Pass (floating near Zhang's hand) */}
      {fx.heldTicket && (
        <group position={fx.heldTicket} rotation={[0.08, 0.25 + 0.18 * Math.sin(f * 0.08), -0.08]}>
          <mesh geometry={BOX} material={M_GOLD_BOWL} position={[0, 0, -0.014]} scale={[0.46, 0.24, 0.02]} castShadow />
          <mesh geometry={PLANE} material={tMat} position={[0, 0, 0.005]} scale={[0.44, 0.22, 1]} />
        </group>
      )}

      {/* 100% Cash Refund Stack (on settle beat) */}
      {fx.refundCash && (
        <group position={fx.refundCash} rotation={[0.12, -0.15, 0.04]}>
          <mesh geometry={BOX} material={M_SOFA} position={[0, 0, -0.035]} scale={[0.42, 0.24, 0.07]} castShadow />
          <mesh geometry={PLANE} material={cMat} position={[0, 0, 0.008]} scale={[0.40, 0.22, 1]} />
        </group>
      )}
    </group>
  );
};

/** Animated 3D visual props rendered inside <CutawayStage> during cutaway_loophole (f1169-f1467). */
export const CutawayLoopholeProps: React.FC<{stage: number; f: number}> = ({stage, f}) => {
  const tTex = ticketTexture();
  const tMat = tTex ? mat("tmat:gold", {map: tTex, roughness: 0.36, metalness: 0.25}) : M_GOLD_BOWL;
  const spin = f * 0.05;
  return (
    <group>
      {/* Left: 1 Gold Ticket */}
      <group position={[-0.64, -0.04, 0]} rotation={[0.05, Math.sin(spin) * 0.28, 0.04]} scale={stage >= 0 ? 1.0 : 0.01}>
        <mesh geometry={BOX} material={M_GOLD_BOWL} position={[0, 0, -0.02]} scale={[0.52, 0.28, 0.03]} />
        <mesh geometry={PLANE} material={tMat} position={[0, 0, 0.006]} scale={[0.50, 0.26, 1]} />
      </group>

      {/* Center: Free VIP Gold Noodle Bowl & Cloche */}
      <group position={[0, -0.08, 0.04]} scale={stage >= 1 ? 1.05 : 0.01}>
        <mesh geometry={CYL} material={M_GOLD_BOWL} position={[0, 0, 0]} scale={[0.24, 0.18, 0.24]} />
        <mesh geometry={CYL} material={M_NOODLE} position={[0, 0.09, 0]} scale={[0.20, 0.04, 0.20]} />
        <mesh geometry={SPH} material={M_LAMP_GLOW} position={[0, 0.22 + 0.04 * Math.sin(f * 0.16), 0]} scale={[0.05, 0.05, 0.05]} />
      </group>

      {/* Right: +1 Day Reschedule Loop Ring */}
      <group position={[0.64, -0.02, 0]} rotation={[0, 0, -spin * 1.4]} scale={stage >= 2 ? 1.0 : 0.01}>
        <mesh geometry={TORUS} material={stage >= 3 ? M_SOFA_CUSH : M_CRIMSON} />
        <mesh geometry={BOX} material={M_BRASS} position={[0.18, 0, 0.02]} scale={[0.09, 0.09, 0.04]} />
        <mesh geometry={BOX} material={M_BRASS} position={[-0.18, 0, 0.02]} scale={[0.09, 0.09, 0.04]} />
      </group>
    </group>
  );
};
