import React from 'react';
import {AbsoluteFill} from 'remotion';
import {tokens} from '../playMarkTokens';

// Static deep-navy diagonal gradient with a barely-there vignette so lit
// objects pop (brief · Stage & feel).
export const PlayBackground: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(135deg, ${tokens.bgTopLeft} 0%, ${tokens.bgBottomRight} 100%)`,
    }}
  >
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.28) 100%)',
      }}
    />
  </AbsoluteFill>
);
