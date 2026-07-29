import React from 'react';
import {tokens} from '../tokens';

export const WORDMARK_TEXT = 'COMPANY';

// "COMPANY" wordmark, one span per letter so the master timeline can
// stagger a decode-style reveal (opacity/blur/offset) across characters
// (Section 6, Layer 8 / Section 7, 4.2-4.7s beat).
export const Wordmark: React.FC<{
  setLetterRef: (i: number) => (el: HTMLSpanElement | null) => void;
}> = ({setLetterRef}) => {
  return (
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
      }}
    >
      {WORDMARK_TEXT.split('').map((char, i) => (
        <span
          key={`${char}-${i}`}
          ref={setLetterRef(i)}
          style={{display: 'inline-block', opacity: 0, filter: 'blur(4px)', transform: 'translateY(10px)'}}
        >
          {char}
        </span>
      ))}
    </div>
  );
};
