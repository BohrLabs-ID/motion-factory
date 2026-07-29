import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import gsap from 'gsap';
import {beats, tokens} from './andalShineTokens';
import {AndalShineBackground} from './layers/AndalShineBackground';
import {AndalShineLetters, ShineRefs, LETTER_COUNT} from './layers/AndalShineLetters';

// A cleaner, typographic counterpart to AndalLogoBuild: instead of
// particles assembling into matter, each letter simply drops into place
// with a confident settle, then a specular highlight sweeps across the
// finished wordmark for the "shine" beat.
export const AndalShineIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const wordmarkGroupRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<(SVGGElement | null)[]>([]);
  const shineRectRef = useRef<SVGRectElement | null>(null);

  const refs: ShineRefs = {
    wordmarkGroup: (el) => (wordmarkGroupRef.current = el),
    glow: (el) => (glowRef.current = el),
    setLetterRef: (i) => (el) => (letterRefs.current[i] = el),
    shineRect: (el) => (shineRectRef.current = el),
  };

  useLayoutEffect(() => {
    const tl = gsap.timeline({paused: true});

    // ============= Beat 1 · Letters drop into place, one by one =============
    for (let i = 0; i < LETTER_COUNT; i++) {
      const start = beats.letterBuildStart + i * beats.letterStagger;
      tl.fromTo(
        letterRefs.current[i],
        {y: 36, opacity: 0},
        {y: 0, opacity: 1, duration: beats.letterDuration, ease: tokens.easeBuild, immediateRender: false},
        start,
      );
    }

    // ============= Beat 2 · The whole wordmark settles with overshoot =============
    tl.to(wordmarkGroupRef.current, {scale: 1.04, duration: 0.16, ease: 'power2.out'}, beats.settleStart);
    tl.to(wordmarkGroupRef.current, {scale: 1.0, duration: 0.3, ease: tokens.easeSettle}, beats.settleStart + 0.16);

    // ============= Beat 3 · Glow blooms in behind the mark =============
    tl.fromTo(
      glowRef.current,
      {scale: 0.6, opacity: 0},
      {scale: 1.0, opacity: 1, duration: 0.6, ease: 'power2.out', immediateRender: false},
      beats.glowStart,
    );

    // ============= Beat 4 · Specular shine sweeps across the letters =============
    tl.fromTo(
      shineRectRef.current,
      {attr: {x: -460}},
      {attr: {x: 660}, duration: beats.shineDuration, ease: tokens.easeShine, immediateRender: false},
      beats.shineStart,
    );

    // ============= Beat 5 · Resolve & hold =============
    const holdStart = beats.shineStart + beats.shineDuration + 0.3;
    tl.to(wordmarkGroupRef.current, {scale: 1.012, duration: 1.8, ease: 'sine.inOut', repeat: 2, yoyo: true}, holdStart);
    tl.to(glowRef.current, {opacity: 0.7, duration: 1.8, ease: 'sine.inOut', repeat: 2, yoyo: true}, holdStart + 0.2);

    timelineRef.current = tl;
    return () => {
      tl.kill();
      timelineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    timelineRef.current?.seek(frame / fps, false);
  }, [frame, fps]);

  return (
    <AbsoluteFill>
      <AndalShineBackground />
      <AndalShineLetters refs={refs} />
    </AbsoluteFill>
  );
};
