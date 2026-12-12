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

// ---------- opción A: NOCHE (minimal premium) ----------
function A(lado) {
  let g = `<rect width="600" height="720" fill="${C.noche}"/>`;
  g += `<path d="${COST_IZQ}" fill="none" stroke="${C.amarillo}" stroke-width="2"/><path d="${COST_DER}" fill="none" stroke="${C.amarillo}" stroke-width="2"/>`;
  g += `<rect x="0" y="640" width="600" height="5" fill="${C.amarillo}"/><rect x="0" y="650" width="600" height="2" fill="#fff" opacity=".85"/>`;
  if (lado === 'frente') {
    g += wordmark(27, 300, 192, '#fff', '#fff');
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 11, 300, 211, C.amarillo, { ls: 2.6 });
    g += icono(480, 160, 30);
  } else {
    g += icono(300, 86, 26);
    g += txt('¿BUSCAS UN', F.BC9I, 30, 300, 146, '#fff', { ls: 0.5 });
    g += txt('REPUESTO?', F.BC9I, 30, 300, 174, C.amarillo, { ls: 0.5 });
    g += `<rect x="227" y="190" width="146" height="146" rx="10" fill="#fff"/>` + qrSvg(233, 196, 134);
    g += txt('ESCANÉAME', F.BCI, 15, 300, 358, '#fff', { ls: 3.5 });
    g += wordmark(22, 300, 400, '#fff', '#fff');
    g += txt('repuestop.cl', F.BCI, 15, 300, 420, C.amarillo, { ls: 1 });
    g += icono(120, 160, 30);
  }
  return { g, cuelloFilete: C.amarillo };
}

// ---------- opción B: DORSAL (blanca, número de carrera en la espalda) ----------
function B(lado) {
  let g = `<rect width="600" height="720" fill="#fff"/>`;
  g += `<path d="${MANGA_IZQ}" fill="${C.azul}"/><path d="${MANGA_DER}" fill="${C.azul}"/>`;
  g += `<path d="${COST_IZQ}" fill="none" stroke="${C.amarillo}" stroke-width="3"/><path d="${COST_DER}" fill="none" stroke="${C.amarillo}" stroke-width="3"/>`;
  g += `<path d="M44 200 L96 254" stroke="${C.amarillo}" stroke-width="4"/><path d="M556 200 L504 254" stroke="${C.amarillo}" stroke-width="4"/>`;
  if (lado === 'frente') {
    g += icono(300, 112, 66, 'c');
    g += wordmark(31, 300, 186, C.gris, C.azul);
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 11, 300, 205, C.azul, { ls: 2.6 });
    g += icono(478, 150, 28);
  } else {
    g += txt('¿BUSCAS UN REPUESTO?', F.BC9I, 19, 300, 134, C.noche, { ls: 0.4 });
    // dorsal
    g += `<rect x="208" y="144" width="184" height="258" rx="9" fill="${C.azul}"/>`;
    g += `<path d="M208 153 a9 9 0 0 1 9 -9 h166 a9 9 0 0 1 9 9 v31 h-184 z" fill="${C.amarillo}"/>`;
    g += wordmark(19, 300, 171, C.noche, C.noche);
    g += `<rect x="234" y="196" width="132" height="132" rx="8" fill="#fff"/>` + qrSvg(240, 202, 120);
    g += txt('ESCANÉAME', F.BC9I, 24, 300, 358, '#fff', { ls: 2 });
    g += txt('repuestop.cl', F.BC7, 13, 300, 380, C.amarillo, { ls: 1.2 });
    [[219, 155], [381, 155], [219, 391], [381, 391]].forEach(([x, y]) => g += `<circle cx="${x}" cy="${y}" r="3.6" fill="url(#pin)" stroke="#6b7280" stroke-width=".6"/>`);
    g += icono(122, 150, 28);
  }
  return { g, claro: true, cuelloFilete: C.amarillo, defs: `<radialGradient id="pin" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9aa3b2"/></radialGradient>` };
}

// ---------- opción C: VELOCIDAD (degradé de puntos + barras amarillas) ----------
function puntos(espejo) {
  let s = ''; const step = 8.5;
  for (let y = 0; y < 720; y += step) for (let x = 0; x < 600; x += step) {
    const xx = espejo ? 600 - x : x;
    const t = (xx * 0.55 + y) / 900;                         // avanza hacia abajo y a un costado
    const k = Math.min(1, Math.max(0, (t - 0.42) / 0.5));
    const r = k * step * 0.62;
    if (r > 0.35) s += `<circle cx="${x + ((y / step) % 2 ? step / 2 : 0)}" cy="${y}" r="${r.toFixed(2)}"/>`;
  }
  return `<g fill="${C.noche}">${s}</g>`;
}
function barras(x, y, espejo) {
  const sk = espejo ? -1 : 1; let s = '';
  [[0, 9], [16, 16], [40, 26]].forEach(([dx, w]) => {
    const x0 = x + sk * dx;
    s += `<polygon points="${x0},${y} ${x0 + sk * w},${y} ${x0 + sk * w - sk * 34},${y + 92} ${x0 - sk * 34},${y + 92}" fill="${C.amarillo}"/>`;
  });
  return s;
}
function Cc(lado) {
  const fr = lado === 'frente';
  let g = `<rect width="600" height="720" fill="${C.azul}"/>` + puntos(!fr);
  g += fr ? barras(372, 540, false) : barras(228, 540, true);
  if (fr) {
    g += icono(300, 112, 56);
    g += wordmark(31, 300, 186, '#fff', '#fff');
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 11, 300, 205, C.amarillo, { ls: 2.6 });
  } else {
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 12, 300, 108, C.amarillo, { ls: 2.8 });
    g += `<rect x="222" y="122" width="156" height="184" rx="12" fill="#fff"/>` + qrSvg(233, 132, 134);
    g += txt('ESCANÉAME', F.BC9I, 19, 300, 293, C.azul, { ls: 2 });
    g += wordmark(34, 300, 352, '#fff', '#fff');
    g += txt('repuestop.cl', F.BCI, 20, 300, 378, C.amarillo, { ls: 1 });
  }
  return { g, cuelloFilete: C.amarillo };
}

// ---------- salida ----------
const png = (svg, file, w) => fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng());
const body = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const OPC = [
  ['A', 'Noche', 'Minimalista y elegante', A, C.noche],
  ['B', 'Dorsal', 'Blanca, con un "número de carrera" en la espalda', B, C.noche],
  ['C', 'Velocidad', 'Degradé de puntos y barras de velocidad', Cc, C.noche],
];
const dir = OUT + '/opciones'; fs.mkdirSync(dir + '/impresion', { recursive: true });
const etiqueta = (t, x, y, size = 15) => txt(t, F.BC7, size, x, y, C.gris, { ls: 3 });
let general = '';
OPC.forEach(([L, nombre, desc, fn], i) => {
  const fr = maqueta('frente', fn('frente')), es = maqueta('espalda', fn('espalda'));
  const par = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 860" width="1280" height="860"><rect width="1280" height="860" fill="#EEF1F6"/>
    ${txt(`OPCIÓN ${L} · ${nombre.toUpperCase()}`, F.BC9I, 34, 640, 58, C.noche, { ls: 1 })}${txt(desc, F.BC7, 18, 640, 86, C.gris, { ls: 0.5 })}
    ${etiqueta('FRENTE', 330, 130)}${etiqueta('ESPALDA', 950, 130)}
    <svg x="30" y="130" width="600" height="720" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="650" y="130" width="600" height="720" viewBox="0 0 600 720">${body(es)}</svg></svg>`;
  png(par, `${dir}/opcion_${L}_${nombre.toLowerCase()}.png`, 2560);
  for (const lado of ['frente', 'espalda']) {
    const plano = maqueta(lado, fn(lado), { sombra: false });
    fs.writeFileSync(`${dir}/impresion/opcion_${L}_${lado}.svg`, plano);
  }
  const x0 = 20 + i * 640;
  general += `${txt(`${L} · ${nombre.toUpperCase()}`, F.BC9I, 30, x0 + 300, 60, C.noche, { ls: 1 })}
    <svg x="${x0}" y="80" width="300" height="360" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="${x0 + 300}" y="80" width="300" height="360" viewBox="0 0 600 720">${body(es)}</svg>`;
});
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1940 470" width="1940" height="470"><rect width="1940" height="470" fill="#EEF1F6"/>${general}</svg>`, `${dir}/las_3_opciones.png`, 2910);
console.log('ok');
