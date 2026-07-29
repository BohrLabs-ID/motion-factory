import React from 'react';
import {IMPACT_X, IMPACT_Y, tokens} from '../sparkTokens';

export const LINE1 = 'MINIMAL LOGO PACK';
export const LINE2 = 'YOUR TAGLINE HERE';

export type CharMeta = {char: string; line: 1 | 2; isSpace: boolean};

// Flat, globally-indexed char list so the master can drive a shuffled,
// out-of-order char-stagger across both lines.
export const CHARS: CharMeta[] = [
  ...LINE1.split('').map((c) => ({char: c, line: 1 as const, isSpace: c === ' '})),
  ...LINE2.split('').map((c) => ({char: c, line: 2 as const, isSpace: c === ' '})),
];
export const LINE1_LEN = LINE1.length;

export type TaglineRefs = {
  line1: (el: HTMLDivElement | null) => void;
  line2: (el: HTMLDivElement | null) => void;
  setCharRef: (i: number) => (el: HTMLSpanElement | null) => void;
};

const charSpan = (meta: CharMeta, ref: (el: HTMLSpanElement | null) => void, key: number) => (
  <span
    key={key}
    ref={ref}
    style={{
      display: 'inline-block',
      opacity: meta.isSpace ? 1 : 0,
      transform: 'translateX(0px)',
      willChange: 'transform, opacity',
    }}
  >
    {meta.char === ' ' ? ' ' : meta.char}
  </span>
);

// F · Tagline block, to the right of the badge — two lines, per-char spans.
export const Tagline: React.FC<{refs: TaglineRefs}> = ({refs}) => (
  <div
    style={{
      position: 'absolute',
      left: IMPACT_X + 208,
      top: IMPACT_Y,
      transform: 'translateY(-50%)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      whiteSpace: 'pre',
    }}
  >
    <div
      ref={refs.line1}
      style={{
        fontFamily: tokens.fontCondensed,
        fontWeight: 800,
        fontSize: 70,
        lineHeight: 1,
        color: tokens.textPrimary,
        letterSpacing: 2,
      }}
    >
      {LINE1.split('').map((_, i) => charSpan(CHARS[i], refs.setCharRef(i), i))}
    </div>
    <div
      ref={refs.line2}
      style={{
        fontFamily: tokens.fontStack,
        fontWeight: 300,
        fontSize: 27,
        lineHeight: 1,
        color: tokens.textSecondary,
        letterSpacing: 10,
      }}
    >
      {LINE2.split('').map((_, i) =>
        charSpan(CHARS[LINE1_LEN + i], refs.setCharRef(LINE1_LEN + i), LINE1_LEN + i),
      )}
    </div>
  </div>
);
