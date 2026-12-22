// Saca cuadros sueltos del video del ecosistema para revisarlos (prepara el proyecto una sola vez).
// node estudio/cuadros_eco.mjs <segundo> [segundo...]  -> estudio/out/eco_cuadros/t<seg>.png y una hoja
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill, openBrowser } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(raiz, 'out/eco_cuadros');
mkdirSync(OUT, { recursive: true });
const EDGE = process.env.NAVEGADOR || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const serveUrl = await bundle({ entryPoint: path.join(raiz, 'src/eco_index.jsx'), publicDir: path.join(raiz, 'public') });
const comp = await selectComposition({ serveUrl, id: 'Ecosistema', browserExecutable: EDGE, chromiumOptions: { gl: 'angle' } });
const segs = process.argv.slice(2).map(Number);
const nav = await openBrowser('chrome', { browserExecutable: EDGE, chromiumOptions: { gl: 'angle' } });
for (const t of segs) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(t * 30));
  await renderStill({ composition: comp, serveUrl, frame, output: path.join(OUT, `t${String(t).replace('.', '_')}.png`), browserExecutable: EDGE, chromiumOptions: { gl: 'angle' }, scale: Number(process.env.ESCALA || 0.5), puppeteerInstance: nav });
  console.log('ok', t);
}
await nav.close();
