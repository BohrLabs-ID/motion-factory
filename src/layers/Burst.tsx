import React from 'react';
import {tokens} from '../transitionTokens';

// Ignition-phase effects: the flash/lens-flare burst, a horizontal
// light-leak streak, and the ember/spark particles that spray from the
// forming M outline (Section 6, Layers 3-5; Section 7, 3.6-5.3s beats).

export const Flash: React.FC<{opacity: number; scale: number}> = ({opacity, scale}) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      top: '38%',
      width: 560,
      height: 560,
      borderRadius: '50%',
      transform: `translate(-50%, -50%) scale(${scale})`,
      background: `radial-gradient(circle, ${tokens.flashCore} 0%, ${tokens.rayAmber} 32%, transparent 68%)`,
      filter: 'blur(18px)',
      opacity,
      mixBlendMode: 'screen',
    }}
  />
);

export const LightLeak: React.FC<{opacity: number; y: number}> = ({opacity, y}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: 160,
      transform: `translateY(${y}px)`,
      background: `linear-gradient(90deg, transparent, ${tokens.rayAmber}44, ${tokens.fringeCyan}33, transparent)`,
      filter: 'blur(6px)',
      opacity,
      mixBlendMode: 'screen',
    }}
  />
);

export type EmberConfig = {
  startX: number;
  startY: number;
  fallX: number;
  fallY: number;
  size: number;
  color: string;
};

// Spray positions loosely ring the M outline's footprint (centered
// ~960,410 at the mark's on-screen position), matching the SPARKS
// config-array + stagger convention from layers/Sparks.tsx.
export const EMBERS: EmberConfig[] = [
  {startX: 780, startY: 260, fallX: -40, fallY: 220, size: 6, color: tokens.fringeRed},
  {startX: 830, startY: 500, fallX: -60, fallY: 180, size: 5, color: tokens.fringeCyan},
  {startX: 900, startY: 560, fallX: -20, fallY: 240, size: 7, color: tokens.rayAmber},
  {startX: 960, startY: 300, fallX: 10, fallY: 260, size: 5, color: '#FFFFFF'},
  {startX: 1020, startY: 560, fallX: 20, fallY: 220, size: 6, color: tokens.fringeGreen},
  {startX: 1090, startY: 500, fallX: 60, fallY: 190, size: 5, color: tokens.fringeCyan},
  {startX: 1140, startY: 260, fallX: 40, fallY: 230, size: 7, color: tokens.fringeRed},
  {startX: 850, startY: 400, fallX: -70, fallY: 150, size: 4, color: '#FFFFFF'},
  {startX: 1070, startY: 400, fallX: 70, fallY: 150, size: 4, color: tokens.rayAmber},
  {startX: 960, startY: 470, fallX: 0, fallY: 260, size: 8, color: tokens.fringeGreen},
  {startX: 800, startY: 340, fallX: -50, fallY: 200, size: 5, color: tokens.fringeCyan},
  {startX: 1120, startY: 340, fallX: 50, fallY: 200, size: 5, color: tokens.fringeRed},
  {startX: 930, startY: 240, fallX: -15, fallY: 210, size: 4, color: '#FFFFFF'},
  {startX: 995, startY: 240, fallX: 15, fallY: 210, size: 4, color: tokens.rayAmber},
];

export const Ember: React.FC<{
  config: EmberConfig;
  opacity: number;
  dx: number;
  dy: number;
}> = ({config, opacity, dx, dy}) => (
  <div
    style={{
      position: 'absolute',
      left: config.startX,
      top: config.startY,
      width: config.size,
      height: config.size,
      borderRadius: '50%',
      background: config.color,
      boxShadow: `0 0 6px ${config.color}, 0 0 14px ${config.color}`,
      opacity,
      transform: `translate(${dx}px, ${dy}px)`,
    }}
  />
);
