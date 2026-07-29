import React from 'react';
import {AbsoluteFill} from 'remotion';
import {tokens} from '../andalShineTokens';

// Deep radial studio backdrop — darker and more vignetted than
// PlayBackground so the specular shine sweep reads with high contrast.
export const AndalShineBackground: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(120% 120% at 50% 42%, ${tokens.bgBottom} 0%, ${tokens.bgTop} 100%)`,
    }}
  >
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 40%)',
      }}
    />
  </AbsoluteFill>
);
