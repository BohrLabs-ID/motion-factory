import React from 'react';
import {Composition} from 'remotion';
import {XCompanyReveal} from './XCompanyReveal';
import {XToMTransition} from './XToMTransition';
import {PlayMarkBuild} from './PlayMarkBuild';
import {SparkBurstBadge} from './SparkBurstBadge';
import {AndalLogoBuild} from './AndalLogoBuild';
import {AndalShineIntro} from './AndalShineIntro';
import {SamsungWordmarkIgnition} from './SamsungWordmarkIgnition';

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
      <Composition
        id="AndalShineIntro"
        component={AndalShineIntro}
        durationInFrames={390}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="SamsungWordmarkIgnition"
        component={SamsungWordmarkIgnition}
        durationInFrames={660}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
