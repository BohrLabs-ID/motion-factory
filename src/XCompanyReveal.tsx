import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import gsap from 'gsap';
import {tokens, beats} from './tokens';
import {Background} from './layers/Background';
import {GridPlane} from './layers/GridPlane';
import {Spark, SPARKS} from './layers/Sparks';
import {XStructure, XStructureRefs} from './layers/XStructure';
import {Wordmark, WORDMARK_TEXT} from './layers/Wordmark';

// Master scene: builds one paused GSAP timeline against real DOM refs, then
// seeks it to `frame / fps` on every Remotion frame. This is the standard
// deterministic pattern for driving GSAP inside Remotion — the timeline is
// never played in real time, so rendering never drops or drifts frames.
export const XCompanyReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const sparkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const cameraRigRef = useRef<HTMLDivElement | null>(null);
  const xGroupRef = useRef<HTMLDivElement | null>(null);
  const barABuildRef = useRef<HTMLDivElement | null>(null);
  const barAEdgeTopRef = useRef<HTMLDivElement | null>(null);
  const barAEdgeBottomRef = useRef<HTMLDivElement | null>(null);
  const barAGlassRef = useRef<HTMLDivElement | null>(null);
  const barBBuildRef = useRef<HTMLDivElement | null>(null);
  const barBEdgeTopRef = useRef<HTMLDivElement | null>(null);
  const barBEdgeBottomRef = useRef<HTMLDivElement | null>(null);
  const barBGlassRef = useRef<HTMLDivElement | null>(null);

  const xStructureRefs: XStructureRefs = {
    cameraRig: (el) => (cameraRigRef.current = el),
    xGroup: (el) => (xGroupRef.current = el),
    barABuild: (el) => (barABuildRef.current = el),
    barAEdgeTop: (el) => (barAEdgeTopRef.current = el),
    barAEdgeBottom: (el) => (barAEdgeBottomRef.current = el),
    barAGlass: (el) => (barAGlassRef.current = el),
    barBBuild: (el) => (barBBuildRef.current = el),
    barBEdgeTop: (el) => (barBEdgeTopRef.current = el),
    barBEdgeBottom: (el) => (barBEdgeBottomRef.current = el),
    barBGlass: (el) => (barBGlassRef.current = el),
  };

  // Build the timeline once against the mounted DOM nodes.
  useLayoutEffect(() => {
    const tl = gsap.timeline({paused: true});

    // --- Camera rig: starts tilted (low 3/4 angle), rotates to flat front-on ---
    tl.set(cameraRigRef.current, {transformPerspective: 1400, rotateX: 58}, 0);

    // --- 0.0-0.8s: grid fades in, sparks fly in and fade out ---
    tl.to(gridRef.current, {opacity: 0.3, duration: beats.sparkEnd - beats.sparkStart, ease: tokens.easeSparkIn}, beats.sparkStart);

    SPARKS.forEach((cfg, i) => {
      const el = sparkRefs.current[i];
      const start = beats.sparkStart + i * 0.08;
      tl.to(el, {opacity: 1, x: cfg.endX - cfg.startX, y: cfg.endY - cfg.startY, duration: 0.5, ease: tokens.easeSparkIn}, start);
      tl.to(el, {opacity: 0, duration: 0.35, ease: 'power1.in'}, start + 0.55);
    });

    // --- 0.8-2.0s: bars extrude into place, rim-light fades in ---
    const buildDuration = beats.buildEnd - beats.buildStart;
    tl.to(barABuildRef.current, {scaleX: 1, duration: buildDuration, ease: tokens.easeSparkIn}, beats.buildStart);
    tl.to(barBBuildRef.current, {scaleX: 1, duration: buildDuration - 0.15, ease: tokens.easeSparkIn}, beats.buildStart + 0.15);
    tl.to([barAEdgeTopRef.current, barAEdgeBottomRef.current], {opacity: 1, duration: 0.4, ease: tokens.easeSparkIn}, beats.buildStart + 0.5);
    tl.to([barBEdgeTopRef.current, barBEdgeBottomRef.current], {opacity: 1, duration: 0.4, ease: tokens.easeSparkIn}, beats.buildStart + 0.65);

    // --- 2.0-4.0s: camera rotates to front-on, with a slight overshoot/settle; grid fades out ---
    tl.to(cameraRigRef.current, {rotateX: 0, duration: beats.cameraEnd - beats.cameraStart, ease: tokens.easeSettle}, beats.cameraStart);
    tl.to(gridRef.current, {opacity: 0, duration: beats.cameraEnd - beats.cameraStart, ease: tokens.easeCameraRotate}, beats.cameraStart);

    // --- 4.0-4.2s: material swap to glass + chromatic-aberration glitch flash ---
    const glassTargets = [barAGlassRef.current, barBGlassRef.current];
    tl.to(glassTargets, {opacity: 1, duration: beats.glitchEnd - beats.glitchStart, ease: 'none'}, beats.glitchStart);
    tl.to(
      [barAEdgeTopRef.current, barAEdgeBottomRef.current, barBEdgeTopRef.current, barBEdgeBottomRef.current],
      {opacity: 0.35, duration: beats.glitchEnd - beats.glitchStart, ease: 'none'},
      beats.glitchStart,
    );

    const glitch = (offset: number) => `drop-shadow(-${offset}px 0 ${tokens.glitchRed}) drop-shadow(${offset}px 0 ${tokens.glitchCyan})`;
    tl.set(xGroupRef.current, {filter: glitch(5)}, beats.glitchStart)
      .set(xGroupRef.current, {filter: 'none'}, beats.glitchStart + 0.05)
      .set(xGroupRef.current, {filter: glitch(4)}, beats.glitchStart + 0.09)
      .set(xGroupRef.current, {filter: 'none'}, beats.glitchStart + 0.14)
      .set(xGroupRef.current, {filter: glitch(2)}, beats.glitchStart + 0.17)
      .set(xGroupRef.current, {filter: 'none'}, beats.glitchEnd);

    // --- 4.2-4.7s: wordmark decodes in, staggered per letter ---
    for (let i = 0; i < WORDMARK_TEXT.length; i++) {
      const el = letterRefs.current[i];
      const start = beats.wordmarkStart + i * 0.03;
      tl.to(el, {opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.3, ease: tokens.easeSparkIn}, start);
    }

    // --- 4.7-5.9s: hold (no further tweens; timeline value persists) ---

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
      <Background />
      <GridPlane ref={gridRef} />
      {SPARKS.map((cfg, i) => (
        <Spark key={i} config={cfg} innerRef={(el) => (sparkRefs.current[i] = el)} />
      ))}
      <XStructure refs={xStructureRefs} />
      <Wordmark setLetterRef={(i) => (el) => (letterRefs.current[i] = el)} />
    </AbsoluteFill>
  );
};
