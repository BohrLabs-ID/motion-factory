import React from 'react';
import {BADGE_SIZE, IMPACT_X, IMPACT_Y, tokens} from '../sparkTokens';

// Mark geometry in a 200x200 viewBox (centroid parked near centre).
const TRI = '78,60 78,140 150,100';
const FLAP = '112,75 78,92 104,111';
const NOTCH = '78,60 112,75 78,92';

export type BadgeRefs = {
  badge: (el: HTMLDivElement | null) => void;
  mark: (el: HTMLDivElement | null) => void;
};

// D · Badge (white rounded-square) holding E · the blue folded-corner
// play-mark. The mark is nested so it rides the badge's idle breathing.
export const BadgeMark: React.FC<{refs: BadgeRefs}> = ({refs}) => (
  <div
    ref={refs.badge}
    style={{
      position: 'absolute',
      left: IMPACT_X,
      top: IMPACT_Y,
      width: BADGE_SIZE,
      height: BADGE_SIZE,
      borderRadius: 64,
      background: tokens.white,
      boxShadow: '0 26px 70px rgba(6,52,110,0.35)',
      transform: 'translate(-50%, -50%) scale(0.6)',
      opacity: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <div
      ref={refs.mark}
      style={{
        width: 168,
        height: 168,
        transform: 'scale(0.7)',
        opacity: 0,
      }}
    >
      <svg width={168} height={168} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
        <defs>
          <linearGradient id="sbMarkGrad" x1="0" y1="1" x2="0.7" y2="0">
            <stop offset="0%" stopColor={tokens.markBottom} />
            <stop offset="100%" stopColor={tokens.markTop} />
          </linearGradient>
        </defs>
        <polygon
          points={TRI}
          fill="url(#sbMarkGrad)"
          stroke="url(#sbMarkGrad)"
          strokeWidth={20}
          strokeLinejoin="round"
        />
        {/* Folded top-left corner: shadowed notch + lighter 3D flap. */}
        <polygon points={NOTCH} fill={tokens.foldNotch} />
        <polygon
          points={FLAP}
          fill={tokens.foldFlap}
          style={{filter: 'drop-shadow(-1px 2px 2px rgba(6,40,90,0.35))'}}
        />
      </svg>
    </div>
  </div>
);
