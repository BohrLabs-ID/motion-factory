// Design tokens from prompt-sample-5-samsung-wordmark-ignition.md.
export const tokens = {
  // Background: clean off-white with a faint blueprint grid.
  bg: '#f5f6f8',
  gridLine: '#d8dee8',

  // Palette of ink — blue from the first stroke (dots, trace, flood).
  trace: '#1428A0', // Samsung signature blue trace line
  flood: '#1428A0', // Samsung signature blue flood fill
  igniteFrom: '#1428A0', // Samsung signature blue (gradient start)
  igniteTo: '#0a1a5c', // deep blue (gradient end)
  sheen: '#ffffff',
  glow: '#3b5bdb',

  fontFamily: '"Helvetica Neue", "Arial", sans-serif',

  // Stock GSAP eases approximating the brief's named eases.
  easeInOut: 'power1.inOut', // contour trace travel
  easeOut: 'power1.out', // ink flood
  easeOutBack: 'back.out(1.7)', // kerning snap overshoot
  easeOutQuad: 'power1.out',
  easeInQuad: 'power1.in',
} as const;

// Stage geometry — design space is 1920x1080; center of frame.
export const CX = 960;
export const CY = 540;

// The wordmark SVG's own coordinate space mirrors the source logo/samsung.svg
// (viewBox 0 0 120 32); it is scaled up 10x and centered on the canvas.
export const GLYPH_SCALE = 10;
export const GLYPH_VIEWBOX_W = 120;
export const GLYPH_VIEWBOX_H = 32;

// Full wordmark bounding box, in glyph-space units (design source: samsung.svg).
export const WORDMARK_BBOX = {minX: 8, minY: 8, maxX: 112.004, maxY: 24};

export type LetterDatum = {
  letter: string;
  d: string;
  bbox: {minX: number; minY: number; maxX: number; maxY: number};
  length: number;
  // three sample points along the contour (glyph-space), used for the
  // construction-node pulses consumed by the tracing stroke.
  nodes: [number, number][];
};

// Per-letter path data, extracted from logo/samsung.svg's single compound
// path (split at its 7 subpath boundaries, ordered left-to-right S·A·M·S·U·N·G).
export const LETTERS: LetterDatum[] = [
  {
    letter: 'S',
    d: 'M8 19.651 V18.511 H11.994 V19.961 A1.334 1.334 0 0 0 13.488 21.307 A1.3 1.3 0 0 0 14.932 20.3 A1.833 1.833 0 0 0 14.906 19.187 C14.133 17.243 8.851 16.363 8.18 13.333 A5.347 5.347 0 0 1 8.155 11.313 C8.567 8.88 10.705 8 13.359 8 C15.472 8 18.384 8.492 18.384 11.754 V12.816 H14.674 V11.884 A1.275 1.275 0 0 0 13.282 10.537 A1.25 1.25 0 0 0 11.917 11.547 A2.021 2.021 0 0 0 11.943 12.324 C12.38 14.058 18.024 14.991 18.643 18.124 A6.943 6.943 0 0 1 18.668 20.584 C18.307 23.068 16.091 24 13.412 24 C10.6 24 8 22.99 8 19.651 Z',
    bbox: {minX: 8, minY: 8, maxX: 18.806, maxY: 24},
    length: 74.021,
    nodes: [[8.34, 18.511], [9.556, 8.976], [13.992, 14.041]],
  },
  {
    letter: 'A',
    d: 'M29.259 23.378 L27.249 9.553 L25.187 23.378 H21.168 L23.9 8.466 H30.523 L33.255 23.378 Z',
    bbox: {minX: 21.168, minY: 8.466, maxX: 33.255, maxY: 23.378},
    length: 72.907,
    nodes: [[29.049, 21.935], [25.546, 20.974], [26.349, 8.466]],
  },
  {
    letter: 'M',
    d: 'M49.049 23.378 L48.949 9.553 L46.369 23.378 H42.607 L40.055 9.553 L39.955 23.378 H36.242 L36.551 8.466 H42.607 L44.488 20.117 L46.369 8.466 H52.424 L52.759 23.378 Z',
    bbox: {minX: 36.242, minY: 8.466, maxX: 52.759, maxY: 23.378},
    length: 132.504,
    nodes: [[49.03, 20.728], [40.05, 10.22], [43.545, 14.274]],
  },
  {
    letter: 'S',
    d: 'M56.392 19.6 V18.46 H60.335 V19.884 A1.312 1.312 0 0 0 61.8 21.23 A1.286 1.286 0 0 0 63.243 20.246 A1.759 1.759 0 0 0 63.218 19.158 C62.47 17.243 57.239 16.358 56.57 13.333 A5.215 5.215 0 0 1 56.544 11.339 C56.959 8.932 59.1 8.052 61.7 8.052 C63.788 8.052 66.673 8.57 66.673 11.78 V12.816 H62.989 V11.91 A1.268 1.268 0 0 0 61.624 10.564 A1.2 1.2 0 0 0 60.284 11.548 A2.017 2.017 0 0 0 60.309 12.325 C60.721 14.059 66.309 14.966 66.932 18.072 A6.806 6.806 0 0 1 66.957 20.506 C66.596 22.992 64.406 23.898 61.757 23.898 C58.97 23.9 56.392 22.887 56.392 19.6 Z',
    bbox: {minX: 56.392, minY: 8.052, maxX: 67.095, maxY: 23.9},
    length: 73.241,
    nodes: [[56.717, 18.46], [57.935, 9.031], [62.338, 14.041]],
  },
  {
    letter: 'U',
    d: 'M70.513 20.145 A5.876 5.876 0 0 1 70.488 19.16 V8.44 H74.25 V19.495 A4.111 4.111 0 0 0 74.275 20.065 A1.468 1.468 0 0 0 77.11 20.065 A3.97 3.97 0 0 0 77.136 19.495 V8.44 H80.9 V19.158 C80.9 19.443 80.874 19.987 80.874 20.143 C80.617 22.943 78.426 23.843 75.695 23.843 S70.771 22.938 70.513 20.143 Z',
    bbox: {minX: 70.469, minY: 8.44, maxX: 80.9, maxY: 23.843},
    length: 72.284,
    nodes: [[70.488, 18.701], [74.25, 18.271], [80.9, 11.269]],
  },
  {
    letter: 'N',
    d: 'M92.236 23.223 L88.5 10.822 L88.706 23.222 H85.046 V8.466 H90.56 L94.06 20.479 L93.859 8.466 H97.544 V23.224 Z',
    bbox: {minX: 85.046, minY: 8.466, maxX: 97.544, maxY: 23.224},
    length: 97.561,
    nodes: [[91.673, 21.355], [85.046, 18.089], [93.984, 15.934]],
  },
  {
    letter: 'G',
    d: 'M101.487 19.989 A7.808 7.808 0 0 1 101.435 19 V12.712 C101.435 12.453 101.46 11.987 101.486 11.727 C101.821 8.932 104.063 8.052 106.717 8.052 C109.346 8.052 111.664 8.932 111.923 11.728 A7.185 7.185 0 0 1 111.948 12.713 V13.2 H108.186 V12.376 A3.1 3.1 0 0 0 108.135 11.806 A1.553 1.553 0 0 0 105.171 11.806 A3.088 3.088 0 0 0 105.12 12.506 V19.34 A4.17 4.17 0 0 0 105.146 19.91 A1.472 1.472 0 0 0 106.717 21 A1.406 1.406 0 0 0 108.237 19.913 A2.09 2.09 0 0 0 108.263 19.343 V17.165 H106.743 V14.99 H112 V19 A7.674 7.674 0 0 1 111.948 19.984 C111.691 22.702 109.348 23.66 106.717 23.66 S101.744 22.705 101.487 19.987 Z',
    bbox: {minX: 101.431, minY: 8.052, maxX: 112.004, maxY: 23.66},
    length: 76.229,
    nodes: [[101.435, 18.466], [109.24, 13.2], [106.832, 14.99]],
  },
];

// Node sample-fractions along each letter's traced length (for consumption timing).
export const NODE_FRACS = [0.02, 0.35, 0.68] as const;

// How far each letter sits from its final kerned position during Beats 1-3,
// in glyph-space units — the "loose" construction spacing. Outer letters
// travel furthest on the Beat 4 kerning snap.
export const LOOSE_GAP = 9;
export const looseOffset = (letterIndex: number): number => (letterIndex - 3) * LOOSE_GAP;

// Motion choreography beats (seconds). ~11s total.
export const beats = {
  // Beat 1 · The blueprint wakes
  birthStart: 0.0,
  birthEnd: 1.2,
  // Beat 2 · Letters trace themselves
  traceStart: 1.2,
  traceStagger: 0.25,
  traceDuration: 0.55,
  traceEnd: 3.4,
  // Beat 3 · Ink floods to full weight
  floodStart: 3.4,
  floodStagger: 0.18,
  floodDuration: 0.35,
  floodEnd: 5.0,
  // Beat 4 · Kerning snap
  kernStart: 5.0,
  kernDuration: 0.4,
  kernEnd: 6.2,
  // Beat 5 · Ignition — sheen & color
  igniteStart: 6.2,
  igniteEnd: 7.6,
  // Beat 6 · Resolve & hold
  resolveStart: 7.6,
  holdEnd: 11.0,
} as const;
