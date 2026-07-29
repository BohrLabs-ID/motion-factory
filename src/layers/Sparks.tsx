import React from 'react';
import {tokens} from '../tokens';

export type SparkConfig = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotationDeg: number;
  length: number;
  color: string;
};

// 5 comet-trail streaks flying in diagonally from off-screen, matching the
// reference clip's spark accents (Section 6, Layer 2).
export const SPARKS: SparkConfig[] = [
  {startX: -120, startY: 300, endX: 640, endY: 430, rotationDeg: -24, length: 150, color: tokens.rimCyan},
  {startX: 2040, startY: 220, endX: 1320, endY: 380, rotationDeg: 22, length: 140, color: tokens.rimOrange},
  {startX: 2040, startY: 860, endX: 1360, endY: 690, rotationDeg: -18, length: 130, color: tokens.rimBlue},
  {startX: -120, startY: 800, endX: 600, endY: 660, rotationDeg: 16, length: 140, color: tokens.rimGreen},
  {startX: 960, startY: -100, endX: 960, endY: 300, rotationDeg: 90, length: 120, color: tokens.rimCyan},
];

export const Spark: React.FC<{
  config: SparkConfig;
  innerRef: (el: HTMLDivElement | null) => void;
}> = ({config, innerRef}) => (
  <div
    ref={innerRef}
    style={{
      position: 'absolute',
      left: config.startX,
      top: config.startY,
      width: config.length,
      height: 3,
      borderRadius: 2,
      background: `linear-gradient(90deg, transparent, ${config.color}, #FFFFFF, transparent)`,
      filter: `blur(1px) drop-shadow(0 0 10px ${config.color})`,
      transform: `translate(-50%, -50%) rotate(${config.rotationDeg}deg)`,
      opacity: 0,
    }}
  />
);
