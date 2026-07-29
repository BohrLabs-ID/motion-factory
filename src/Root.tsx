import React from 'react';
import {Composition} from 'remotion';
import {XCompanyReveal} from './XCompanyReveal';
import {XToMTransition} from './XToMTransition';
import {PlayMarkBuild} from './PlayMarkBuild';
import {SparkBurstBadge} from './SparkBurstBadge';
import {AndalLogoBuild} from './AndalLogoBuild';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="XCompanyReveal"
        component={XCompanyReveal}
        durationInFrames={354}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="XToMTransition"
        component={XToMTransition}
        durationInFrames={687}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="PlayMarkBuild"
        component={PlayMarkBuild}
        durationInFrames={990}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="SparkBurstBadge"
        component={SparkBurstBadge}
        durationInFrames={372}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="AndalLogoBuild"
        component={AndalLogoBuild}
        durationInFrames={990}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
