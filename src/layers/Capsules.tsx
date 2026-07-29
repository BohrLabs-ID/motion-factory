import React from 'react';
import {CX, CY, tokens} from '../playMarkTokens';

export const CAPSULE_COUNT = 34;

const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export type CapsuleConfig = {
  scatterX: number; // burst target, offset from centre
  scatterY: number;
  angleDeg: number; // orientation == travel direction
  width: number;
  height: number;
  burstDelay: number; // ±spread so the shower staggers, never a single pop
  gatherDelay: number; // staggered convergence
  stretch: number; // velocity stretch (motion-blur) peak for fast ones
  wobble: number; // slight rotation wobble
  isStraggler: boolean; // orbits the forming mark, sucked in last
};

// Deterministic capsule field — raw matter born from the orbit's energy.
export const CAPSULES: CapsuleConfig[] = (() => {
  const rng = mulberry32(0x9a3c);
  return Array.from({length: CAPSULE_COUNT}).map((_, i) => {
    const angle = rng() * Math.PI * 2;
    // Predominantly vertical drift: bias the vertical reach over horizontal.
    const rx = 220 + rng() * 620;
    const ry = 260 + rng() * 260;
    const scatterX = Math.cos(angle) * rx;
    const scatterY = Math.sin(angle) * ry;
    const travelAngle = (Math.atan2(scatterY, scatterX) * 180) / Math.PI;
    const speed = Math.hypot(scatterX, scatterY);
    return {
      scatterX,
      scatterY,
      angleDeg: travelAngle,
      width: 14 + rng() * 32,
      height: 7 + rng() * 6,
      burstDelay: rng() * 0.5, // heavy ±0.4s-ish spread
      gatherDelay: rng() * 1.0,
      stretch: 1 + (speed / 900) * 3.2, // fast capsules elongate more
      wobble: (rng() - 0.5) * 40,
      isStraggler: i >= CAPSULE_COUNT - 4, // last four orbit and get absorbed last
    };
  });
})();

// E · Capsule particles — white rounded-rectangle "pills", varied sizes.
export const Capsules: React.FC<{
  setCapsuleRef: (i: number) => (el: HTMLDivElement | null) => void;
}> = ({setCapsuleRef}) => (
  <>
    {CAPSULES.map((c, i) => (
      <div
        key={i}
        ref={setCapsuleRef(i)}
        style={{
          position: 'absolute',
          left: CX,
          top: CY,
          width: c.width,
          height: c.height,
          borderRadius: c.height / 2,
          background: `linear-gradient(90deg, rgba(255,255,255,0.85), ${tokens.white})`,
          boxShadow: `0 0 8px rgba(255,255,255,0.6)`,
          transform: `translate(-50%, -50%) rotate(${c.angleDeg}deg) scale(0)`,
          opacity: 0,
        }}
      />
    ))}
  </>
);
