// Recorridos públicos de la web de pruebas para el video del ecosistema (21-dic-2026). Solo navega y captura: no escribe datos.
// Uso: node estudio/capturar_ecosistema.mjs <recorrido> [vista]   (vista: celular | escritorio)
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const BASE = 'https://dev-repuestop.repuestop.cl';
const OUT = 'contenido/2026-12-21-video-ecosistema/capturas/web/recorridos';
mkdirSync(OUT, { recursive: true });
const [recorrido = 'patente', vista = 'celular'] = process.argv.slice(2);
const VISTAS = {
  celular: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  escritorio: { viewport: { width: 1440, height: 810 }, deviceScaleFactor: 2 },
};
const nav = await chromium.launch({ channel: 'msedge' });
const ctx = await nav.newContext({ ...VISTAS[vista], locale: 'es-CL' });
const pag = await ctx.newPage();
const limpiar = async () => {
  await pag.addStyleTag({ content: '.cookie-consent{display:none!important}' });
  const luego = pag.locator('.pp-luego');
  if (await luego.count()) { await luego.first().click().catch(() => {}); await pag.waitForTimeout(800); }
};
let n = 0;
const foto = async (nombre, completa = false) => { await limpiar(); await pag.screenshot({ path: `${OUT}/${recorrido}_${vista}_${String(++n).padStart(2, '0')}_${nombre}.png`, fullPage: completa }); console.log('ok', nombre); };
const ir = async (ruta) => { await pag.goto(BASE + ruta, { waitUntil: 'load', timeout: 60000 }); await pag.waitForTimeout(3500); await limpiar(); };

if (recorrido === 'patente') {
  await ir('/');
  const caja = pag.getByPlaceholder(/patente|ABCD11/i).first();
  await caja.click(); await caja.fill('ABCD11'); await pag.waitForTimeout(600);
  await foto('patente_escrita');
  await pag.getByRole('button', { name: /buscar repuestos/i }).last().click();
  await pag.waitForTimeout(6000);
  await foto('resultado');
  await pag.mouse.wheel(0, 600); await pag.waitForTimeout(1500);
  await foto('resultado_bajo');
  const tarjeta = pag.locator('a[href*="/repuestos/"]').first();
  if (await tarjeta.count()) { await tarjeta.click(); await pag.waitForTimeout(5000); await foto('ficha'); await pag.mouse.wheel(0, 700); await pag.waitForTimeout(1500); await foto('ficha_bajo'); }
} else if (recorrido === 'paginas') {
  for (const r of process.argv.slice(4)) { await ir(r); await foto(r.replace(/^\//, '').replace(/[\/:?=&]/g, '-') || 'inicio', true); }
}
console.log('url', pag.url());
await nav.close();
