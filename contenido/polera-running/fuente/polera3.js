// Polera RepuesTop v2: 3 opciones (A Noche, B Dorsal, C Velocidad) con maqueta realista.
const fs = require('fs'), opentype = require('opentype.js');
const { Resvg } = require('@resvg/resvg-js');
const OUT = process.argv[2];
const REPO = 'C:/ProyectoRepuestop/Planificador_marketing';
const FS = __dirname + '/node_modules/@fontsource/';
const F = {
  M: opentype.loadSync('C:/Windows/Fonts/Montserrat-Bold.otf'),
  BCI: opentype.loadSync(FS + 'barlow-condensed/files/barlow-condensed-latin-800-italic.woff'),
  BC9I: opentype.loadSync(FS + 'barlow-condensed/files/barlow-condensed-latin-900-italic.woff'),
  BC7: opentype.loadSync(FS + 'barlow-condensed/files/barlow-condensed-latin-700-normal.woff'),
};
const C = { azul: '#0F4EC2', noche: '#1B2440', gris: '#3B4A5E', amarillo: '#F8C805', blanco: '#FFFFFF' };

function txt(s, font, size, x, y, fill, { anchor = 'middle', ls = 0, op = 1 } = {}) {
  const gl = font.stringToGlyphs(s), sc = size / font.unitsPerEm;
  let w = 0; gl.forEach((g, i) => w += g.advanceWidth * sc + (i < gl.length - 1 ? ls : 0));
  let cx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x, d = '';
  gl.forEach(g => { d += g.getPath(cx, y, size).toPathData(2); cx += g.advanceWidth * sc + ls; });
  return `<path d="${d}" fill="${fill}" opacity="${op}"/>`;
}
function wordmark(size, x, y, c1, c2) {
  const f = F.M, a = f.getAdvanceWidth('Repues', size), b = f.getAdvanceWidth('Top', size), x0 = x - (a + b) / 2;
  return `<path d="${f.getPath('Repues', x0, y, size).toPathData(2)}" fill="${c1}"/><path d="${f.getPath('Top', x0 + a, y, size).toPathData(2)}" fill="${c2}"/>`;
}
const inner = f => fs.readFileSync(f, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const ICO = { b: inner(REPO + '/.claude/skills/publicidad-repuestop/plantillas/assets/logo_icono_blanco.svg'), c: inner(REPO + '/.claude/skills/publicidad-repuestop/plantillas/assets/logo_icono.svg') };
const icono = (cx, y, w, v = 'b') => `<svg x="${cx - w / 2}" y="${y}" width="${w}" height="${w * 1463 / 2614}" viewBox="187 98 2614 1463">${ICO[v]}</svg>`;
const qr = JSON.parse(fs.readFileSync(REPO + '/contenido/polera-running/fuente/qr_repuestop_simple.path.txt', 'utf8'));
const qrSvg = (x, y, s, col = C.noche) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 ${qr.N} ${qr.N}" shape-rendering="crispEdges"><path fill="${col}" d="${qr.d}"/></svg>`;

// ---------- maqueta ----------
const NECK_F = 'C262 100 338 100 368 58', NECK_B = 'C265 78 335 78 368 58';
const sil = n => `M232 58 ${n} C395 64 425 72 448 84 C492 106 530 150 560 196 L508 250 C490 236 470 226 452 222 C450 300 452 520 460 676 C360 690 240 690 140 676 C148 520 150 300 148 222 C130 226 110 236 92 250 L40 196 C70 150 108 106 152 84 C175 72 205 64 232 58 Z`;
const MANGA_IZQ = 'M246 70 C212 118 170 170 148 222 C130 226 110 236 92 250 L40 196 C70 150 108 106 152 84 C175 72 205 64 232 58 Z';
const MANGA_DER = 'M354 70 C388 118 430 170 452 222 C470 226 490 236 508 250 L560 196 C530 150 492 106 448 84 C425 72 395 64 368 58 Z';
const COST_IZQ = 'M246 70 C212 118 170 170 148 222', COST_DER = 'M354 70 C388 118 430 170 452 222';

function maqueta(lado, arte, { cuello = C.noche, sombra = true, interiorCuello = '#0d1430' } = {}) {
  const fr = lado === 'frente', s = sil(fr ? NECK_F : NECK_B), id = Math.random().toString(36).slice(2, 7);
  const interior = fr ? `<path d="M232 58 C262 72 338 72 368 58 ${'C338 100 262 100 232 58'}Z" fill="${interiorCuello}"/>` : '';
  const neck = fr ? NECK_F : NECK_B;
  const tela = sombra ? `
    <rect width="600" height="720" fill="url(#lat${id})"/>
    <g filter="url(#bl${id})" fill="none" stroke-linecap="round" opacity="${arte.claro ? 0.45 : 1}">
      <path d="M180 250 C220 300 230 380 214 450" stroke="#000" stroke-opacity=".10" stroke-width="16"/>
      <path d="M420 260 C392 330 400 420 386 500" stroke="#000" stroke-opacity=".08" stroke-width="14"/>
      <path d="M250 560 C280 600 300 640 292 684" stroke="#000" stroke-opacity=".07" stroke-width="18"/>
      <path d="M330 150 C320 250 330 330 318 420" stroke="#fff" stroke-opacity=".06" stroke-width="22"/>
      <path d="M80 190 C110 170 130 160 150 150" stroke="#000" stroke-opacity=".10" stroke-width="12"/>
      <path d="M520 190 C490 170 470 160 450 150" stroke="#000" stroke-opacity=".10" stroke-width="12"/>
      <path d="M150 668 C250 680 350 680 452 668" stroke="#000" stroke-opacity=".12" stroke-width="10"/>
    </g>
    <path d="${COST_IZQ}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1"/><path d="${COST_DER}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1"/>
    <path d="M40 196 L92 250" stroke="#000" stroke-opacity=".2" stroke-width="5"/><path d="M560 196 L508 250" stroke="#000" stroke-opacity=".2" stroke-width="5"/>
    <path d="M140 672 C240 686 360 686 460 672" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="4"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720"><defs>
    <clipPath id="cp${id}"><path d="${s}"/></clipPath>
    <linearGradient id="lat${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <filter id="bl${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="sh${id}" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#1B2440" flood-opacity=".25"/></filter>
    ${arte.defs || ''}</defs>
    ${sombra ? `<path d="${s}" fill="#888" filter="url(#sh${id})"/>` : ''}
    <g clip-path="url(#cp${id})">${arte.g}${tela}</g>
    ${interior}
    <path d="M232 58 ${neck}" fill="none" stroke="${cuello}" stroke-width="10" stroke-linecap="round"/>
    ${arte.cuelloFilete ? `<path d="M232 58 ${neck}" fill="none" stroke="${arte.cuelloFilete}" stroke-width="1.6" transform="translate(0 5.5)"/>` : ''}
    ${sombra ? `<path d="${s}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>` : ''}</svg>`;
}


// ================= Opción B mejorada: 3 variantes =================
const T = { t1: '#E3ECFC', t2: '#B7CDF4', t3: '#6E98E6', t4: '#2F6AD6' };

// dorsal realista: papel blanco, franja azul, QR, línea para cortar y franja amarilla
function dorsal(cx, top, sombra = true) {
  const w = 184, h = 252, x = cx - w / 2; let s = '';
  if (sombra) s += `<rect x="${x + 2}" y="${top + 5}" width="${w}" height="${h}" rx="7" fill="#1B2440" opacity=".18" filter="url(#dsh)"/>`;
  s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="7" fill="#fff" stroke="#C9D3E3" stroke-width="1"/>`;
  s += `<path d="M${x} ${top + 7} a7 7 0 0 1 7 -7 h${w - 14} a7 7 0 0 1 7 7 v35 h-${w} z" fill="${C.azul}"/>`;
  s += wordmark(19, cx, top + 28, '#fff', '#fff');
  s += qrSvg(cx - 63, top + 52, 126);
  s += txt('ESCANÉAME', F.BC9I, 25, cx, top + 205, C.azul, { ls: 2 });
  s += `<path d="M${x + 6} ${top + 216} H${x + w - 6}" stroke="${C.gris}" stroke-opacity=".45" stroke-width="1" stroke-dasharray="3 3"/>`;
  s += `<path d="M${x} ${top + 221} H${x + w} v${h - 228} a7 7 0 0 1 -7 7 h-${w - 14} a7 7 0 0 1 -7 -7 z" fill="${C.amarillo}"/>`;
  s += txt('repuestop.cl', F.BC7, 15, cx, top + 242, C.noche, { ls: 1.4 });
  [[x + 10, top + 10], [x + w - 10, top + 10], [x + 10, top + h - 10], [x + w - 10, top + h - 10]].forEach(([a, b]) =>
    s += `<circle cx="${a}" cy="${b}" r="3.4" fill="url(#pin)" stroke="#6b7280" stroke-width=".6"/>`);
  return s;
}
const DEFS = `<radialGradient id="pin" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9aa3b2"/></radialGradient>
  <filter id="dsh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>`;
function base(manga = C.azul) {
  return `<rect width="600" height="720" fill="#fff"/><path d="${MANGA_IZQ}" fill="${manga}"/><path d="${MANGA_DER}" fill="${manga}"/>` +
    `<path d="${COST_IZQ}" fill="none" stroke="${C.amarillo}" stroke-width="3"/><path d="${COST_DER}" fill="none" stroke="${C.amarillo}" stroke-width="3"/>` +
    `<path d="M44 200 L96 254" stroke="${C.amarillo}" stroke-width="4"/><path d="M556 200 L504 254" stroke="${C.amarillo}" stroke-width="4"/>`;
}
function frenteLogo(y = 112, oscuro = false) {
  return icono(300, y, 66, oscuro ? 'b' : 'c') + wordmark(31, 300, y + 74, oscuro ? '#fff' : C.gris, oscuro ? '#fff' : C.azul) +
    txt('MOVEMOS CHILE JUNTOS', F.BCI, 11, 300, y + 93, oscuro ? C.amarillo : C.azul, { ls: 2.6 });
}
const pregunta = (col = C.noche) => txt('¿BUSCAS UN REPUESTO?', F.BC9I, 19, 300, 134, col, { ls: 0.4 });

// ---------- B1 VOLCÁN: paisaje del sur en la parte baja ----------
function arbol(x, y, h) { const w = h * 0.42; return `<path d="M${x} ${y - h} L${x + w * 0.5} ${y - h * 0.55} L${x + w * 0.28} ${y - h * 0.55} L${x + w * 0.62} ${y - h * 0.18} L${x + w * 0.1} ${y - h * 0.18} L${x + w * 0.1} ${y} L${x - w * 0.1} ${y} L${x - w * 0.1} ${y - h * 0.18} L${x - w * 0.62} ${y - h * 0.18} L${x - w * 0.28} ${y - h * 0.55} L${x - w * 0.5} ${y - h * 0.55} Z"/>`; }
function paisaje(espejo) {
  const vx = espejo ? 190 : 410; let s = '';
  s += `<circle cx="${vx + (espejo ? 78 : -78)}" cy="${478}" r="26" fill="${C.amarillo}"/>`;
  s += `<path d="M0 560 C80 530 150 545 220 520 C300 494 360 530 430 512 C500 496 560 520 600 505 V720 H0 Z" fill="${T.t2}"/>`;
  // volcán con nieve
  s += `<path d="M${vx - 170} 600 C${vx - 110} 560 ${vx - 40} 480 ${vx - 14} 452 L${vx + 14} 452 C${vx + 40} 480 ${vx + 110} 560 ${vx + 170} 600 Z" fill="${T.t3}"/>`;
  s += `<path d="M${vx - 14} 452 L${vx + 14} 452 C${vx + 26} 465 ${vx + 38} 478 ${vx + 50} 492 L${vx + 36} 488 L${vx + 28} 500 L${vx + 16} 490 L${vx + 4} 504 L${vx - 8} 490 L${vx - 22} 500 L${vx - 30} 487 L${vx - 50} 492 C${vx - 38} 478 ${vx - 26} 465 ${vx - 14} 452 Z" fill="${T.t1}"/>`;
  s += `<path d="M0 600 C90 575 170 600 260 585 C350 570 430 596 520 580 C560 574 585 578 600 576 V720 H0 Z" fill="${T.t4}"/>`;
  // lago
  s += `<rect x="0" y="618" width="600" height="26" fill="${T.t1}"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${30 + i * 64} ${626 + (i % 3) * 6} h${26 + (i % 2) * 14}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  // bosque
  let b = `<path d="M0 652 C120 640 220 656 320 646 C420 636 520 652 600 644 V720 H0 Z"/>`;
  const xs = [150, 168, 186, 214, 236, 262, 292, 318, 340, 372, 398, 420, 446];
  xs.forEach((x, i) => b += arbol(espejo ? 600 - x : x, 656, 30 + ((i * 37) % 26)));
  s += `<g fill="${C.noche}">${b}</g>`;
  return s;
}
function B1(lado) {
  let g = base();
  if (lado === 'frente') {
    g += frenteLogo();
    g += paisaje(false);
    g += `<g transform="rotate(-90 168 440)">${txt('SUR DE CHILE · 41°06′S 72°29′O', F.BC7, 8.5, 168, 440, C.gris, { anchor: 'start', ls: 1.6, op: 0.7 })}</g>`;
    g += icono(478, 150, 28);
  } else {
    g += paisaje(true) + pregunta() + dorsal(300, 146);
    g += icono(122, 150, 28);
  }
  return { g, claro: true, cuelloFilete: C.amarillo, defs: DEFS };
}

// ---------- B2 LETRA GIGANTE: REPUESTOP enorme por el costado ----------
function gigante(lado) {
  const fr = lado === 'frente';
  const x = fr ? 224 : 376, rot = fr ? -90 : 90;
  const y = fr ? 690 : 200; return `<g transform="rotate(${rot} ${x} ${y})">${txt('REPUESTOP', F.BC9I, 118, x, y, C.azul, { anchor: 'start', ls: -1 })}</g>`;
}
function B2(lado) {
  let g = base(C.noche);
  g += gigante(lado);
  if (lado === 'frente') {
    g += icono(334, 130, 50, 'c');
    g += wordmark(22, 334, 182, C.gris, C.azul);
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 9, 334, 198, C.azul, { ls: 1.8 });
    g += icono(478, 150, 28);
  } else {
    g += txt('¿BUSCAS UN', F.BC9I, 22, 262, 124, C.noche) + txt('REPUESTO?', F.BC9I, 22, 262, 146, C.azul);
    g += dorsal(262, 160);
    g += icono(122, 150, 28);
  }
  return { g, claro: true, cuelloFilete: C.amarillo, defs: DEFS };
}

// ---------- B3 DEGRADÉ: blanco arriba, azul profundo abajo ----------
function B3(lado) {
  let g = base();
  g += `<rect x="0" y="0" width="600" height="720" fill="url(#fade)"/>`;
  let rayas = ''; for (let i = -10; i < 40; i++) rayas += `<path d="M${i * 22} 720 L${i * 22 + 260} 380" />`;
  g += `<g stroke="#fff" stroke-width="1.2" opacity=".10">${rayas}</g>`;
  g += `<path d="M0 640 H600" stroke="${C.amarillo}" stroke-width="5"/>`;
  if (lado === 'frente') {
    g += frenteLogo();
    g += txt('MOVEMOS CHILE JUNTOS', F.BC9I, 25, 300, 610, '#fff', { ls: 1.5, op: 0.95 });
    g += icono(478, 150, 28);
  } else {
    g += pregunta() + dorsal(300, 146);
    g += wordmark(30, 300, 606, '#fff', '#fff');
    g += icono(122, 150, 28);
  }
  return { g, claro: true, cuelloFilete: C.amarillo, defs: DEFS + `<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".42" stop-color="${C.azul}" stop-opacity="0"/><stop offset=".72" stop-color="${C.azul}"/><stop offset="1" stop-color="${C.noche}"/></linearGradient>` };
}

// ---------- salida ----------
const png = (svg, file, w) => fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng());
const body = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const OPC = [
  ['B1', 'Volcán', 'Paisaje del sur (volcán, lago y bosque) en la parte baja', B1],
  ['B2', 'Letra gigante', 'REPUESTOP enorme bajando por el costado', B2],
  ['B3', 'Degradé', 'Blanca arriba, azul profundo abajo', B3],
];
const dir = OUT + '/opciones_B'; fs.mkdirSync(dir + '/archivos_impresion', { recursive: true });
const etiqueta = (t, x, y) => txt(t, F.BC7, 15, x, y, C.gris, { ls: 3 });
let general = '';
OPC.forEach(([L, nombre, desc, fn], i) => {
  const fr = maqueta('frente', fn('frente')), es = maqueta('espalda', fn('espalda'));
  const par = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 860" width="1280" height="860"><rect width="1280" height="860" fill="#EEF1F6"/>
    ${txt(`OPCIÓN ${L} · ${nombre.toUpperCase()}`, F.BC9I, 34, 640, 58, C.noche, { ls: 1 })}${txt(desc, F.BC7, 18, 640, 86, C.gris, { ls: 0.5 })}
    ${etiqueta('FRENTE', 330, 130)}${etiqueta('ESPALDA', 950, 130)}
    <svg x="30" y="130" width="600" height="720" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="650" y="130" width="600" height="720" viewBox="0 0 600 720">${body(es)}</svg></svg>`;
  png(par, `${dir}/opcion_${L}_${nombre.toLowerCase().replace(/[^a-záéíóú]+/g, '_')}.png`, 2560);
  for (const lado of ['frente', 'espalda']) fs.writeFileSync(`${dir}/archivos_impresion/opcion_${L}_${lado}.svg`, maqueta(lado, fn(lado), { sombra: false }));
  const x0 = 20 + i * 640;
  general += `${txt(`${L} · ${nombre.toUpperCase()}`, F.BC9I, 30, x0 + 300, 60, C.noche, { ls: 1 })}
    <svg x="${x0}" y="80" width="300" height="360" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="${x0 + 300}" y="80" width="300" height="360" viewBox="0 0 600 720">${body(es)}</svg>`;
});
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1940 470" width="1940" height="470"><rect width="1940" height="470" fill="#EEF1F6"/>${general}</svg>`, `${dir}/las_3_variantes_B.png`, 2910);
console.log('ok');
