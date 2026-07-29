import React, {forwardRef} from 'react';
import {AbsoluteFill} from 'remotion';

// Faint dotted circuit/graph texture. Opacity is driven imperatively by the
// master GSAP timeline in XCompanyReveal.tsx (fades in during the build
// phase, out again once the camera reaches front-on).
export const GridPlane = forwardRef<HTMLDivElement>((_props, ref) => {
  return (
    <AbsoluteFill ref={ref} style={{opacity: 0}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080">
        <defs>
          <pattern id="dotGrid" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.2" fill="#5FD9FF" opacity="0.55" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#dotGrid)" />
      </svg>
    </AbsoluteFill>
  );
});

GridPlane.displayName = 'GridPlane';
