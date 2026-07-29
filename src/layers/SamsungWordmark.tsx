import React from 'react';
import {CX, CY, GLYPH_SCALE, GLYPH_VIEWBOX_W, GLYPH_VIEWBOX_H, LETTERS, WORDMARK_BBOX, tokens} from '../samsungWordmarkTokens';

export const NODE_COUNT = 3;

export type WordmarkRefs = {
  setGroupRef: (i: number) => (el: SVGGElement | null) => void;
  setTraceRef: (i: number) => (el: SVGPathElement | null) => void;
  setSlotRef: (i: number) => (el: SVGRectElement | null) => void;
  setFloodRef: (i: number) => (el: SVGRectElement | null) => void;
  setNodeRef: (i: number, k: number) => (el: SVGCircleElement | null) => void;
  wipeRect: (el: SVGRectElement | null) => void;
  sheen: (el: SVGRectElement | null) => void;
  glow: (el: HTMLDivElement | null) => void;
  shadow: (el: HTMLDivElement | null) => void;
  wordmarkGroup: (el: HTMLDivElement | null) => void;
};

const RENDER_W = GLYPH_VIEWBOX_W * GLYPH_SCALE;
const RENDER_H = GLYPH_VIEWBOX_H * GLYPH_SCALE;

const centered = (extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: CX,
  top: CY,
  transform: 'translate(-50%, -50%)',
  ...extra,
});

// C · Letter contours (traced), D · ink flood fill, E · kerning offset,
// F · ignition sheen sweep, G · glow bloom + contact shadow.
export const SamsungWordmark: React.FC<{refs: WordmarkRefs}> = ({refs}) => (
  <>
    {/* Contact shadow, grounding the wordmark. */}
    <div
      ref={refs.shadow}
      style={centered({
        top: CY + RENDER_H / 2 - 10,
        width: RENDER_W * 0.7,
        height: 36,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(20,24,34,0.28) 0%, rgba(20,24,34,0) 72%)',
        opacity: 0,
      })}
    />

    {/* Ambient glow bloom behind the mark. */}
    <div
      ref={refs.glow}
      style={centered({
        width: RENDER_W * 0.75,
        height: RENDER_H * 2.4,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(59,91,219,0.35) 0%, rgba(59,91,219,0.12) 45%, rgba(59,91,219,0) 72%)`,
        transform: 'translate(-50%, -50%) scale(0)',
        opacity: 0,
      })}
    />

    <div ref={refs.wordmarkGroup} style={centered({width: RENDER_W, height: RENDER_H})}>
      <svg
        width={RENDER_W}
        height={RENDER_H}
        viewBox={`0 0 ${GLYPH_VIEWBOX_W} ${GLYPH_VIEWBOX_H}`}
        style={{overflow: 'visible', display: 'block'}}
      >
        <defs>
          <linearGradient id="samsungIgniteGrad" x1="0" y1="1" x2="1" y2="0.1">
            <stop offset="0%" stopColor={tokens.igniteFrom} />
            <stop offset="100%" stopColor={tokens.igniteTo} />
          </linearGradient>
          <linearGradient id="samsungSheenGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={tokens.sheen} stopOpacity={0} />
            <stop offset="50%" stopColor={tokens.sheen} stopOpacity={0.95} />
            <stop offset="100%" stopColor={tokens.sheen} stopOpacity={0} />
          </linearGradient>

          {LETTERS.map((l, i) => (
            <clipPath id={`samsungLetterClip-${i}`} key={i}>
              <path d={l.d} />
            </clipPath>
          ))}
          <clipPath id="samsungWordmarkClip">
            {LETTERS.map((l, i) => (
              <path d={l.d} key={i} />
            ))}
          </clipPath>

          {/* Diagonal wipe: a rotated white bar sweeps across, revealing the
              ignite-gradient rect underneath through samsungWordmarkClip. */}
          <mask id="samsungIgniteWipe">
            <rect x={0} y={0} width={GLYPH_VIEWBOX_W} height={GLYPH_VIEWBOX_H} fill="black" />
            {/* Wide rect: its trailing (left) edge never catches the glyphs, so
                only the leading (right) edge sweeps — a permanent reveal, not
                a passing band. */}
            <rect
              ref={refs.wipeRect}
              x={-420}
              y={-40}
              width={400}
              height={110}
              fill="white"
              transform={`rotate(-20 ${GLYPH_VIEWBOX_W / 2} ${GLYPH_VIEWBOX_H / 2})`}
            />
          </mask>
        </defs>

        {LETTERS.map((letter, i) => {
          const w = letter.bbox.maxX - letter.bbox.minX;
          const h = letter.bbox.maxY - letter.bbox.minY;
          return (
            <g key={i} ref={refs.setGroupRef(i)} style={{transformBox: 'fill-box', transformOrigin: 'center'}}>
              {/* Blueprint letter-slot guide (Beat 1), dissolves on the kerning snap (Beat 4). */}
              <rect
                ref={refs.setSlotRef(i)}
                x={letter.bbox.minX - 1.2}
                y={letter.bbox.minY - 1.2}
                width={w + 2.4}
                height={h + 2.4}
                fill="none"
                stroke={tokens.gridLine}
                strokeWidth={0.3}
                strokeDasharray="1.4 1"
                opacity={0}
              />

              {/* Ink flood — clipped to the glyph silhouette, grows bottom-up (Beat 3). */}
              <g clipPath={`url(#samsungLetterClip-${i})`}>
                <rect
                  ref={refs.setFloodRef(i)}
                  x={letter.bbox.minX}
                  y={letter.bbox.maxY}
                  width={w}
                  height={0}
                  fill={tokens.flood}
                />
              </g>

              {/* Traveling contour trace (Beat 2) — fades out as the flood fills. */}
              <path
                ref={refs.setTraceRef(i)}
                d={letter.d}
                fill="none"
                stroke={tokens.trace}
                strokeWidth={0.55}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={letter.length}
                strokeDashoffset={letter.length}
              />

              {/* Construction nodes — consumed by the trace as it passes. */}
              {letter.nodes.map((pt, k) => (
                <circle
                  key={k}
                  ref={refs.setNodeRef(i, k)}
                  cx={pt[0]}
                  cy={pt[1]}
                  r={0.85}
                  fill={tokens.trace}
                  opacity={0}
                />
              ))}
            </g>
          );
        })}

        {/* Ignition overlay — diagonal color wipe + sheen glint, clipped to the
            full (settled) wordmark silhouette (Beat 5). */}
        <g clipPath="url(#samsungWordmarkClip)">
          <rect
            x={WORDMARK_BBOX.minX}
            y={WORDMARK_BBOX.minY}
            width={WORDMARK_BBOX.maxX - WORDMARK_BBOX.minX}
            height={WORDMARK_BBOX.maxY - WORDMARK_BBOX.minY}
            fill="url(#samsungIgniteGrad)"
            mask="url(#samsungIgniteWipe)"
          />
          <rect
            ref={refs.sheen}
            x={-14}
            y={-10}
            width={10}
            height={60}
            fill="url(#samsungSheenGrad)"
            transform={`rotate(-24 ${GLYPH_VIEWBOX_W / 2} ${GLYPH_VIEWBOX_H / 2})`}
            opacity={0}
          />
        </g>
      </svg>
    </div>
  </>
);
