// Exporta la lamina de personajes del enfoque nuevo del capitulo 1 (Chrome + playwright).
// Uso: node estudio/render_nuevos.mjs [carpeta_salida]
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { mkdirSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const salida = resolve(process.argv[2] || join(aqui, 'out/comic'));
mkdirSync(join(salida, 'recortes'), { recursive: true });

const tmp = join(aqui, 'out/nuevos_ssr.mjs');
await build({
  stdin: {
    contents: `import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LaminaCap1Nuevo, CarasNuevos } from './nuevos.jsx';
import { Escena1N, Escena2N, Escena3N, Escena7N, Escena8N } from './cap1n.jsx';
const C = { LaminaCap1Nuevo, CarasNuevos, Escena1N, Escena2N, Escena3N, Escena7N, Escena8N };
export const html = (n, p = {}) => renderToStaticMarkup(React.createElement(C[n], p));`,
    resolveDir: join(aqui, 'src/comic'), loader: 'jsx',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: tmp, logLevel: 'error',
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
});
const m = await import(pathToFileURL(tmp).href);

const nav = await chromium.launch({ channel: 'chrome', args: ['--disable-gpu'] }); // sin GPU: evita lineas finas en las esquinas redondeadas
const pag = await nav.newPage();
const foto = async (cuerpo, ancho, alto, archivo, transparente = false) => {
  await pag.setViewportSize({ width: ancho, height: alto });
  await pag.setContent(`<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,600;0,700;0,800;1,800&family=Montserrat:wght@700&family=Patrick+Hand&display=swap" rel="stylesheet"><style>html,body{margin:0;width:${ancho}px;height:${alto}px;position:relative;overflow:hidden}</style><body>${cuerpo}</body>`, { waitUntil: 'networkidle' });
  await pag.evaluate(() => document.fonts.ready);
  await pag.screenshot({ path: join(salida, archivo), omitBackground: transparente });
  console.log(join(salida, archivo));
};

if (process.argv[3] === 'escenas') { await foto(m.html('Escena1N'), 1080, 1920, 'cap1n_escena1.png'); await foto(m.html('Escena2N'), 1080, 1920, 'cap1n_escena2.png'); await foto(m.html('Escena3N', { pantalla: 'data:image/png;base64,' + readFileSync(join(aqui, 'public/comic/fallas_arriba.png'), 'base64') }), 1080, 1920, 'cap1n_escena3.png'); await foto(m.html('Escena7N'), 1080, 1920, 'cap1n_escena7.png'); await foto(m.html('Escena8N'), 1080, 1920, 'cap1n_escena8.png'); await nav.close(); rmSync(tmp); process.exit(0); }
await foto(m.html('LaminaCap1Nuevo'), 1880, 1180, 'cap1n_personajes.png');
await foto(m.html('CarasNuevos'), 1800, 720, 'cap1n_caras.png');
await nav.close();
rmSync(tmp);
