// Entrada del video del ecosistema (21-dic-2026), 16:9.
import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { VideoEcosistema, TOTAL, FPS } from './video_ecosistema.jsx';

const Raiz = () => <Composition id="Ecosistema" component={VideoEcosistema} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />;
registerRoot(Raiz);
