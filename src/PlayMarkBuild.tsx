import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import gsap from 'gsap';
import {beats, tokens} from './playMarkTokens';
import {PlayBackground} from './layers/PlayBackground';
import {SeedAndPulses, SeedRefs, PULSE_COUNT} from './layers/SeedAndPulses';
import {OrbitField, OrbitRefs, BLOOM_RINGS, SPECKS} from './layers/OrbitField';
import {Capsules, CAPSULES} from './layers/Capsules';
import {PlayMark, MarkRefs, ASSEMBLY_RING_COUNT} from './layers/PlayMark';
import {PlayWordmark, WORDMARK_TEXT} from './layers/PlayWordmark';

// Master scene for the "Particle-Assembled Play-Mark" build. One paused GSAP
// timeline is built against real DOM refs, then seeked to `frame / fps` on
// every Remotion frame — the deterministic pattern for driving GSAP inside
// Remotion (the timeline is never played in real time, so rendering never
// drops or drifts frames).
export const PlayMarkBuild: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // --- refs ---
  const seedRef = useRef<HTMLDivElement | null>(null);
  const pulseRefs = useRef<(HTMLDivElement | null)[]>([]);

  const orbitDrawRef = useRef<SVGCircleElement | null>(null);
  const cometRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trackInnerRef = useRef<HTMLDivElement | null>(null);
  const trackOuterRef = useRef<HTMLDivElement | null>(null);
  const sweepRef = useRef<HTMLDivElement | null>(null);
  const speckRefs = useRef<(HTMLDivElement | null)[]>([]);

  const capsuleRefs = useRef<(HTMLDivElement | null)[]>([]);

  const markGroupRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const wipeRectRef = useRef<SVGRectElement | null>(null);
  const glintRef = useRef<HTMLDivElement | null>(null);
  const assemblyRingRefs = useRef<(HTMLDivElement | null)[]>([]);

  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const seedRefs: SeedRefs = {
    seed: (el) => (seedRef.current = el),
    setPulseRef: (i) => (el) => (pulseRefs.current[i] = el),
  };
  const orbitRefs: OrbitRefs = {
    orbitDraw: (el) => (orbitDrawRef.current = el),
    comet: (el) => (cometRef.current = el),
    field: (el) => (fieldRef.current = el),
    setRingRef: (i) => (el) => (ringRefs.current[i] = el),
    trackInner: (el) => (trackInnerRef.current = el),
    trackOuter: (el) => (trackOuterRef.current = el),
    sweep: (el) => (sweepRef.current = el),
    setSpeckRef: (i) => (el) => (speckRefs.current[i] = el),
  };
  const markRefs: MarkRefs = {
    markGroup: (el) => (markGroupRef.current = el),
    glow: (el) => (glowRef.current = el),
    wipeRect: (el) => (wipeRectRef.current = el),
    glint: (el) => (glintRef.current = el),
    setAssemblyRingRef: (i) => (el) => (assemblyRingRefs.current[i] = el),
  };

  useLayoutEffect(() => {
    const tl = gsap.timeline({paused: true});

    // ================= Beat 1 · Birth — the seed breathes =================
    tl.to(seedRef.current, {opacity: 1, duration: 0.4, ease: 'power1.out'}, beats.birthStart);
    tl.set(seedRef.current, {scale: 0.6}, beats.birthStart)
      .to(seedRef.current, {scale: 1.1, duration: 0.7, ease: 'sine.inOut'}, 0.15)
      .to(seedRef.current, {scale: 1.0, duration: 0.55, ease: 'sine.inOut'}, 0.85);

    for (let i = 0; i < PULSE_COUNT; i++) {
      const start = 0.3 + i * 0.6;
      tl.fromTo(
        pulseRefs.current[i],
        {scale: 0.5, opacity: 0.6},
        {scale: 3, opacity: 0, duration: 1.0, ease: tokens.easeOutQuad, immediateRender: false},
        start,
      );
    }

    // ============= Beat 2 · The orbit draws itself =============
    // Comet launches and paints the orbit's circumference.
    tl.to(cometRef.current, {opacity: 1, duration: 0.2, ease: 'power1.out'}, beats.orbitDrawStart);
    tl.fromTo(
      cometRef.current,
      {rotation: 0},
      {rotation: 360, duration: 0.85, ease: 'power1.inOut'},
      beats.orbitDrawStart,
    );
    tl.to(
      orbitDrawRef.current,
      {strokeDashoffset: 0, duration: 0.85, ease: 'power1.inOut'},
      beats.orbitDrawStart,
    );
    tl.to(cometRef.current, {opacity: 0, duration: 0.2, ease: 'power1.in'}, beats.orbitBloom);

    // Field blooms: rings scale up, tracks + sweep rotate, specks twinkle.
    tl.to(fieldRef.current, {opacity: 1, duration: 0.25, ease: 'power1.out'}, 2.2);
    BLOOM_RINGS.forEach((_, i) => {
      tl.to(ringRefs.current[i], {scale: 1, duration: 0.6, ease: tokens.easeOutExpo}, 2.25 + i * 0.08);
    });
    tl.to(trackInnerRef.current, {opacity: 0.6, duration: 0.3}, 2.3);
    tl.to(trackOuterRef.current, {opacity: 0.6, duration: 0.3}, 2.3);
    tl.fromTo(trackInnerRef.current, {rotation: 0}, {rotation: 60, duration: 0.5, ease: 'none'}, 2.3);
    tl.fromTo(trackOuterRef.current, {rotation: 0}, {rotation: -60, duration: 0.5, ease: 'none'}, 2.3);
    tl.fromTo(sweepRef.current, {rotation: 0}, {rotation: 360, duration: 0.65, ease: 'none'}, 2.15);

    SPECKS.forEach((s, i) => {
      const start = 2.3 + s.delay;
      tl.to(speckRefs.current[i], {opacity: 1, duration: 0.3, ease: 'power1.out'}, start);
      tl.to(
        speckRefs.current[i],
        {opacity: 0.3, duration: 0.35, repeat: 4, yoyo: true, ease: 'sine.inOut'},
        start + 0.3,
      );
    });

    // ============= Beat 3 · Detonation into matter =============
    // Anticipation dip, then the field bursts and hands its energy to capsules.
    tl.to(fieldRef.current, {scale: 0.9, duration: 0.15, ease: 'power2.in'}, beats.detonateStart);
    tl.to(fieldRef.current, {scale: 1.6, opacity: 0, duration: 0.35, ease: 'power2.out'}, beats.burstStart);
    tl.to(seedRef.current, {opacity: 0, scale: 0.4, duration: 0.3, ease: 'power2.in'}, 2.7);
    tl.to(orbitDrawRef.current, {opacity: 0, duration: 0.3, ease: 'power2.in'}, 2.7);

    CAPSULES.forEach((c, i) => {
      const el = capsuleRefs.current[i];
      const start = beats.burstStart + c.burstDelay;
      // pop in (Y), stretch along travel (motion blur), stream outward
      tl.to(el, {opacity: 1, scaleY: 1, duration: 0.15, ease: 'power2.out'}, start);
      tl.to(el, {scaleX: c.stretch, duration: 0.3, ease: 'power2.out'}, start);
      tl.to(el, {scaleX: 1, duration: 0.6, ease: 'power2.out'}, start + 0.3);
      tl.to(el, {x: c.scatterX, y: c.scatterY, duration: 0.9, ease: 'power2.out'}, start);
      tl.to(el, {rotation: `+=${c.wobble}`, duration: 0.9, ease: 'sine.inOut'}, start);
    });

    // ============= Beat 4 · Gathering — matter finds form =============
    let stragglerIdx = 0;
    CAPSULES.forEach((c, i) => {
      const el = capsuleRefs.current[i];
      if (c.isStraggler) {
        // Orbit the forming mark, then get sucked in last (follow-through).
        const k = stragglerIdx++;
        const dir = k % 2 === 0 ? 1 : -1;
        tl.to(el, {x: 150 * dir, y: -50, duration: 0.7, ease: 'power2.inOut'}, 4.9 + k * 0.12);
        tl.to(el, {x: -120 * dir, y: 70, duration: 0.6, ease: 'sine.inOut'}, 5.6 + k * 0.1);
        tl.to(el, {x: 0, y: 0, scale: 0, opacity: 0, duration: 0.4, ease: 'power2.in'}, 6.0 + k * 0.08);
      } else {
        const gs = beats.gatherStart + c.gatherDelay;
        tl.to(el, {scaleX: Math.min(c.stretch, 2.6), duration: 0.3, ease: 'power2.in'}, gs);
        tl.to(el, {x: 0, y: 0, duration: 0.9, ease: tokens.easeInOutCubic}, gs);
        tl.to(el, {scaleX: 1, duration: 0.3, ease: 'power2.out'}, gs + 0.6);
        tl.to(el, {scale: 0, opacity: 0, duration: 0.2, ease: 'power2.in'}, gs + 0.85);
      }
    });

    // Mark forms in white as capsules converge, then settles with overshoot.
    tl.to(markGroupRef.current, {opacity: 1, duration: 1.0, ease: 'power1.out'}, beats.markFormStart + 0.2);
    tl.to(markGroupRef.current, {scale: 1.06, duration: 0.16, ease: 'power2.out'}, 5.85);
    tl.to(markGroupRef.current, {scale: 1.0, duration: 0.26, ease: tokens.easeOutBack}, beats.markSettle);

    // ============= Beat 5 · Ignition — color & pulse =============
    // Diagonal gradient wipe from bottom-left across to the right.
    tl.to(wipeRectRef.current, {attr: {x: -400}, duration: 0.6, ease: 'power2.inOut'}, beats.igniteStart);

    // Assembly rings pulse outward, staggered.
    for (let i = 0; i < ASSEMBLY_RING_COUNT; i++) {
      tl.fromTo(
        assemblyRingRefs.current[i],
        {scale: 0.8, opacity: 0.5},
        {scale: 2.2, opacity: 0, duration: 0.9, ease: 'power2.out', immediateRender: false},
        beats.igniteStart + 0.1 + i * 0.12,
      );
    }

    // Glow bubble blooms, then contracts and holds.
    tl.fromTo(glowRef.current, {scale: 0, opacity: 0}, {scale: 1.15, opacity: 1, duration: 0.4, ease: 'power2.out', immediateRender: false}, beats.igniteStart + 0.05);
    tl.to(glowRef.current, {scale: 1.0, opacity: 0.75, duration: 0.5, ease: 'power2.inOut'}, beats.igniteStart + 0.5);

    // Folded-corner glint.
    tl.fromTo(glintRef.current, {x: -45, opacity: 0}, {x: 45, opacity: 1, duration: 0.25, ease: 'power1.inOut', immediateRender: false}, beats.igniteStart + 0.7);
    tl.to(glintRef.current, {opacity: 0, duration: 0.2, ease: 'power1.in'}, beats.igniteStart + 0.95);

    // ============= Beat 6 · Resolve & hold =============
    // Very subtle idle so the frame never freezes.
    tl.to(markGroupRef.current, {scale: 1.015, duration: 2.0, ease: 'sine.inOut', repeat: 3, yoyo: true}, beats.resolveStart);
    tl.to(glowRef.current, {opacity: 0.6, duration: 2.0, ease: 'sine.inOut', repeat: 3, yoyo: true}, beats.resolveStart + 0.5);

    // Wordmark rises in from below, staggered left-to-right.
    for (let i = 0; i < WORDMARK_TEXT.length; i++) {
      const start = beats.wordmarkStart + i * 0.03;
      tl.to(letterRefs.current[i], {opacity: 1, y: 0, duration: 0.5, ease: tokens.easeOutExpo}, start);
    }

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
      <PlayBackground />
      <OrbitField refs={orbitRefs} />
      <SeedAndPulses refs={seedRefs} />
      <Capsules setCapsuleRef={(i) => (el) => (capsuleRefs.current[i] = el)} />
      <PlayMark refs={markRefs} />
      <PlayWordmark setLetterRef={(i) => (el) => (letterRefs.current[i] = el)} />
    </AbsoluteFill>
  );
};
