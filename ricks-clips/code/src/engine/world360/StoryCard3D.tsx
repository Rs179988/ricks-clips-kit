// v4.0 StoryCard3D — High-Craft Animated 3D Explanatory Motion Graphics (Replaces ugly generic dark SignBoards!).
// Draws crisp, rounded, storyboard-grade vector graphics onto Three.js CanvasTextures mounted on real 3D geometry:
//   - StampBadge3D: White tilted stamp with red border, bold text & green checkmark (PAID IN CASH, STILL NOT PAID!)
//   - LegalPaper3D: Real white/cream legal document with drawn scales icon, bold title & red amount (COURT ORDER $2,534, SEIZURE ORDER)
//   - CalendarCard3D: Real spiral-bound 3D calendar with metal rings, red top bar & BIG BOLD NUMBERS (1, 2, 5)
//   - BankCheque3D: Real Bank of America cheque with red/blue stripes, Pay to: Warren & yellow highlighted $5,772
//   - WoodenSign3D: Real warm wood-plank signpost with grain lines (FLORIDA 2011)
import React, { useMemo } from 'react';
import * as THREE from 'three';

function makeCanvasTex(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number,
  weight = '900'
): number {
  let sz = maxSize;
  ctx.font = `${weight} ${sz}px sans-serif`;
  while (ctx.measureText(text).width > maxWidth && sz > minSize) {
    sz -= 2;
    ctx.font = `${weight} ${sz}px sans-serif`;
  }
  return sz;
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  maxSize: number,
  minSize = 18,
  weight = '900'
) {
  fitFontSize(ctx, text, maxWidth, maxSize, minSize, weight);
  ctx.fillText(text, x, y, maxWidth);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/** 1. Tilted White & Red Stamp Badge (e.g., "PAID IN CASH ✓", "STILL NOT PAID!", "DOUBLE BHAR BAITHA!") */
export const StampBadge3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  line1: string;
  line2?: string;
  borderColor?: string;
  textColor?: string;
  showCheck?: boolean;
  scale?: number;
}> = ({
  position,
  rotation = [0, 0, -0.07],
  width = 1.35,
  height = 0.68,
  line1,
  line2,
  borderColor = '#dc2626',
  textColor = '#b91c1c',
  showCheck = false,
  scale = 1,
}) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(512, 256, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Crisp white rounded stamp card
        roundRect(ctx, 14, 14, w - 28, h - 28, 28);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = borderColor;
        ctx.stroke();

        // Inner thin dashed border
        roundRect(ctx, 28, 28, w - 56, h - 56, 18);
        ctx.lineWidth = 4;
        ctx.strokeStyle = borderColor;
        ctx.stroke();

        ctx.fillStyle = textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const maxTextW = w - (showCheck ? 156 : 92);
        const textX = showCheck ? (w - 36) / 2 : w / 2;
        if (line2) {
          drawFittedText(ctx, line1, textX, h * 0.36, maxTextW, 58, 22);
          drawFittedText(ctx, line2, textX, h * 0.68, maxTextW, 54, 20);
        } else {
          drawFittedText(ctx, line1, textX, h / 2, maxTextW, 64, 24);
        }

        if (showCheck) {
          ctx.fillStyle = '#16a34a';
          ctx.beginPath();
          ctx.arc(w - 58, h - 54, 34, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 9;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(w - 72, h - 54);
          ctx.lineTo(w - 61, h - 42);
          ctx.lineTo(w - 42, h - 66);
          ctx.stroke();
        }
      }),
    [line1, line2, borderColor, textColor, showCheck]
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.05]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** 2. Real Cream/White Legal Document with Drawn Scales Icon (COURT ORDER $2,534, SEIZURE ORDER, FORECLOSURE NOTICE) */
export const LegalPaper3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  title1: string;
  title2?: string;
  highlight?: string;
  variant?: 'court' | 'seizure' | 'foreclosure';
  scale?: number;
}> = ({
  position,
  rotation = [0, 0, 0],
  width = 1.0,
  height = 1.25,
  title1,
  title2,
  highlight,
  variant = 'court',
  scale = 1,
}) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(512, 640, (ctx, w, h) => {
        roundRect(ctx, 10, 10, w - 20, h - 20, 26);
        ctx.fillStyle = variant === 'court' ? '#fef9ee' : '#ffffff';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#cbd5e1';
        ctx.stroke();

        if (variant === 'foreclosure') {
          // Bank of America top logo bar
          ctx.fillStyle = '#1d4ed8';
          ctx.font = '900 38px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Bank of America', w * 0.44, 92);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(w * 0.74, 62, 78, 12);
          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(w * 0.74, 80, 78, 12);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(w * 0.74, 98, 78, 12);
        } else {
          // Drawn Scales of Justice Icon
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 9;
          ctx.beginPath();
          ctx.moveTo(w / 2, 62);
          ctx.lineTo(w / 2, 148);
          ctx.moveTo(w / 2 - 68, 86);
          ctx.lineTo(w / 2 + 68, 86);
          ctx.moveTo(w / 2 - 42, 148);
          ctx.lineTo(w / 2 + 42, 148);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(w / 2 - 64, 122, 22, 0, Math.PI);
          ctx.arc(w / 2 + 64, 122, 22, 0, Math.PI);
          ctx.stroke();
        }

        const maxDocW = w - 72;
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        drawFittedText(ctx, title1, w / 2, variant === 'foreclosure' ? 230 : 240, maxDocW, 66, 28);
        if (title2) {
          ctx.fillStyle = '#334155';
          drawFittedText(ctx, title2, w / 2, variant === 'foreclosure' ? 300 : 320, maxDocW, 44, 22, '800');
        }
        if (highlight) {
          if (variant === 'foreclosure') {
            roundRect(ctx, 44, 340, w - 88, 150, 18);
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 12;
            ctx.stroke();
            ctx.fillStyle = '#dc2626';
            drawFittedText(ctx, highlight, w / 2, 430, w - 116, 54, 24);
          } else {
            ctx.fillStyle = '#dc2626';
            drawFittedText(ctx, highlight, w / 2, 445, maxDocW, 92, 32);
          }
        }
        // Subtle document text lines at bottom
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(68, 520, w - 136, 12);
        ctx.fillRect(68, 554, w - 210, 12);
      }),
    [title1, title2, highlight, variant]
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.035]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** 3. Spiral-Bound 3D Calendar Card with BIG BOLD Number (Month 1, Month 2, Month 5) */
export const CalendarCard3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  monthNumber: string;
  scale?: number;
}> = ({ position, rotation = [0, 0, 0], monthNumber, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(256, 320, (ctx, w, h) => {
        roundRect(ctx, 8, 22, w - 16, h - 30, 22);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#cbd5e1';
        ctx.stroke();

        // Red header
        roundRect(ctx, 8, 22, w - 16, 76, 20);
        ctx.fillStyle = '#dc2626';
        ctx.fill();

        // Spiral rings
        ctx.fillStyle = '#94a3b8';
        [56, 104, 152, 200].forEach((rx) => {
          ctx.fillRect(rx - 7, 4, 14, 34);
        });

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = '800 34px sans-serif';
        ctx.fillText('MONTH', w / 2, 72);

        ctx.fillStyle = '#0f172a';
        drawFittedText(ctx, monthNumber, w / 2, 240, w - 44, 148, 48);
      }),
    [monthNumber]
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.56, 0.72, 0.08]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.044]}>
        <planeGeometry args={[0.56, 0.72]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** 4. Real Bank of America $5,772 Cheque with Yellow Amount Highlight */
export const BankCheque3D: React.FC<{
  position: [number, number, number];
  width?: number;
  height?: number;
  scale?: number;
}> = ({ position, width = 1.72, height = 0.78, scale = 1 }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(640, 290, (ctx, w, h) => {
        roundRect(ctx, 8, 8, w - 16, h - 16, 16);
        ctx.fillStyle = '#f8fafc';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#93c5fd';
        ctx.stroke();

        // Top stripe
        ctx.fillStyle = '#1d4ed8';
        ctx.font = '900 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Bank of America', 34, 62);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(320, 38, 56, 9);
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(320, 52, 56, 9);

        // Pay to: Warren
        ctx.fillStyle = '#475569';
        ctx.font = '700 26px sans-serif';
        ctx.fillText('Pay to:', 34, 154);
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 38px sans-serif';
        ctx.fillText('Warren', 132, 154);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(126, 168, 220, 4);

        // Bright Yellow Highlighted $5,772 Box
        roundRect(ctx, 376, 108, 226, 86, 12);
        ctx.fillStyle = '#fde047';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#ca8a04';
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.font = '900 56px sans-serif';
        ctx.fillText('$5,772', 489, 168);

        // Signature scribble line
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(410, 240);
        ctx.bezierCurveTo(450, 215, 480, 260, 560, 232);
        ctx.stroke();
      }),
    []
  );

  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.04]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.024]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** 5. Warm Wood-Plank "FLORIDA 2011" Signpost */
export const WoodenSign3D: React.FC<{
  position: [number, number, number];
  title: string;
  subtitle: string;
  width?: number;
  height?: number;
}> = ({ position, title, subtitle, width = 2.05, height = 1.1 }) => {
  const tex = useMemo(
    () =>
      makeCanvasTex(512, 280, (ctx, w, h) => {
        roundRect(ctx, 8, 8, w - 16, h - 16, 18);
        ctx.fillStyle = '#d97706';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#78350f';
        ctx.stroke();

        // Wood plank horizontal divider lines
        ctx.fillStyle = '#92400e';
        ctx.fillRect(14, h * 0.34, w - 28, 5);
        ctx.fillRect(14, h * 0.68, w - 28, 5);

        ctx.fillStyle = '#451a03';
        ctx.textAlign = 'center';
        drawFittedText(ctx, title, w / 2, h * 0.44, w - 64, 78, 28);
        drawFittedText(ctx, subtitle, w / 2, h * 0.80, w - 64, 84, 28);
      }),
    [title, subtitle]
  );

  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.12]} />
        <meshStandardMaterial color="#92400e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0.064]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};
