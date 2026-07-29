import React from 'react';
import {AbsoluteFill} from 'remotion';
import {tokens} from '../tokens';

export const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 45%, ${tokens.colorBgCenter} 0%, ${tokens.colorBgEdge} 100%)`,
    }}
  />
);
