import React from 'react';
import {CX, CY, tokens} from '../playMarkTokens';

export type SeedRefs = {
  seed: (el: HTMLDivElement | null) => void;
  setPulseRef: (i: number) => (el: HTMLDivElement | null) => void;
};

// Two pulse rings emitted by the seed's breaths during Beat 1.
export const PULSE_COUNT = 2;

const centered = (extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: CX,
  top: CY,
  transform: 'translate(-50%, -50%)',
  ...extra,
});

// A · Seed dot — single glowing point, the origin of all energy.
// B · Pulse rings — thin expanding circles radiating from the seed.
export const SeedAndPulses: React.FC<{refs: SeedRefs}> = ({refs}) => (
  <>
    {Array.from({length: PULSE_COUNT}).map((_, i) => (
      <div
        key={i}
        ref={refs.setPulseRef(i)}
        style={centered({
          width: 90,
          height: 90,
          borderRadius: '50%',
          border: `2px solid ${tokens.white}`,
          boxShadow: `0 0 14px ${tokens.white}`,
          opacity: 0,
        })}
      />
    ))}
    <div
      ref={refs.seed}
      style={centered({
        width: 18,
        height: 18,
        borderRadius: '50%',
        background: tokens.white,
        boxShadow: `0 0 18px 4px ${tokens.white}, 0 0 40px 10px rgba(79,214,160,0.5)`,
        opacity: 0,
      })}
    />
  </>
);
