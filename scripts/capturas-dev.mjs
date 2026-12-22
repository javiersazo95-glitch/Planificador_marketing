#!/usr/bin/env node
// Capturas de paginas PUBLICAS de la web de pruebas (dev), sin iniciar sesion y sin escribir datos.
// Uso: node scripts/capturas-dev.mjs --destino=contenido/<pieza>/capturas/web [--rutas=/,/tiendas] [--vista=escritorio|celular|ambas] [--completa]
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, def) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || `--${n}=${def}`).split('=').slice(1).join('=');
const destino = join(raiz, arg('destino', 'capturas-tmp/dev'));
const BASE = arg('base', 'https://dev-repuestop.repuestop.cl');
const rutas = arg('rutas', '/').split(',');
const vista = arg('vista', 'ambas');
const completa = process.argv.includes('--completa');
const VISTAS = {
  escritorio: { viewport: { width: 1440, height: 810 }, deviceScaleFactor: 2 },
  celular: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
};

mkdirSync(destino, { recursive: true });
const nav = await chromium.launch({ channel: 'msedge' });
for (const [nombre, opciones] of Object.entries(VISTAS)) {
  if (vista !== 'ambas' && vista !== nombre) continue;
  const ctx = await nav.newContext({ ...opciones, locale: 'es-CL' });
  const pag = await ctx.newPage();
  for (const r of rutas) {
    const archivo = join(destino, `${nombre}_${r === '/' ? 'inicio' : r.replace(/^\//, '').replace(/[\/:?=&]/g, '-')}.png`);
    try {
      await pag.goto(BASE + r, { waitUntil: 'load', timeout: 60000 });
      // El aviso de almacenamiento se oculta solo en la captura (no se acepta nada).
      await pag.addStyleTag({ content: '.cookie-consent{display:none!important}' });
      await pag.waitForTimeout(3500);
      // La invitación a ver planes muestra precios: se cierra con «Ahora no».
      const luego = pag.locator('.pp-luego');
      if (await luego.count()) { await luego.first().click().catch(() => {}); await pag.waitForTimeout(900); }
      await pag.addStyleTag({ content: '.cookie-consent{display:none!important}' });
      await pag.screenshot({ path: archivo, fullPage: completa });
      console.log('ok', archivo);
    } catch (e) { console.error('fallo', r, e.message.split('\n')[0]); }
  }
  await ctx.close();
}
await nav.close();
