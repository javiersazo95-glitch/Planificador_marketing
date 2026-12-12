// Genera la polera RepuesTop "Ruta Sur": maqueta frente/espalda + archivos de impresion.
const fs = require('fs'), path = require('path'), opentype = require('opentype.js');
const { Resvg } = require('@resvg/resvg-js');
const OUT = process.argv[2];
const REPO = 'C:/ProyectoRepuestop/Planificador_marketing';
const font = opentype.loadSync('C:/Windows/Fonts/Montserrat-Bold.otf');
const C = { azul: '#0F4EC2', noche: '#1B2440', gris: '#3B4A5E', amarillo: '#F8C805', blanco: '#FFFFFF' };

// texto -> trazo (centrado por defecto), con espaciado entre letras
function txt(s, size, x, y, fill, { anchor = 'middle', ls = 0, op = 1 } = {}) {
  const glyphs = font.stringToGlyphs(s); const sc = size / font.unitsPerEm;
  let w = 0; glyphs.forEach((g, i) => { w += g.advanceWidth * sc + (i < glyphs.length - 1 ? ls : 0); });
  let cx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  let d = '';
  glyphs.forEach(g => { d += g.getPath(cx, y, size).toPathData(2); cx += g.advanceWidth * sc + ls; });
  return { svg: `<path d="${d}" fill="${fill}" opacity="${op}"/>`, w };
}
// wordmark: Repues + Top (dos colores)
function wordmark(size, x, y, c1, c2) {
  const a = font.getAdvanceWidth('Repues', size), b = font.getAdvanceWidth('Top', size), w = a + b, x0 = x - w / 2;
  return { svg: `<path d="${font.getPath('Repues', x0, y, size).toPathData(2)}" fill="${c1}"/><path d="${font.getPath('Top', x0 + a, y, size).toPathData(2)}" fill="${c2}"/>`, w };
}
const iconoInner = f => fs.readFileSync(f, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const ICO_B = iconoInner(REPO + '/.claude/skills/publicidad-repuestop/plantillas/assets/logo_icono_blanco.svg');
const ICO_C = iconoInner(REPO + '/.claude/skills/publicidad-repuestop/plantillas/assets/logo_icono.svg');
const icono = (x, y, w, blanco = true) => `<svg x="${x}" y="${y}" width="${w}" height="${w * 1463 / 2614}" viewBox="187 98 2614 1463">${blanco ? ICO_B : ICO_C}</svg>`;
const qr = JSON.parse(fs.readFileSync(__dirname + '/qr_repuestop_simple.path.txt', 'utf8'));
const qrSvg = (x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 ${qr.N} ${qr.N}" shape-rendering="crispEdges"><path fill="${C.noche}" d="${qr.d}"/></svg>`;

// curvas de nivel (cerros y volcanes del sur)
function topo(cx, cy, n, r0, step, seed) {
  let s = '';
  for (let k = 0; k < n; k++) {
    const R = r0 + k * step; let d = '';
    for (let i = 0; i <= 120; i++) {
      const t = i / 120 * Math.PI * 2;
      const r = R * (1 + 0.10 * Math.sin(3 * t + seed + k * 0.25) + 0.06 * Math.sin(5 * t + seed * 2 - k * 0.18) + 0.03 * Math.sin(9 * t + k));
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * 0.72 * Math.sin(t)).toFixed(1);
    }
    s += `<path d="${d}Z" fill="none" stroke="#fff" stroke-width="1.1" opacity="${k % 4 === 0 ? 0.13 : 0.07}"/>`;
  }
  return s;
}
// franja del puño de la manga
function puno(ax, ay, bx, by, tx, ty) {
  const nx0 = tx - (ax + bx) / 2, ny0 = ty - (ay + by) / 2, L = Math.hypot(nx0, ny0), nx = nx0 / L, ny = ny0 / L;
  const p = (o) => [ax + nx * o, ay + ny * o, bx + nx * o, by + ny * o];
  const [a1, a2, b1, b2] = p(7), [c1, c2, d1, d2] = p(17), [e1, e2, f1, f2] = p(21), [g1, g2, h1, h2] = p(24);
  return `<polygon points="${a1},${a2} ${b1},${b2} ${d1},${d2} ${c1},${c2}" fill="${C.amarillo}"/>` +
         `<polygon points="${e1},${e2} ${f1},${f2} ${h1},${h2} ${g1},${g2}" fill="#fff"/>`;
}

function polera(lado, { guia = true, sombra = true } = {}) {
  const frente = lado === 'frente';
  const cuello = frente ? 'C258 100 342 100 372 62' : 'C262 80 338 80 372 62';
  const sil = `M228 62 ${cuello} L452 86 C500 120 540 165 566 205 L506 262 L452 228 L456 676 C360 690 240 690 144 676 L148 228 L94 262 L34 205 C60 165 100 120 148 86 Z`;
  // ruta amarilla: sube de una cadera al otro costado
  const ruta = frente ? 'M120 650 C230 640 300 560 480 500' : 'M480 650 C370 640 300 560 120 500';
  let g = '';
  g += `<rect x="0" y="0" width="600" height="720" fill="url(#deg)"/>`;
  g += frente ? topo(470, 640, 16, 24, 20, 1.3) : topo(140, 640, 16, 24, 20, 4.1);
  g += frente ? topo(90, 120, 7, 30, 20, 2.2) : topo(510, 110, 7, 30, 20, 0.6);
  // costados azul noche (panel lateral)
  g += `<path d="M148 228 L176 236 L172 690 L140 690 Z" fill="${C.noche}"/><path d="M452 228 L424 236 L428 690 L460 690 Z" fill="${C.noche}"/>`;
  g += `<path d="M176 236 L172 690" stroke="${C.amarillo}" stroke-width="2.5"/><path d="M424 236 L428 690" stroke="${C.amarillo}" stroke-width="2.5"/>`;
  // ruta (camino con linea central)
  g += `<path d="${ruta}" fill="none" stroke="#fff" stroke-width="50"/>`;
  g += `<path d="${ruta}" fill="none" stroke="${C.amarillo}" stroke-width="42"/>`;
  g += `<path d="${ruta}" fill="none" stroke="${C.noche}" stroke-width="3.2" stroke-dasharray="16 11"/>`;
  // lineas de velocidad en el hombro
  const vl = frente ? [[160, 150, 235, 105], [168, 166, 250, 117], [178, 182, 262, 130]] : [];
  vl.forEach(([a, b, c, d], i) => g += `<path d="M${a} ${b} L${c} ${d}" stroke="#fff" stroke-width="${3 - i * 0.7}" stroke-linecap="round" opacity=".35"/>`);
  // puños
  g += puno(34, 205, 94, 262, 148, 150) + puno(566, 205, 506, 262, 452, 150);

  if (frente) {
    g += icono(353, 128, 54);                                   // pecho izquierdo de quien la usa
    g += wordmark(31, 300, 218, '#fff', '#fff').svg;            // nombre en el pecho
    g += txt('repuestop.cl', 11, 300, 238, C.amarillo, { ls: 0.6 }).svg;
    g += icono(468, 158, 36);                                   // manga
    
    if (guia) g += `<rect x="212" y="292" width="176" height="124" rx="6" fill="#fff" fill-opacity=".06" stroke="#fff" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="6 5"/>` +
      txt('ZONA DEL DORSAL', 9, 300, 350, '#fff', { ls: 1.2, op: 0.7 }).svg + txt('(número de carrera)', 7.5, 300, 364, '#fff', { op: 0.55 }).svg;
  } else {
    g += txt('MOVEMOS CHILE JUNTOS', 10, 300, 118, C.amarillo, { ls: 2.2 }).svg;
    g += wordmark(36, 300, 168, '#fff', '#fff').svg;
    // panel QR
    g += `<rect x="219" y="190" width="162" height="214" rx="14" fill="#fff"/>`;
    g += txt('¿BUSCAS UN REPUESTO?', 9.6, 300, 211, C.noche, { ls: 0.3 }).svg;
    g += qrSvg(233, 218, 134);
    g += `<rect x="236" y="362" width="128" height="22" rx="11" fill="${C.azul}"/>`;
    g += txt('ESCANÉAME', 11, 300, 377.5, '#fff', { ls: 1.6 }).svg;
    g += txt('Pon tu patente y encuéntralo', 7.6, 300, 397, C.gris).svg;
    g += txt('repuestop.cl', 22, 300, 448, C.amarillo, { ls: 0.4 }).svg;
    g += icono(96, 158, 36);
    
  }
  const defs = `<defs><clipPath id="cp-${lado}"><path d="${sil}"/></clipPath>
    <linearGradient id="deg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.azul}"/><stop offset=".55" stop-color="${C.azul}"/><stop offset="1" stop-color="${C.noche}"/></linearGradient>
    <linearGradient id="luz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".18" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset=".82" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    <filter id="sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#1B2440" flood-opacity=".28"/></filter></defs>`;
  const cuelloRib = `<path d="M228 62 ${cuello}" fill="none" stroke="${C.noche}" stroke-width="9" stroke-linecap="round"/><path d="M228 62 ${cuello}" fill="none" stroke="${C.amarillo}" stroke-width="1.6" transform="translate(0 5)" opacity=".9"/>`;
  const pliegues = false ? `<path d="M210 470 C240 520 250 600 236 676" stroke="#000" stroke-opacity=".08" stroke-width="10" fill="none"/><path d="M400 300 C380 360 392 430 380 470" stroke="#fff" stroke-opacity=".05" stroke-width="12" fill="none"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">${defs}
  <g ${sombra ? 'filter="url(#sh)"' : ''}><path d="${sil}" fill="${C.azul}"/></g>
  <g clip-path="url(#cp-${lado})">${g}${sombra ? `<rect width="600" height="720" fill="url(#luz)"/>` + pliegues : ''}</g>
  ${cuelloRib}<path d="${sil}" fill="none" stroke="${C.noche}" stroke-opacity=".6" stroke-width="1.5"/></svg>`;
}

// logos para enviar (texto ya convertido en trazo)
function lockup(fondo) {
  const oscuro = fondo !== 'claro';
  const wm = wordmark(120, 0, 0, '#fff', '#fff'); const W = Math.ceil(wm.w) + 80, iw = 330, ih = iw * 1463 / 2614;
  const H = Math.ceil(ih + 190);
  const bg = fondo === 'transparente' ? '' : `<rect width="${W}" height="${H}" fill="${oscuro ? C.azul : '#fff'}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${bg}${icono((W - iw) / 2, 20, iw, oscuro)}${wordmark(120, W / 2, ih + 150, oscuro ? '#fff' : C.gris, oscuro ? '#fff' : C.azul).svg}</svg>`;
}

const png = (svg, file, w) => fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: w }, background: 'rgba(0,0,0,0)' }).render().asPng());
const imp = OUT + '/impresion';
for (const lado of ['frente', 'espalda']) {
  const s = polera(lado); fs.writeFileSync(`${OUT}/polera_${lado}.svg`, s); png(s, `${OUT}/polera_${lado}.png`, 1500);
  const p = polera(lado, { guia: false, sombra: false }); fs.writeFileSync(`${imp}/arte_${lado}_sin_guias.svg`, p); png(p, `${imp}/arte_${lado}_sin_guias.png`, 3000);
}
for (const f of ['azul', 'claro', 'transparente']) {
  const s = lockup(f); fs.writeFileSync(`${imp}/logo_repuestop_${f}.svg`, s); png(s, `${imp}/logo_repuestop_${f}.png`, 3000);
}
// lado a lado para mandar por WhatsApp
const a = fs.readFileSync(`${OUT}/polera_frente.svg`, 'utf8'), b = fs.readFileSync(`${OUT}/polera_espalda.svg`, 'utf8');
const ins = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/id="(deg|luz|sh)"/g, 'id="$1X"');
const juntas = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 820" width="1280" height="820"><rect width="1280" height="820" fill="#EEF2F8"/>
${txt('FRENTE', 16, 330, 60, C.gris, { ls: 3 }).svg}${txt('ESPALDA', 16, 950, 60, C.gris, { ls: 3 }).svg}
<svg x="30" y="80" width="600" height="720" viewBox="0 0 600 720">${a.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>
<svg x="650" y="80" width="600" height="720" viewBox="0 0 600 720">${b.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/url\(#(deg|luz|sh)\)/g, 'url(#$1B)').replace(/id="(deg|luz|sh)"/g, 'id="$1B"')}</svg></svg>`;
fs.writeFileSync(`${OUT}/polera_frente_y_espalda.svg`, juntas); png(juntas, `${OUT}/polera_frente_y_espalda.png`, 2560);
console.log('ok');
