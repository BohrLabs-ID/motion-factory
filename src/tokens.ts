// Design tokens from prompt-X-company-logo-reveal.md, Section 5.
export const tokens = {
  colorBgCenter: '#0D2362',
  colorBgEdge: '#000D25',

  rimCyan: '#22D3EE',
  rimOrange: '#FF6A3D',
  rimBlue: '#3B6BFF',
  rimGreen: '#2DFFA0',

  glassBase: '#2FB8C4',
  glassHighlight: '#F2FEFF',
  glitchRed: '#FF3B5C',
  glitchCyan: '#4DF2FF',

  wordmark: '#6BE9F5',
  fontFamily: '"Helvetica Neue", "Arial", sans-serif',

  // Stock GSAP eases approximating the brief's cubic-bezier tokens
  // (GSAP core doesn't ship CustomEase for arbitrary cubic-beziers by default).
  easeSparkIn: 'expo.out', // ~ cubic-bezier(0.16, 1, 0.3, 1)
  easeCameraRotate: 'power3.inOut', // ~ cubic-bezier(0.65, 0, 0.35, 1)
  easeSettle: 'back.out(1.7)', // ~ cubic-bezier(0.34, 1.56, 0.64, 1)
} as const;

// Motion Timeline beats (seconds), from Section 7.
export const beats = {
  sparkStart: 0.0,
  sparkEnd: 0.8,
  buildStart: 0.8,
  buildEnd: 2.0,
  cameraStart: 2.0,
  cameraEnd: 4.0,
  glitchStart: 4.0,
  glitchEnd: 4.2,
  wordmarkStart: 4.2,
  wordmarkEnd: 4.7,
  holdEnd: 5.9,
} as const;
