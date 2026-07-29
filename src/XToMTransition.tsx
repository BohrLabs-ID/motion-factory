import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {tokens, beats} from './transitionTokens';
import {XMarkStatic} from './layers/XMarkStatic';
import {Flash, LightLeak, Ember, EMBERS} from './layers/Burst';
import {MStructure, M_PATH_LENGTH, M_VIEWBOX_HEIGHT} from './layers/MStructure';
import {WordmarkAnimated, WORDMARK_TEXT, LetterState} from './layers/WordmarkAnimated';

// Fixed (non-random) per-bar jitter for the fill-wipe "equalizer scan" —
// deterministic so every frame is a pure function of time, with no
// runtime randomness to keep consistent across parallelized rendering.
const MASK_STAGGER = [0, 0.03, 0.06, 0.02, 0.08, 0.05, 0.09, 0.015, 0.07, 0.04, 0.085, 0.055];

const bezier = (b: readonly [number, number, number, number]) => Easing.bezier(b[0], b[1], b[2], b[3]);
const clampBoth = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const fringeFilter = (offset: number, red: string, cyan: string) =>
  offset === 0 ? 'none' : `drop-shadow(-${offset}px 0 ${red}) drop-shadow(${offset}px 0 ${cyan})`;

// Stepped (not interpolated) lookup — mirrors a sequence of instantaneous
// filter toggles rather than a smooth tween, matching the brief's
// glitch-flicker read.
const stepAt = (t: number, steps: Array<[number, number]>): number => {
  let value = 0;
  for (const [time, v] of steps) {
    if (t >= time) value = v;
    else break;
  }
  return value;
};

// Every visual property in this scene is a pure function of `frame` —
// no refs, no imperative animation library, no effects. This sidesteps
// the class of "seek doesn't apply" bugs that imperative-timeline
// approaches (e.g. GSAP driven via .seek()) can hit under Remotion's
// per-frame render model, and is Remotion's own recommended pattern.
export const XToMTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // --- Phase 1: X mark, held then instantly hidden at the hard cut ---
  const xOpacity = t < beats.cut ? 1 : 0;

  // --- M outline draw-on (Section 7, 3.6-4.0s) ---
  // The rim/cutout dasharray (in MStructure.tsx) uses a 4x-wide gap
  // specifically so this "hidden" offset can sit in the *middle* of the
  // gap, far from either dash/gap boundary — sitting exactly on a
  // boundary is a known SVG edge case where a degenerate zero-length
  // dash (with round linecaps) renders as a stray dot at the path's end.
  const dashOffset = interpolate(t, [beats.igniteStart, beats.igniteEnd], [M_PATH_LENGTH * 3, 0], {
    ...clampBoth,
    easing: bezier(tokens.easeIgnite),
  });

  // --- Ribbon fold-shadow wedge fades in with the outline, then holds ---
  const shadowOpacity = interpolate(t, [beats.igniteStart, beats.igniteEnd], [0, 0.55], {
    ...clampBoth,
    easing: bezier(tokens.easeIgnite),
  });

  // --- Outline chromatic-aberration fringe: flickers, narrowing across
  // ignition -> flash peak -> settle ---
  const fringeSteps: Array<[number, number]> = [
    [beats.igniteStart, 10],
    [beats.igniteStart + 0.08, 0],
    [beats.igniteStart + 0.14, 8],
    [beats.igniteStart + 0.2, 0],
    [beats.igniteStart + 0.28, 6],
    [beats.flashPeakEnd, 4],
    [beats.flashPeakEnd + 0.3, 2],
    [beats.settleEnd, 0],
  ];
  const outlineFilter = fringeFilter(stepAt(t, fringeSteps), tokens.fringeRed, tokens.fringeCyan);

  // --- Flash: ramps up through ignition, holds near-peak, decays through settle ---
  const flashOpacity = interpolate(
    t,
    [beats.igniteStart, beats.igniteEnd, beats.flashPeakEnd, beats.settleEnd],
    [0, 1, 0.9, 0],
    clampBoth,
  );
  const flashScale = interpolate(t, [beats.igniteStart, beats.igniteEnd, beats.settleEnd], [0, 1, 1.3], {
    ...clampBoth,
    easing: bezier(tokens.easeFlashDecay),
  });

  // --- Light-leak: sweeps through once during settle ---
  const settleDur = beats.settleEnd - beats.flashPeakEnd;
  const lightLeakOpacity = interpolate(
    t,
    [
      beats.flashPeakEnd,
      beats.flashPeakEnd + settleDur * 0.35,
      beats.settleEnd - settleDur * 0.35,
      beats.settleEnd,
    ],
    [0, 1, 1, 0],
    clampBoth,
  );
  const lightLeakY = interpolate(t, [beats.flashPeakEnd, beats.settleEnd], [-160, 1200], clampBoth);

  // --- Embers: spray out staggered, then fall and fade ---
  const emberStates = EMBERS.map((cfg, i) => {
    const start = beats.igniteStart + i * 0.04;
    const opacity = interpolate(t, [start, start + 0.12, start + 0.6, start + 1.0], [0, 1, 1, 0], clampBoth);
    const progress = interpolate(t, [start, start + 0.9], [0, 1], {...clampBoth, easing: Easing.in(Easing.quad)});
    return {opacity, dx: cfg.fallX * progress, dy: cfg.fallY * progress};
  });

  // --- Fill-wipe reveal (equalizer-bar scan), Section 7 5.3-5.7s ---
  const maskBarHeights = MASK_STAGGER.map((jitter) => {
    const start = beats.fillStart + jitter;
    return interpolate(t, [start, start + 0.18], [0, M_VIEWBOX_HEIGHT], {...clampBoth, easing: bezier(tokens.easeFillWipe)});
  });

  // --- M wordmark: per-letter stagger-in + brief glitch flicker ---
  const letterStates: LetterState[] = WORDMARK_TEXT.split('').map((_char, i) => {
    const start = beats.fillStart + i * 0.03;
    const opacity = interpolate(t, [start, start + 0.3], [0, 1], clampBoth);
    const y = interpolate(t, [start, start + 0.3], [10, 0], {...clampBoth, easing: bezier(tokens.easeIgnite)});
    const blur = interpolate(t, [start, start + 0.3], [4, 0], clampBoth);
    return {opacity, y, blur};
  });
  const wordmarkFringeSteps: Array<[number, number]> = [
    [beats.fillStart, 6],
    [beats.fillStart + 0.06, 0],
    [beats.fillStart + 0.1, 3],
    [beats.fillEnd, 0],
  ];
  const wordmarkFilter = fringeFilter(stepAt(t, wordmarkFringeSteps), tokens.fringeRed, tokens.fringeCyan);

  return (
    <AbsoluteFill style={{backgroundColor: tokens.colorBg}}>
      <XMarkStatic opacity={xOpacity} />

      <Flash opacity={flashOpacity} scale={flashScale} />
      <LightLeak opacity={lightLeakOpacity} y={lightLeakY} />
      {EMBERS.map((cfg, i) => (
        <Ember key={i} config={cfg} opacity={emberStates[i].opacity} dx={emberStates[i].dx} dy={emberStates[i].dy} />
      ))}

      <MStructure
        dashOffset={dashOffset}
        outlineFilter={outlineFilter}
        shadowOpacity={shadowOpacity}
        maskBarHeights={maskBarHeights}
      />

      <WordmarkAnimated letters={letterStates} groupFilter={wordmarkFilter} />
    </AbsoluteFill>
  );
};
