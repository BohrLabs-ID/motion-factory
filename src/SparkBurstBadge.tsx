import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import gsap from 'gsap';
import {beats, tokens} from './sparkTokens';
import {SparkBackground} from './layers/SparkBackground';
import {IgnitionCore, CoreRefs, SPECKS} from './layers/IgnitionCore';
import {SparkStreaks, STREAKS} from './layers/SparkStreaks';
import {GuideRing, GuideRefs, GUIDE_CIRC} from './layers/GuideRing';
import {BadgeMark, BadgeRefs} from './layers/BadgeMark';
import {Tagline, TaglineRefs, CHARS} from './layers/Tagline';

const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Deterministic per-char stagger: a shuffled arrival order (out-of-order,
// glitchy) plus a rightward throw distance, computed once.
const CHAR_MOTION = (() => {
  const rng = mulberry32(0x1a2b);
  const order = CHARS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const orderPos: number[] = [];
  order.forEach((globalIdx, pos) => (orderPos[globalIdx] = pos));
  return CHARS.map((_, i) => ({orderPos: orderPos[i], throw: 40 + rng() * 90}));
})();

// Master scene for the "Spark-Burst Badge" logo sting. One paused GSAP
// timeline built against real DOM refs, seeked to `frame / fps` every frame —
// the deterministic pattern for driving GSAP inside Remotion.
export const SparkBurstBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const flashRef = useRef<HTMLDivElement | null>(null);
  const coreSquareRef = useRef<HTMLDivElement | null>(null);
  const coreRingRef = useRef<HTMLDivElement | null>(null);
  const speckRefs = useRef<(HTMLDivElement | null)[]>([]);
  const streakRefs = useRef<(HTMLDivElement | null)[]>([]);
  const guideGroupRef = useRef<HTMLDivElement | null>(null);
  const guideCircleRef = useRef<SVGCircleElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLDivElement | null>(null);
  const line2Ref = useRef<HTMLDivElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const coreRefs: CoreRefs = {
    square: (el) => (coreSquareRef.current = el),
    ring: (el) => (coreRingRef.current = el),
    setSpeckRef: (i) => (el) => (speckRefs.current[i] = el),
  };
  const guideRefs: GuideRefs = {
    group: (el) => (guideGroupRef.current = el),
    circle: (el) => (guideCircleRef.current = el),
  };
  const badgeRefs: BadgeRefs = {
    badge: (el) => (badgeRef.current = el),
    mark: (el) => (markRef.current = el),
  };
  const taglineRefs: TaglineRefs = {
    line1: (el) => (line1Ref.current = el),
    line2: (el) => (line2Ref.current = el),
    setCharRef: (i) => (el) => (charRefs.current[i] = el),
  };

  useLayoutEffect(() => {
    const tl = gsap.timeline({paused: true});
    const DEG = Math.PI / 180;

    // ========== Beat 1 · Ignition & spark-burst ==========
    // Anticipation specks flick near the impact.
    SPECKS.forEach((_, i) => {
      tl.fromTo(
        speckRefs.current[i],
        {opacity: 0, scale: 0.6},
        {opacity: 0.9, scale: 1, duration: 0.09, repeat: 1, yoyo: true, ease: 'power1.inOut', immediateRender: false},
        beats.specksStart + 0.04 + i * 0.06,
      );
    });

    // Ignition core flashes: square glyph + thin ring.
    tl.fromTo(coreRingRef.current, {scale: 0.3, opacity: 0}, {scale: 1, opacity: 0.9, duration: 0.18, ease: tokens.easeOutExpo, immediateRender: false}, beats.coreFlash - 0.06);
    tl.fromTo(coreSquareRef.current, {scale: 0, opacity: 0}, {scale: 1, opacity: 1, duration: 0.12, ease: tokens.easeOutExpo, immediateRender: false}, beats.coreFlash - 0.04);

    // Impact flash bloom.
    tl.fromTo(flashRef.current, {scale: 0, opacity: 0}, {scale: 1.4, opacity: 0.9, duration: 0.12, ease: tokens.easeOutExpo, immediateRender: false}, beats.burstStart);
    tl.to(flashRef.current, {scale: 3, opacity: 0, duration: 0.45, ease: tokens.easeOutExpo}, beats.burstStart + 0.12);

    // Spark-burst streaks fly radially outward with velocity streak + fade.
    STREAKS.forEach((s, i) => {
      const el = streakRefs.current[i];
      const st = beats.burstStart + s.delay;
      const tx = Math.cos(s.angleDeg * DEG) * s.dist;
      const ty = Math.sin(s.angleDeg * DEG) * s.dist;
      tl.to(el, {opacity: 1, duration: 0.07, ease: tokens.easeOutExpo}, st);
      tl.to(el, {x: tx, y: ty, duration: 0.55, ease: tokens.easeOutExpo}, st);
      tl.to(el, {scaleX: s.stretch, duration: 0.18, ease: tokens.easeOutExpo}, st);
      tl.to(el, {scaleX: 1, duration: 0.35, ease: 'power1.out'}, st + 0.18);
      tl.to(el, {rotation: `+=${s.curve}`, duration: 0.55, ease: tokens.easeOutExpo}, st);
      tl.to(el, {opacity: 0, duration: 0.3, ease: 'power1.in'}, st + 0.26);
    });

    // Core fades as the badge takes the centre.
    tl.to([coreSquareRef.current, coreRingRef.current], {opacity: 0, duration: 0.2, ease: 'power1.in'}, beats.badgePop + 0.06);

    // ========== Beat 2 · Badge punches in ==========
    // Guide ring scribes around the core.
    tl.fromTo(guideGroupRef.current, {opacity: 0}, {opacity: 1, duration: 0.14, immediateRender: false}, beats.guideStart);
    tl.fromTo(guideCircleRef.current, {strokeDashoffset: GUIDE_CIRC}, {strokeDashoffset: 0, duration: 0.55, ease: 'power2.out', immediateRender: false}, beats.guideStart);
    // then contracts and dissolves.
    tl.to(guideGroupRef.current, {scale: 0.8, opacity: 0, duration: 0.4, ease: 'power2.in'}, beats.guideEnd - 0.2);

    // Badge is punched into place — overshoot then settle.
    tl.to(badgeRef.current, {opacity: 1, duration: 0.1, ease: 'power1.out'}, beats.badgePop);
    tl.fromTo(badgeRef.current, {scale: 0.6}, {scale: 1, duration: 0.6, ease: tokens.easeOutBack, immediateRender: false}, beats.badgePop);

    // Play-mark pops just after the badge — a smaller, subordinate overshoot.
    tl.to(markRef.current, {opacity: 1, duration: 0.1, ease: 'power1.out'}, beats.markPop);
    tl.fromTo(markRef.current, {scale: 0.7}, {scale: 1, duration: 0.5, ease: tokens.easeOutBackSmall, immediateRender: false}, beats.markPop);

    // ========== Beat 3 · Tagline streaks in ==========
    // Over-spaced → snap-to-kerning via letter-spacing collapse.
    tl.fromTo(line1Ref.current, {letterSpacing: '24px'}, {letterSpacing: '2px', duration: 0.7, ease: tokens.easeOutExpo, immediateRender: false}, beats.taglineStart);
    tl.fromTo(line2Ref.current, {letterSpacing: '30px'}, {letterSpacing: '10px', duration: 0.8, ease: tokens.easeOutExpo, immediateRender: false}, beats.taglineStart + 0.18);

    // Per-glyph: slide in with motion-blur (scaleX streak), out of order, snap.
    CHARS.forEach((meta, i) => {
      if (meta.isSpace) return;
      const m = CHAR_MOTION[i];
      const lineOffset = meta.line === 1 ? 0 : 0.2;
      const st = beats.taglineStart + lineOffset + m.orderPos * 0.035;
      tl.fromTo(
        charRefs.current[i],
        {opacity: 0, x: m.throw, scaleX: 2.3},
        {opacity: 1, x: 0, scaleX: 1, duration: 0.4, ease: tokens.easeOutExpo, immediateRender: false},
        st,
      );
    });

    // ========== Beat 4 · Hold — subtle idle breathing ==========
    tl.to(badgeRef.current, {scale: 1.01, duration: 2.0, ease: 'sine.inOut', repeat: 3, yoyo: true}, beats.holdStart);

    timelineRef.current = tl;
    return () => {
      tl.kill();
      timelineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Deterministic per-frame seek — never played in real time.
  useLayoutEffect(() => {
    timelineRef.current?.seek(frame / fps, false);
  }, [frame, fps]);

  return (
    <AbsoluteFill>
      <SparkBackground flashRef={(el) => (flashRef.current = el)} />
      <GuideRing refs={guideRefs} />
      <SparkStreaks setStreakRef={(i) => (el) => (streakRefs.current[i] = el)} />
      <IgnitionCore refs={coreRefs} />
      <BadgeMark refs={badgeRefs} />
      <Tagline refs={taglineRefs} />
    </AbsoluteFill>
  );
};
