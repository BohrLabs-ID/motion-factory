import React from 'react';
import {CX, CY, tokens} from '../playMarkTokens';

export const ASSEMBLY_RING_COUNT = 3;

// Rounded-triangle play glyph, centroid parked at the SVG centre (180,180).
const TRI = '131,100 131,260 279,180';
// Folded top-left corner (paper-fold): corner P peeled back across crease A-B
// to the reflected flap A-B-P', with the exposed notch P-A-B beneath it.
const FLAP = '187,128 131,168 195,190';
const NOTCH = '131,100 187,128 131,168';

export type MarkRefs = {
  markGroup: (el: HTMLDivElement | null) => void;
  glow: (el: HTMLDivElement | null) => void;
  wipeRect: (el: SVGRectElement | null) => void;
  glint: (el: HTMLDivElement | null) => void;
  setAssemblyRingRef: (i: number) => (el: HTMLDivElement | null) => void;
};

const centered = (extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: CX,
  top: CY,
  transform: 'translate(-50%, -50%)',
  ...extra,
});

// F · Play-mark (white silhouette → teal→blue gradient wipe) with folded corner.
// G · Assembly rings that pulse outward on ignition.
export const PlayMark: React.FC<{refs: MarkRefs}> = ({refs}) => (
  <>
    {/* Assembly rings — pulse outward from the mark on ignition. */}
    {Array.from({length: ASSEMBLY_RING_COUNT}).map((_, i) => (
      <div
        key={i}
        ref={refs.setAssemblyRingRef(i)}
        style={centered({
          width: 320,
          height: 320,
          borderRadius: '50%',
          border: `2px solid ${tokens.logoTeal}`,
          transform: 'translate(-50%, -50%) scale(0.8)',
          opacity: 0,
        })}
      />
    ))}

    {/* Soft glow bubble behind the mark. */}
    <div
      ref={refs.glow}
      style={centered({
        width: 460,
        height: 460,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(79,214,160,0.45) 0%, rgba(42,127,255,0.18) 45%, rgba(42,127,255,0) 70%)`,
        transform: 'translate(-50%, -50%) scale(0)',
        opacity: 0,
      })}
    />

    {/* The mark itself — forms in white, then fills with the logo gradient. */}
    <div ref={refs.markGroup} style={centered({width: 360, height: 360, opacity: 0})}>
      <svg width={360} height={360} viewBox="0 0 360 360" style={{overflow: 'visible'}}>
        <defs>
          <linearGradient id="pmLogoGrad" x1="0" y1="1" x2="1" y2="0.15">
            <stop offset="0%" stopColor={tokens.logoTeal} />
            <stop offset="100%" stopColor={tokens.logoBlue} />
          </linearGradient>
          {/* Wipe mask: a rotated white bar sweeps L→R revealing the gradient. */}
          <mask id="pmWipe">
            <rect x="0" y="0" width="360" height="360" fill="black" />
            <rect
              ref={refs.wipeRect}
              x={-700}
              y={-120}
              width={800}
              height={620}
              fill="white"
              transform="rotate(-22 100 180)"
            />
          </mask>
        </defs>

        {/* White/grey base silhouette with a soft drop shadow. */}
        <polygon
          points={TRI}
          fill="#e9edf6"
          stroke="#e9edf6"
          strokeWidth={34}
          strokeLinejoin="round"
          style={{filter: 'drop-shadow(0 10px 22px rgba(0,0,0,0.45))'}}
        />

        {/* Gradient fill, revealed by the wipe on ignition. */}
        <polygon
          points={TRI}
          fill="url(#pmLogoGrad)"
          stroke="url(#pmLogoGrad)"
          strokeWidth={34}
          strokeLinejoin="round"
          mask="url(#pmWipe)"
        />

        {/* Folded corner: shadowed notch + lighter 3D flap. */}
        <polygon points={NOTCH} fill="rgba(20,27,48,0.55)" />
        <polygon
          points={FLAP}
          fill="#f6f9ff"
          stroke="rgba(0,0,0,0.12)"
          strokeWidth={1}
          style={{filter: 'drop-shadow(-2px 3px 4px rgba(0,0,0,0.35))'}}
        />
      </svg>

      {/* Corner glint — a light sweep across the fold. */}
      <div
        ref={refs.glint}
        style={{
          position: 'absolute',
          left: 150,
          top: 120,
          width: 70,
          height: 6,
          borderRadius: 3,
          background: `linear-gradient(90deg, transparent, ${tokens.white}, transparent)`,
          filter: 'blur(1px)',
          transform: 'rotate(-38deg)',
          opacity: 0,
        }}
      />
    </div>
  </>
);
