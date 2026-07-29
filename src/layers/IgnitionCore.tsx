import React from 'react';
import {IMPACT_X, IMPACT_Y, tokens} from '../sparkTokens';

// A few faint specks that flick near the impact as anticipation.
export const SPECKS = [
  {dx: -34, dy: -18},
  {dx: 40, dy: 12},
  {dx: -10, dy: 30},
];

export type CoreRefs = {
  square: (el: HTMLDivElement | null) => void;
  ring: (el: HTMLDivElement | null) => void;
  setSpeckRef: (i: number) => (el: HTMLDivElement | null) => void;
};

const centered = (extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: IMPACT_X,
  top: IMPACT_Y,
  transform: 'translate(-50%, -50%)',
  ...extra,
});

// A · Ignition core — tiny square glyph + thin ring; the seed of the impact.
export const IgnitionCore: React.FC<{refs: CoreRefs}> = ({refs}) => (
  <>
    {SPECKS.map((s, i) => (
      <div
        key={i}
        ref={refs.setSpeckRef(i)}
        style={centered({
          left: IMPACT_X + s.dx,
          top: IMPACT_Y + s.dy,
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: tokens.white,
          boxShadow: `0 0 8px ${tokens.white}`,
          opacity: 0,
        })}
      />
    ))}
    <div
      ref={refs.ring}
      style={centered({
        width: 96,
        height: 96,
        borderRadius: '50%',
        border: `2px solid ${tokens.white}`,
        boxShadow: `0 0 14px rgba(255,255,255,0.7)`,
        transform: 'translate(-50%, -50%) scale(0.3)',
        opacity: 0,
      })}
    />
    <div
      ref={refs.square}
      style={centered({
        width: 26,
        height: 26,
        borderRadius: 6,
        background: tokens.white,
        boxShadow: `0 0 20px 4px ${tokens.white}`,
        transform: 'translate(-50%, -50%) rotate(45deg) scale(0)',
        opacity: 0,
      })}
    />
  </>
);
