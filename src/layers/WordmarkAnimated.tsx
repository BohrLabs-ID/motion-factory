import React from 'react';
import {tokens} from '../transitionTokens';

export const WORDMARK_TEXT = 'COMPANY';

export type LetterState = {opacity: number; y: number; blur: number};

// "COMPANY" wordmark for the M-phase reveal: per-letter opacity/blur/
// offset driven by frame-computed values from the parent (Section 7,
// 5.3-5.7s beat), plus a brief chromatic-fringe filter on the whole
// group for the "scramble" glitch read.
export const WordmarkAnimated: React.FC<{letters: LetterState[]; groupFilter: string}> = ({letters, groupFilter}) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      top: 820,
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 14,
      fontFamily: tokens.fontFamily,
      fontWeight: 300,
      fontSize: 42,
      letterSpacing: '0.35em',
      color: tokens.wordmark,
      filter: groupFilter,
    }}
  >
    {WORDMARK_TEXT.split('').map((char, i) => {
      const state = letters[i] ?? {opacity: 0, y: 10, blur: 4};
      return (
        <span
          key={`${char}-${i}`}
          style={{
            display: 'inline-block',
            opacity: state.opacity,
            transform: `translateY(${state.y}px)`,
            filter: `blur(${state.blur}px)`,
          }}
        >
          {char}
        </span>
      );
    })}
  </div>
);
