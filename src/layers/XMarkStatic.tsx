import React from 'react';
import {tokens as xTokens} from '../tokens';

// The completed "X Company" mark, held statically then instantly hidden
// at the hard cut (Section 7, 0.0-3.6s). Visually matches the finished
// state built up in XStructure.tsx / XCompanyReveal.tsx, but rendered
// as a pure function of a single `opacity` prop — no build-in animation,
// since this clip opens already holding the finished mark.

const BAR_WIDTH = 760;
const BAR_HEIGHT = 46;

const barOuterStyle = (rotationDeg: number): React.CSSProperties => ({
  position: 'absolute',
  left: '50%',
  top: '44%',
  width: BAR_WIDTH,
  height: BAR_HEIGHT,
  transform: `translate(-50%, -50%) rotate(${rotationDeg}deg)`,
});

const glassStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 10,
  background: `linear-gradient(115deg, ${xTokens.glassHighlight} 0%, ${xTokens.glassBase} 55%, ${xTokens.glassHighlight} 100%)`,
};

const edgeStyle = (color: string, atTop: boolean): React.CSSProperties => ({
  position: 'absolute',
  left: 0,
  right: 0,
  [atTop ? 'top' : 'bottom']: 0,
  height: 4,
  borderRadius: 2,
  background: color,
  boxShadow: `0 0 16px ${color}, 0 0 32px ${color}`,
});

export const XMarkStatic: React.FC<{opacity: number}> = ({opacity}) => (
  <div style={{position: 'absolute', inset: 0, opacity}}>
    <div style={barOuterStyle(-45)}>
      <div style={{position: 'absolute', inset: 0}}>
        <div style={glassStyle} />
        <div style={edgeStyle(xTokens.rimCyan, true)} />
        <div style={edgeStyle(xTokens.rimOrange, false)} />
      </div>
    </div>
    <div style={barOuterStyle(45)}>
      <div style={{position: 'absolute', inset: 0}}>
        <div style={glassStyle} />
        <div style={edgeStyle(xTokens.rimBlue, true)} />
        <div style={edgeStyle(xTokens.rimGreen, false)} />
      </div>
    </div>

    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: 820,
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 14,
        fontFamily: xTokens.fontFamily,
        fontWeight: 300,
        fontSize: 42,
        letterSpacing: '0.35em',
        color: xTokens.wordmark,
      }}
    >
      {'COMPANY'.split('').map((char, i) => (
        <span key={`${char}-${i}`}>{char}</span>
      ))}
    </div>
  </div>
);
