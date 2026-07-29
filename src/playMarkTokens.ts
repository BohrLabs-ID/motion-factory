// Design tokens from prompt-sample-3-play-mark-build.md.
export const tokens = {
  // Background: deep navy diagonal gradient + barely-there vignette.
  bgTopLeft: '#2a3352',
  bgBottomRight: '#141b30',

  // Palette of light.
  white: '#FFFFFF',
  logoTeal: '#3fe0c8', // gradient bottom-left
  logoBlue: '#2a7fff', // gradient right
  accentGreen: '#4fd6a0', // orbital-phase teal-green sweep/glow

  wordmark: '#dfe8ff',
  fontFamily: '"Helvetica Neue", "Arial", sans-serif',

  // Stock GSAP eases approximating the brief's named eases.
  // (GSAP Power tiers: power1=Quad, power2=Cubic.)
  easeOutQuad: 'power1.out', // pulse rings
  easeOutExpo: 'expo.out', // orbital-ring bloom
  easeInOutCubic: 'power2.inOut', // capsule travels
  easeOutBack: 'back.out(1.6)', // mark overshoot/settle
  easeInQuad: 'power1.in', // exits / fall-away
} as const;

// Stage geometry — design space is 1920x1080; center of frame.
export const CX = 960;
export const CY = 540;

// Motion choreography beats (seconds). ~16.5s total.
export const beats = {
  // Beat 1 · Birth
  birthStart: 0.0,
  birthEnd: 1.5,
  // Beat 2 · Orbit draws itself
  orbitDrawStart: 1.5,
  orbitBloom: 2.35, // comet closes loop, field blooms
  orbitDrawEnd: 2.6,
  // Beat 3 · Detonation
  detonateStart: 2.6,
  burstStart: 2.78, // after the 0.15s inward anticipation
  detonateEnd: 4.3,
  // Beat 4 · Gathering
  gatherStart: 4.3,
  markFormStart: 4.7,
  gatherEnd: 6.2,
  markSettle: 6.0,
  // Beat 5 · Ignition
  igniteStart: 6.2,
  igniteEnd: 8.0,
  // Beat 6 · Resolve & hold
  resolveStart: 8.0,
  wordmarkStart: 8.3,
  holdEnd: 16.5,
} as const;
