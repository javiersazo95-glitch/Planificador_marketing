// Entrada propia del reel «La segunda puerta» (no carga los demás reels: renderiza más rápido).
import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { ReelPuerta, PUERTA_FRAMES } from './reel_puerta.jsx';

registerRoot(() => <Composition id="ReelPuerta" component={ReelPuerta} width={1080} height={1920} fps={30} durationInFrames={PUERTA_FRAMES} />);
