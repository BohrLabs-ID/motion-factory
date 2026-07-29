import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import gsap from 'gsap';
import {beats, tokens, LETTERS, NODE_FRACS, looseOffset} from './samsungWordmarkTokens';
import {SamsungBackground} from './layers/SamsungBackground';
import {SamsungWordmark, WordmarkRefs, NODE_COUNT} from './layers/SamsungWordmark';

// Master scene for the "Precision Ink Rise" Samsung wordmark build. One
// paused GSAP timeline is built against real DOM refs, then seeked to
// `frame / fps` on every Remotion frame — the deterministic pattern for
// driving GSAP inside Remotion (never played in real time, so rendering
// never drops or drifts frames).
export const SamsungWordmarkIgnition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const groupRefs = useRef<(SVGGElement | null)[]>([]);
  const traceRefs = useRef<(SVGPathElement | null)[]>([]);
  const slotRefs = useRef<(SVGRectElement | null)[]>([]);
  const floodRefs = useRef<(SVGRectElement | null)[]>([]);
  const nodeRefs = useRef<(SVGCircleElement | null)[][]>(LETTERS.map(() => []));
  const wipeRectRef = useRef<SVGRectElement | null>(null);
  const sheenRef = useRef<SVGRectElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const wordmarkGroupRef = useRef<HTMLDivElement | null>(null);

  const wordmarkRefs: WordmarkRefs = {
    setGroupRef: (i) => (el) => (groupRefs.current[i] = el),
    setTraceRef: (i) => (el) => (traceRefs.current[i] = el),
    setSlotRef: (i) => (el) => (slotRefs.current[i] = el),
    setFloodRef: (i) => (el) => (floodRefs.current[i] = el),
    setNodeRef: (i, k) => (el) => (nodeRefs.current[i][k] = el),
    wipeRect: (el) => (wipeRectRef.current = el),
    sheen: (el) => (sheenRef.current = el),
    glow: (el) => (glowRef.current = el),
    shadow: (el) => (shadowRef.current = el),
    wordmarkGroup: (el) => (wordmarkGroupRef.current = el),
  };

  useLayoutEffect(() => {
    const tl = gsap.timeline({paused: true});

    // Letters rest at their "loose" construction spacing until the Beat 4 snap.
    LETTERS.forEach((_, i) => {
      tl.set(groupRefs.current[i], {x: looseOffset(i)}, 0);
    });

    // ================= Beat 1 · The blueprint wakes =================
    tl.to(gridRef.current, {opacity: 1, duration: 0.5, ease: tokens.easeOut}, beats.birthStart);

    LETTERS.forEach((letter, i) => {
      const slotStart = beats.birthStart + 0.1 + i * 0.08;
      tl.to(slotRefs.current[i], {opacity: 1, duration: 0.35, ease: tokens.easeOut}, slotStart);

      for (let k = 0; k < NODE_COUNT; k++) {
        const start = 0.05 + i * 0.13 + k * 0.03;
        const el = nodeRefs.current[i][k];
        tl.set(el, {scale: 0, opacity: 0, transformOrigin: 'center'}, start);
        tl.to(el, {scale: 1.2, opacity: 1, duration: 0.14, ease: tokens.easeOut}, start);
        tl.to(el, {scale: 1, duration: 0.12, ease: tokens.easeInOut}, start + 0.14);
      }
    });

    // ================= Beat 2 · Letters trace themselves =================
    LETTERS.forEach((letter, i) => {
      const start = beats.traceStart + i * beats.traceStagger;
      tl.to(
        traceRefs.current[i],
        {strokeDashoffset: 0, duration: beats.traceDuration, ease: tokens.easeInOut},
        start,
      );

      // Construction nodes are consumed by the passing trace — flash, vanish.
      for (let k = 0; k < NODE_COUNT; k++) {
        const nodeTime = start + NODE_FRACS[k] * beats.traceDuration;
        const el = nodeRefs.current[i][k];
        tl.to(el, {scale: 1.9, opacity: 1, duration: 0.06, ease: 'power1.out'}, nodeTime);
        tl.to(el, {scale: 0, opacity: 0, duration: 0.1, ease: 'power1.in'}, nodeTime + 0.06);
      }
    });

    // ================= Beat 3 · Ink floods to full weight =================
    LETTERS.forEach((letter, i) => {
      const start = beats.floodStart + i * beats.floodStagger;
      const g = groupRefs.current[i];

      // Fill floods bottom-up within the glyph silhouette (bottom edge stays
      // pinned since y and height are eased together over the same duration).
      tl.fromTo(
        floodRefs.current[i],
        {attr: {y: letter.bbox.maxY, height: 0}},
        {
          attr: {y: letter.bbox.minY, height: letter.bbox.maxY - letter.bbox.minY},
          duration: beats.floodDuration,
          ease: tokens.easeOut,
        },
        start,
      );

      // Trace crossfades out as the flood takes over — momentum transfers.
      tl.to(traceRefs.current[i], {opacity: 0, duration: 0.3, ease: tokens.easeInQuad}, start);

      // "Stamped" weight overshoot, then settle.
      const overshootStart = start + beats.floodDuration;
      tl.fromTo(g, {scale: 1}, {scale: 1.04, duration: 0.12, ease: 'power2.out'}, overshootStart);
      tl.to(g, {scale: 1, duration: 0.18, ease: 'power2.out'}, overshootStart + 0.12);
    });

    // ================= Beat 4 · Kerning snap =================
    tl.to(gridRef.current, {opacity: 0, duration: 0.35, ease: tokens.easeInQuad}, beats.kernStart);
    LETTERS.forEach((_, i) => {
      tl.to(slotRefs.current[i], {opacity: 0, duration: 0.3, ease: tokens.easeInQuad}, beats.kernStart);
      tl.to(
        groupRefs.current[i],
        {x: 0, duration: beats.kernDuration, ease: tokens.easeOutBack},
        beats.kernStart + i * 0.03,
      );
    });

    // ================= Beat 5 · Ignition — sheen & color =================
    tl.fromTo(
      wipeRectRef.current,
      {attr: {x: -420}},
      {attr: {x: -30}, duration: 0.6, ease: 'power2.inOut'},
      beats.igniteStart,
    );

    tl.fromTo(
      sheenRef.current,
      {attr: {x: -14}, opacity: 0},
      {attr: {x: 120}, opacity: 1, duration: 0.35, ease: tokens.easeInOut, immediateRender: false},
      beats.igniteStart + 0.12,
    );
    tl.to(sheenRef.current, {opacity: 0, duration: 0.18, ease: tokens.easeInQuad}, beats.igniteStart + 0.4);

    tl.fromTo(
      glowRef.current,
      {scale: 0, opacity: 0},
      {scale: 1.15, opacity: 1, duration: 0.4, ease: 'power2.out', immediateRender: false},
      beats.igniteStart + 0.05,
    );
    tl.to(glowRef.current, {scale: 1.0, opacity: 0.75, duration: 0.5, ease: tokens.easeInOut}, beats.igniteStart + 0.5);

    tl.to(shadowRef.current, {opacity: 1, duration: 0.4, ease: tokens.easeOut}, beats.igniteStart + 0.1);

    // ================= Beat 6 · Resolve & hold =================
    tl.to(
      wordmarkGroupRef.current,
      {scale: 1.008, duration: 2.0, ease: tokens.easeInOut, repeat: 3, yoyo: true},
      beats.resolveStart,
    );
    tl.to(glowRef.current, {opacity: 0.6, duration: 2.0, ease: tokens.easeInOut, repeat: 3, yoyo: true}, beats.resolveStart + 0.3);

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
      <SamsungBackground gridRef={(el) => (gridRef.current = el)} />
      <SamsungWordmark refs={wordmarkRefs} />
    </AbsoluteFill>
  );
};
