import React from 'react';
import {AbsoluteFill} from 'remotion';
import {IMPACT_X, IMPACT_Y, tokens} from '../sparkTokens';

// Flat bright azure world with a barely-there radial lift under the impact
// point so the white badge reads with a touch of depth.
export const SparkBackground: React.FC<{flashRef: (el: HTMLDivElement | null) => void}> = ({flashRef}) => (
  <AbsoluteFill style={{backgroundColor: tokens.bgAzure}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${IMPACT_X}px ${IMPACT_Y}px, rgba(255,255,255,0.10) 0%, rgba(13,155,255,0) 40%)`,
      }}
    />
    {/* Impact flash — a white bloom on the burst frame. */}
    <div
      ref={flashRef}
      style={{
        position: 'absolute',
        left: IMPACT_X,
        top: IMPACT_Y,
        width: 360,
        height: 360,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 35%, rgba(255,255,255,0) 70%)',
        transform: 'translate(-50%, -50%) scale(0)',
        opacity: 0,
      }}
    />
  </AbsoluteFill>
);
