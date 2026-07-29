// Design tokens from prompt-M-company-logo-transition.md, Section 5.
export const tokens = {
  colorBg: '#000000',

  flashCore: '#FFFFFF',
  fringeRed: '#FF2B4D',
  fringeGreen: '#2BFF7A',
  fringeCyan: '#2BC8FF',
  rayAmber: '#FFB84D',

  mMint: '#3EE6A6',
  mCyan: '#2FC2D9',
  mBlue: '#2C6FE8',
  mShadow: '#1B3F8C',
  mHighlight: '#F2FEFF',

  wordmark: '#FFFFFF',
  fontFamily: '"Helvetica Neue", "Arial", sans-serif',

  // Cubic-bezier control points from the brief (Section 5), used directly
  // with Remotion's Easing.bezier() — no stock-ease approximation needed.
  easeIgnite: [0.16, 1, 0.3, 1], // easeOutExpo
  easeFlashDecay: [0.7, 0, 0.84, 0], // easeInExpo
  easeFillWipe: [0.65, 0, 0.35, 1], // easeInOutQuint
  easeSettle: [0.34, 1.56, 0.64, 1], // easeOutBack (slight overshoot)
} as const;

// Motion Timeline beats (seconds), from Section 7.
export const beats = {
  xHoldStart: 0.0,
  xHoldEnd: 3.6,
  cut: 3.6,
  igniteStart: 3.6,
  igniteEnd: 4.0,
  flashPeakEnd: 4.3,
  settleEnd: 5.3,
  fillStart: 5.3,
  fillEnd: 5.7,
  holdEnd: 11.45,
} as const;
