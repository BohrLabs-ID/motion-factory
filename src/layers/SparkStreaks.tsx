import React from 'react';
import {IMPACT_X, IMPACT_Y, tokens} from '../sparkTokens';

const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export type StreakConfig = {
  angleDeg: number;
  dist: number; // radial travel
  length: number;
  stretch: number; // velocity streak
  curve: number; // slight rotation drift for a curved dash
  delay: number;
};

// B · ~10 spark-burst streaks on radial angles.
export const STREAKS: StreakConfig[] = (() => {
  const rng = mulberry32(0x5be1);
  const N = 10;
  return Array.from({length: N}).map((_, i) => {
    const angleDeg = (360 / N) * i + (rng() - 0.5) * 22;
    return {
      angleDeg,
      dist: 210 + rng() * 130,
      length: 26 + rng() * 26,
      stretch: 2.4 + rng() * 2.2,
      curve: (rng() - 0.5) * 24,
      delay: i * 0.012,
    };
  });
})();

export const SparkStreaks: React.FC<{
  setStreakRef: (i: number) => (el: HTMLDivElement | null) => void;
}> = ({setStreakRef}) => (
  <>
    {STREAKS.map((s, i) => (
      <div
        key={i}
        ref={setStreakRef(i)}
        style={{
          position: 'absolute',
          left: IMPACT_X,
          top: IMPACT_Y,
          width: s.length,
          height: 4,
          borderRadius: 2,
          background: `linear-gradient(90deg, rgba(255,255,255,0), ${tokens.white})`,
          boxShadow: `0 0 8px rgba(255,255,255,0.7)`,
          transform: `translate(-50%, -50%) rotate(${s.angleDeg}deg)`,
          opacity: 0,
        }}
      />
    ))}
  </>
);
