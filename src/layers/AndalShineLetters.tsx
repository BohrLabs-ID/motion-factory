import React from 'react';
import {CX, CY} from '../playMarkTokens';
import {tokens} from '../andalShineTokens';

// Display geometry — andal.svg's native viewBox is 424x121; scaled up to
// display size while preserving aspect ratio exactly (no distortion).
const VB_W = 424;
const VB_H = 121;
export const DISPLAY_W = 760;
export const DISPLAY_H = (DISPLAY_W * VB_H) / VB_W; // ~216.75

export const LETTER_COUNT = 5;

// The five glyph paths, copied verbatim from logo/andal.svg (viewBox 0 0 424 121).
const LETTER_PATHS = [
  'M44.0953 75.5697C32.7209 75.5697 24.9302 76.8162 20.5674 79.465C16.2046 82.1139 14.0233 86.4766 14.0233 92.7092C14.0233 102.681 21.0349 108.914 32.2535 108.914C47.8349 108.914 57.9628 96.9162 57.9628 78.6859V75.5697H44.0953ZM71.8302 97.2278C71.8302 108.291 82.2697 107.356 82.2697 107.356V118.107C82.2697 118.107 74.3232 119.042 68.8697 114.679C63.8837 110.784 60.9232 105.019 60.9232 105.019C54.5349 115.458 42.3814 120.6 28.5139 120.6C11.0628 120.6 0 110.005 0 93.6441C0 74.479 12.9326 64.6627 38.3302 64.6627H57.9628V63.2604C57.9628 50.3278 50.6395 43.0046 35.2139 43.0046C28.0465 43.0046 18.8535 48.4581 19.1651 57.8069L6.23256 58.1185C6.54418 36.1488 26.3325 31.1627 35.5256 31.1627C59.5209 31.1627 71.986 43.7836 71.986 69.8046C71.986 69.8046 71.6744 86.3208 71.8302 97.2278Z',
  'M172.062 92.865C172.374 107.2 172.53 117.951 172.53 117.951L158.195 118.107C158.195 118.107 158.506 120.288 158.039 94.8906C157.727 80.0883 157.727 67.4674 157.727 67.4674C157.727 51.2627 151.339 43.3162 138.874 43.3162C123.76 43.3162 114.411 53.5999 114.411 70.272V118.418H100.388C100.388 118.418 100.388 83.5162 100.388 58.4301C100.388 46.4325 91.6621 47.5232 91.6621 47.5232V33.1883C91.6621 33.1883 100.855 33.1883 105.997 38.7976C110.516 43.7836 110.671 49.3929 110.671 49.3929C113.788 38.9534 126.876 31.1627 140.588 31.1627C160.064 31.1627 171.75 43.472 171.75 66.9999C171.75 66.9999 171.75 69.8046 172.062 92.865Z',
  'M255.701 46.1209V0H269.725C269.725 0 270.036 61.7023 270.036 94.4232C270.036 105.953 270.036 117.951 270.036 117.951L257.26 118.107L257.415 106.265C251.65 116.393 240.899 120.6 228.434 120.6C218.15 120.6 209.736 116.549 203.192 108.291C196.804 100.033 193.532 89.2814 193.532 75.8814C193.532 62.4814 196.804 51.7302 203.192 43.4721C209.736 35.2139 218.15 31.1628 228.434 31.1628C240.899 31.1628 249.936 35.993 255.701 46.1209ZM208.022 75.8814C208.022 96.4488 216.904 108.914 231.862 108.914C246.664 108.914 255.701 96.4488 255.701 75.8814C255.701 55.3139 246.664 42.8488 231.862 42.8488C216.904 42.8488 208.022 55.3139 208.022 75.8814Z',
  'M337.311 75.5697C325.937 75.5697 318.146 76.8162 313.783 79.465C309.42 82.1139 307.239 86.4766 307.239 92.7092C307.239 102.681 314.251 108.914 325.469 108.914C341.051 108.914 351.179 96.9162 351.179 78.6859V75.5697H337.311ZM365.046 97.2278C365.046 108.291 375.486 107.356 375.486 107.356V118.107C375.486 118.107 367.539 119.042 362.086 114.679C357.1 110.784 354.139 105.019 354.139 105.019C347.751 115.458 335.597 120.6 321.73 120.6C304.279 120.6 293.216 110.005 293.216 93.6441C293.216 74.479 306.148 64.6627 331.546 64.6627H351.179V63.2604C351.179 50.3278 343.855 43.0046 328.43 43.0046C321.262 43.0046 312.069 48.4581 312.381 57.8069L299.448 58.1185C299.76 36.1488 319.548 31.1627 328.741 31.1627C352.737 31.1627 365.202 43.7836 365.202 69.8046C365.202 69.8046 364.89 86.3208 365.046 97.2278Z',
  'M394.071 0H408.095C408.095 0 408.562 61.8581 408.562 95.2023C408.562 106.265 423.209 106.109 423.209 106.109L423.053 118.73C423.053 118.73 407.783 119.198 399.681 107.823C395.785 102.526 394.071 96.6046 394.071 88.8139C394.071 53.7558 394.071 0 394.071 0Z',
];

export type ShineRefs = {
  wordmarkGroup: (el: HTMLDivElement | null) => void;
  glow: (el: HTMLDivElement | null) => void;
  setLetterRef: (i: number) => (el: SVGGElement | null) => void;
  shineRect: (el: SVGRectElement | null) => void;
};

// Centered box — position via left/top/width/height (no CSS transform) so
// GSAP owns the transform exclusively and scale anchors on the true centre.
const centeredBox = (w: number, h: number, extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: CX - w / 2,
  top: CY - h / 2,
  width: w,
  height: h,
  ...extra,
});

// F · Andal wordmark — five independent letter groups drop into place,
// then a masked specular streak sweeps across the finished glyphs.
// G · Soft glow bubble that blooms in behind the mark on landing.
export const AndalShineLetters: React.FC<{refs: ShineRefs}> = ({refs}) => (
  <>
    <div
      ref={refs.glow}
      style={centeredBox(980, 360, {
        borderRadius: '50%',
        background:
          'radial-gradient(ellipse at center, rgba(79,214,160,0.45) 0%, rgba(42,127,255,0.18) 45%, rgba(42,127,255,0) 70%)',
        opacity: 0,
        transform: 'scale(0.6)',
      })}
    />

    <div ref={refs.wordmarkGroup} style={centeredBox(DISPLAY_W, DISPLAY_H)}>
      <svg width={DISPLAY_W} height={DISPLAY_H} viewBox={`0 0 ${VB_W} ${VB_H}`} style={{overflow: 'visible'}}>
        <defs>
          <linearGradient id="andalShineGrad" x1="0" y1="1" x2="1" y2="0.15">
            <stop offset="0%" stopColor={tokens.logoTeal} />
            <stop offset="100%" stopColor={tokens.logoBlue} />
          </linearGradient>

          {/* White streak — the "glass" cross-section of the shine sweep. */}
          <linearGradient id="andalShineStreak" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="25%" stopColor="white" stopOpacity="0" />
            <stop offset="42%" stopColor="white" stopOpacity="0.55" />
            <stop offset="50%" stopColor="white" stopOpacity="1" />
            <stop offset="58%" stopColor="white" stopOpacity="0.55" />
            <stop offset="75%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* Confines the shine streak to the letterforms themselves. */}
          <mask id="andalShineMask">
            <rect x="0" y="0" width={VB_W} height={VB_H} fill="black" />
            <g fill="white">
              {LETTER_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </mask>
        </defs>

        {/* Each letter is its own group so it can drop into place independently. */}
        <g style={{filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.5))'}}>
          {LETTER_PATHS.map((d, i) => (
            <g key={i} ref={refs.setLetterRef(i)} fill="url(#andalShineGrad)" style={{opacity: 0}}>
              <path d={d} />
            </g>
          ))}
        </g>

        {/* Specular highlight, masked to the glyphs, blended additively. */}
        <g mask="url(#andalShineMask)" style={{mixBlendMode: 'screen'}}>
          <rect
            ref={refs.shineRect}
            x={-460}
            y={-300}
            width={340}
            height={750}
            fill="url(#andalShineStreak)"
            transform={`rotate(-18 ${VB_W / 2} ${VB_H / 2})`}
          />
        </g>
      </svg>
    </div>
  </>
);
