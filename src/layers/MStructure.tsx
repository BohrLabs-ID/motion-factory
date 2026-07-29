import React from 'react';
import {tokens} from '../transitionTokens';

// A constant-width ribbon "M" authored as a single 5-point zigzag
// centerline, stroked with round joins/caps — this is a hand-built
// approximation of the reference logomark's silhouette (no vector
// source exists to trace), not a pixel-identical copy.
export const M_VIEWBOX = '0 0 480 400';
export const M_VIEWBOX_WIDTH = 480;
export const M_VIEWBOX_HEIGHT = 400;
export const M_PATH = 'M70,350 L70,80 L240,290 L410,80 L410,350';
// Exact geometric length of M_PATH (four straight segments: 270, sqrt(170^2+210^2)
// twice, 270) — hardcoded so the draw-on animation is a pure function of
// frame/time, with no DOM measurement (getTotalLength) required.
export const M_PATH_LENGTH = 1080.37;
export const M_FILL_STROKE_WIDTH = 70;
const M_RIM_STROKE_WIDTH = 78;
const M_CUTOUT_STROKE_WIDTH = 62;
export const MASK_SLICES = 12;

const VB_WIDTH = M_VIEWBOX_WIDTH;
const VB_HEIGHT = M_VIEWBOX_HEIGHT;

export const MStructure: React.FC<{
  dashOffset: number;
  outlineFilter: string;
  shadowOpacity: number;
  maskBarHeights: number[];
}> = ({dashOffset, outlineFilter, shadowOpacity, maskBarHeights}) => {
  const sliceWidth = VB_WIDTH / MASK_SLICES;

  return (
    <svg
      viewBox={M_VIEWBOX}
      style={{
        position: 'absolute',
        left: '50%',
        top: '38%',
        transform: 'translate(-50%, -50%)',
        width: 640,
        height: 533,
        overflow: 'visible',
      }}
    >
      <defs>
        <linearGradient id="mFillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={tokens.mMint} />
          <stop offset="35%" stopColor={tokens.mCyan} />
          <stop offset="50%" stopColor={tokens.mHighlight} />
          <stop offset="65%" stopColor={tokens.mCyan} />
          <stop offset="100%" stopColor={tokens.mBlue} />
        </linearGradient>
        <mask id="mFillMask" maskUnits="userSpaceOnUse" x={0} y={0} width={VB_WIDTH} height={VB_HEIGHT}>
          {maskBarHeights.map((height, i) => (
            <rect key={i} x={i * sliceWidth} y={VB_HEIGHT - height} width={sliceWidth + 0.5} height={height} fill="#FFFFFF" />
          ))}
        </mask>
      </defs>

      {/* Ribbon fold-shadow wedge at the center dip, sits behind everything */}
      <path d="M198,250 L240,222 L282,250 L240,300 Z" fill={tokens.mShadow} opacity={shadowOpacity} />

      {/* Wireframe/rim outline: a bright wide rim with a black cutout on
          top of it, leaving only the outer edge visible as a glowing
          "hollow tube" trace of the ribbon silhouette. */}
      <g style={{filter: outlineFilter}}>
        <path
          d={M_PATH}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={M_RIM_STROKE_WIDTH}
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray={`${M_PATH_LENGTH} ${M_PATH_LENGTH * 4}`}
          strokeDashoffset={dashOffset}
          style={{filter: `drop-shadow(0 0 10px #FFFFFF) drop-shadow(0 0 26px ${tokens.mCyan})`}}
        />
        <path
          d={M_PATH}
          fill="none"
          stroke={tokens.colorBg}
          strokeWidth={M_CUTOUT_STROKE_WIDTH}
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray={`${M_PATH_LENGTH} ${M_PATH_LENGTH * 4}`}
          strokeDashoffset={dashOffset}
        />
      </g>

      {/* Filled glass/gradient ribbon, scanned in via the mask above; its
          70px width sits inside the 78px rim, leaving a persistent ~4px
          glow edge around the finished mark. */}
      <g mask="url(#mFillMask)">
        <path
          d={M_PATH}
          fill="none"
          stroke="url(#mFillGradient)"
          strokeWidth={M_FILL_STROKE_WIDTH}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
