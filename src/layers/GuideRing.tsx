import React from 'react';
import {IMPACT_X, IMPACT_Y, tokens} from '../sparkTokens';

export const GUIDE_R = 176;
export const GUIDE_CIRC = 2 * Math.PI * GUIDE_R;

export type GuideRefs = {
  group: (el: HTMLDivElement | null) => void;
  circle: (el: SVGCircleElement | null) => void;
};

// C · Guide ring — a thin circle that scribes (stroke draw-on) around the
// core as the badge forms, then contracts and dissolves.
export const GuideRing: React.FC<{refs: GuideRefs}> = ({refs}) => (
  <div
    ref={refs.group}
    style={{
      position: 'absolute',
      left: IMPACT_X,
      top: IMPACT_Y,
      width: GUIDE_R * 2,
      height: GUIDE_R * 2,
      transform: 'translate(-50%, -50%)',
      opacity: 0,
    }}
  >
    <svg width={GUIDE_R * 2} height={GUIDE_R * 2} style={{overflow: 'visible'}}>
      <circle
        ref={refs.circle}
        cx={GUIDE_R}
        cy={GUIDE_R}
        r={GUIDE_R}
        fill="none"
        stroke={tokens.white}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={GUIDE_CIRC}
        strokeDashoffset={GUIDE_CIRC}
        transform={`rotate(-90 ${GUIDE_R} ${GUIDE_R})`}
        style={{opacity: 0.85}}
      />
    </svg>
  </div>
);
