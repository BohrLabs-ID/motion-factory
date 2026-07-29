import React from 'react';
import {AbsoluteFill} from 'remotion';
import {tokens} from '../samsungWordmarkTokens';

// Clean off-white studio background. The blueprint/graph grid (A) is a
// separate ref'd layer so it can fade in for the construction beats and
// dissolve away once the kerning snaps (brief · Stage & feel, Beat 1, Beat 4).
export const SamsungBackground: React.FC<{gridRef: (el: HTMLDivElement | null) => void}> = ({
  gridRef,
}) => (
  <AbsoluteFill style={{background: tokens.bg}}>
    <div
      ref={gridRef}
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 0,
        backgroundImage: `linear-gradient(${tokens.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${tokens.gridLine} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }}
    />
  </AbsoluteFill>
);
