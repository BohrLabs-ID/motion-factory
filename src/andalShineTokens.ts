// Design tokens for the "Andal Shine Intro" — a cleaner counterpart to
// AndalLogoBuild: letters drop into place one by one, then a specular
// highlight sweeps across the finished wordmark.
export const tokens = {
  bgTop: '#050914',
  bgBottom: '#10254a',

  logoTeal: '#3fe0c8',
  logoBlue: '#2a7fff',

  easeBuild: 'back.out(1.6)', // per-letter drop-in settle
  easeSettle: 'back.out(1.4)', // whole-wordmark overshoot
  easeShine: 'power2.inOut', // highlight sweep
} as const;

// Motion choreography beats (seconds). ~6.5s total.
export const beats = {
  letterBuildStart: 0.4,
  letterStagger: 0.22,
  letterDuration: 0.7,
  settleStart: 2.05,
  glowStart: 1.7,
  shineStart: 2.35,
  shineDuration: 1.4,
  holdEnd: 6.5,
} as const;
