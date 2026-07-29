import React from 'react';
import {tokens} from '../tokens';

export type XStructureRefs = {
  cameraRig: (el: HTMLDivElement | null) => void;
  xGroup: (el: HTMLDivElement | null) => void;
  barABuild: (el: HTMLDivElement | null) => void;
  barAEdgeTop: (el: HTMLDivElement | null) => void;
  barAEdgeBottom: (el: HTMLDivElement | null) => void;
  barAGlass: (el: HTMLDivElement | null) => void;
  barBBuild: (el: HTMLDivElement | null) => void;
  barBEdgeTop: (el: HTMLDivElement | null) => void;
  barBEdgeBottom: (el: HTMLDivElement | null) => void;
  barBGlass: (el: HTMLDivElement | null) => void;
};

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

// buildWrap scales in from one end (transformOrigin left) to simulate the
// bar "extruding" into place during the 0.8-2.0s build phase.
const buildWrapStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  transformOrigin: '0% 50%',
  transform: 'scaleX(0)',
};

const faceStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 8,
  background: 'linear-gradient(180deg, rgba(70, 110, 200, 0.85) 0%, rgba(30, 55, 130, 0.85) 50%, rgba(70, 110, 200, 0.85) 100%)',
};

const glassOverlayStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 10,
  background: `linear-gradient(115deg, ${tokens.glassHighlight} 0%, ${tokens.glassBase} 55%, ${tokens.glassHighlight} 100%)`,
  opacity: 0,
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
  opacity: 0,
});

// Two crossing extruded "bars" forming the X, wrapped in a camera rig that
// rotates from a low 3/4 angle down to flat front-on (Section 6/7, Layers 3-6).
export const XStructure: React.FC<{refs: XStructureRefs}> = ({refs}) => {
  return (
    <div
      ref={refs.cameraRig}
      style={{
        position: 'absolute',
        inset: 0,
        transformStyle: 'preserve-3d',
        transformOrigin: '50% 100%',
      }}
    >
      <div ref={refs.xGroup} style={{position: 'absolute', inset: 0}}>
        {/* Bar A: top-left to bottom-right, cyan/orange rim */}
        <div style={barOuterStyle(-45)}>
          <div ref={refs.barABuild} style={buildWrapStyle}>
            <div style={faceStyle} />
            <div ref={refs.barAGlass} style={glassOverlayStyle} />
            <div ref={refs.barAEdgeTop} style={edgeStyle(tokens.rimCyan, true)} />
            <div ref={refs.barAEdgeBottom} style={edgeStyle(tokens.rimOrange, false)} />
          </div>
        </div>

        {/* Bar B: top-right to bottom-left, blue/green rim */}
        <div style={barOuterStyle(45)}>
          <div ref={refs.barBBuild} style={buildWrapStyle}>
            <div style={faceStyle} />
            <div ref={refs.barBGlass} style={glassOverlayStyle} />
            <div ref={refs.barBEdgeTop} style={edgeStyle(tokens.rimBlue, true)} />
            <div ref={refs.barBEdgeBottom} style={edgeStyle(tokens.rimGreen, false)} />
          </div>
        </div>
      </div>
    </div>
  );
};
