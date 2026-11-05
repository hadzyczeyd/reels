import React from 'react';
import {Composition} from 'remotion';
import {Reel, DURATION} from './Reel';
import {Cover} from './Cover';
import {Promo} from './Promo';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={Math.round(DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reel60" component={Reel} durationInFrames={Math.round(DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Promo" component={Promo} durationInFrames={1} fps={30} width={1080} height={1350} />
    <Composition id="Cover" component={Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);
