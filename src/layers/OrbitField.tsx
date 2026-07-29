import React from 'react';
import {CX, CY, tokens} from '../playMarkTokens';

// Orbit geometry (design px).
export const ORBIT_R = 240;
export const ORBIT_CIRCUMFERENCE = 2 * Math.PI * ORBIT_R; // ~1507.96

export const SPECK_COUNT = 20;

// Deterministic PRNG (mulberry32) so the scattered field is identical on
// every render pass — no runtime randomness under parallelized rendering.
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export type SpeckConfig = {x: number; y: number; size: number; delay: number};

export const SPECKS: SpeckConfig[] = (() => {
  const rng = mulberry32(0x51ec);
  return Array.from({length: SPECK_COUNT}).map(() => {
    const angle = rng() * Math.PI * 2;
    const radius = 90 + rng() * 250; // spread across the field
    return {
      x: CX + Math.cos(angle) * radius,
      y: CY + Math.sin(angle) * radius,
      size: 2 + rng() * 3,
      delay: rng() * 0.6, // staggered fade-in / twinkle offset
    };
  });
})();

export type OrbitRefs = {
  orbitDraw: (el: SVGCircleElement | null) => void;
  comet: (el: HTMLDivElement | null) => void;
  field: (el: HTMLDivElement | null) => void;
  setRingRef: (i: number) => (el: HTMLDivElement | null) => void;
  trackInner: (el: HTMLDivElement | null) => void;
  trackOuter: (el: HTMLDivElement | null) => void;
  sweep: (el: HTMLDivElement | null) => void;
  setSpeckRef: (i: number) => (el: HTMLDivElement | null) => void;
};

// Concentric bloom rings (radii, in px).
export const BLOOM_RINGS = [150, 320];

const centered = (extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: CX,
  top: CY,
  transform: 'translate(-50%, -50%)',
  ...extra,
});

const ringDiv = (r: number, style: React.CSSProperties): React.CSSProperties =>
  centered({width: r * 2, height: r * 2, borderRadius: '50%', ...style});

// C · Comet dot + dotted trail that *draws* the orbit's circumference.
// D · Orbital field: concentric rings + dotted rotating tracks + teal-green
//     radar sweep + scattered twinkling star-specks.
export const OrbitField: React.FC<{refs: OrbitRefs}> = ({refs}) => (
  <>
    {/* The orbit line, painted by the travelling comet (strokeDashoffset). */}
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{position: 'absolute', inset: 0, overflow: 'visible'}}
    >
      <circle
        ref={refs.orbitDraw}
        cx={CX}
        cy={CY}
        r={ORBIT_R}
        fill="none"
        stroke={tokens.white}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={ORBIT_CIRCUMFERENCE}
        strokeDashoffset={ORBIT_CIRCUMFERENCE}
        style={{filter: `drop-shadow(0 0 6px ${tokens.white})`, opacity: 0.85}}
      />
    </svg>

    {/* Comet arm: rotates about centre, carrying a bright dot at radius. */}
    <div ref={refs.comet} style={centered({width: 0, height: 0, opacity: 0})}>
      <div
        style={{
          position: 'absolute',
          left: ORBIT_R,
          top: 0,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: tokens.white,
          boxShadow: `0 0 16px 4px ${tokens.white}, 0 0 30px 8px ${tokens.accentGreen}`,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>

    {/* The field — collapses then bursts as one group in Beat 3. */}
    <div ref={refs.field} style={{position: 'absolute', inset: 0, opacity: 0}}>
      {/* teal-green radar sweep */}
      <div
        ref={refs.sweep}
        style={ringDiv(340, {
          background: `conic-gradient(from 0deg, ${tokens.accentGreen}66 0deg, rgba(79,214,160,0) 55deg, rgba(79,214,160,0) 360deg)`,
          opacity: 0.9,
        })}
      />

      {/* concentric bloom rings */}
      {BLOOM_RINGS.map((r, i) => (
        <div
          key={r}
          ref={refs.setRingRef(i)}
          style={ringDiv(r, {
            border: `1.5px solid rgba(255,255,255,0.55)`,
            boxShadow: `0 0 10px rgba(255,255,255,0.25)`,
            transform: 'translate(-50%, -50%) scale(0)',
          })}
        />
      ))}

      {/* dotted orbit tracks, rotating opposite directions (parallax) */}
      <div
        ref={refs.trackInner}
        style={ringDiv(190, {
          border: `2px dashed rgba(255,255,255,0.5)`,
          opacity: 0,
        })}
      />
      <div
        ref={refs.trackOuter}
        style={ringDiv(290, {
          border: `2px dotted rgba(79,214,160,0.6)`,
          opacity: 0,
        })}
      />

      {/* star-specks */}
      {SPECKS.map((s, i) => (
        <div
          key={i}
          ref={refs.setSpeckRef(i)}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: tokens.white,
            boxShadow: `0 0 6px ${tokens.white}`,
            transform: 'translate(-50%, -50%)',
            opacity: 0,
          }}
        />
      ))}
    </div>
  </>
);
