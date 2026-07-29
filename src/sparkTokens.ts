// Design tokens from prompt-sample-4-minimal-logo-pack-reel.md.
export const tokens = {
  // Single-color world: flat bright azure, white badge, blue mark, white text.
  bgAzure: '#0d9bff',
  white: '#FFFFFF',
  markTop: '#66c2ff', // lighter blue (top of mark gradient)
  markBottom: '#1877e0', // blue (bottom of mark gradient)
  foldFlap: '#eaf4ff',
  foldNotch: 'rgba(9,58,120,0.42)',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.82)',

  fontStack: '"Helvetica Neue", "Arial", sans-serif',
  fontCondensed: '"Arial Narrow", "Helvetica Neue Condensed", "Helvetica Neue", Arial, sans-serif',

  // Stock GSAP eases per the brief's named eases.
  easeOutExpo: 'expo.out',
  easeOutBack: 'back.out(1.7)',
  easeOutBackSmall: 'back.out(2.2)',
} as const;

// The impact point — where the burst ignites and the badge is punched into
// place. Sits left-of-centre so the type can occupy the right.
export const IMPACT_X = 648;
export const IMPACT_Y = 540;
export const BADGE_SIZE = 300;

// Motion choreography beats (seconds). ~6.2s total.
export const beats = {
  specksStart: 0.0,
  coreFlash: 0.28,
  burstStart: 0.32,
  guideStart: 0.5,
  badgePop: 0.55,
  markPop: 0.66,
  guideEnd: 1.15,
  taglineStart: 1.3,
  taglineEnd: 3.0,
  holdStart: 3.0,
  end: 6.2,
} as const;
