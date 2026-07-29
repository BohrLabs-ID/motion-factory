import React from 'react';
import {CX, tokens} from '../playMarkTokens';

export const WORDMARK_TEXT = 'WWW.RENDERFOREST.COM';

// H · Wordmark — wide letter-spacing, thin caps, rises in from below the mark.
// One span per letter so the reveal can stagger left-to-right.
export const PlayWordmark: React.FC<{
  setLetterRef: (i: number) => (el: HTMLSpanElement | null) => void;
}> = ({setLetterRef}) => (
  <div
    style={{
      position: 'absolute',
      left: CX,
      top: 760,
      transform: 'translateX(-50%)',
      display: 'flex',
      fontFamily: tokens.fontFamily,
      fontWeight: 300,
      fontSize: 34,
      letterSpacing: '0.5em',
      // shift half a letter-space so the block optically centres despite the
      // trailing tracking on the last glyph.
      paddingLeft: '0.5em',
      color: tokens.wordmark,
      whiteSpace: 'pre',
    }}
  >
    {WORDMARK_TEXT.split('').map((char, i) => (
      <span
        key={`${char}-${i}`}
        ref={setLetterRef(i)}
        style={{
          display: 'inline-block',
          opacity: 0,
          transform: 'translateY(8px)',
        }}
      >
        {char}
      </span>
    ))}
  </div>
);
