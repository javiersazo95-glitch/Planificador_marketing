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


// ================= Diseño limpio: solo logo, RepuesTop, QR y lema; varía solo el color =================
// cuerpo, mangas, cuello, color del nombre (Repues / Top), color del lema, versión del ícono
const PAL = [
  { L: '1', nombre: 'Blanca y azul', cuerpo: '#fff', manga: C.azul, cuello: C.azul, n1: C.gris, n2: C.azul, lema: C.azul, ico: 'c', claro: true },
  { L: '2', nombre: 'Azul', cuerpo: C.azul, manga: C.noche, cuello: C.noche, n1: '#fff', n2: '#fff', lema: C.amarillo, ico: 'b' },
  { L: '3', nombre: 'Azul noche', cuerpo: C.noche, manga: C.noche, cuello: C.amarillo, n1: '#fff', n2: '#fff', lema: C.amarillo, ico: 'b' },
  { L: '4', nombre: 'Amarilla', cuerpo: C.amarillo, manga: C.noche, cuello: C.noche, n1: C.noche, n2: C.azul, lema: C.noche, ico: 'c', claro: true },
];
function limpio(p, lado) {
  let g = `<rect width="600" height="720" fill="${p.cuerpo}"/>`;
  if (p.manga !== p.cuerpo) g += `<path d="${MANGA_IZQ}" fill="${p.manga}"/><path d="${MANGA_DER}" fill="${p.manga}"/>`;
  if (lado === 'frente') {
    g += icono(300, 116, 70, p.ico);
    g += wordmark(34, 300, 198, p.n1, p.n2);
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 13, 300, 220, p.lema, { ls: 2.8 });
  } else {
    g += wordmark(34, 300, 196, p.n1, p.n2);
    g += `<rect x="226" y="214" width="148" height="148" rx="10" fill="#fff"${p.cuerpo === '#fff' ? ` stroke="#D5DCE8" stroke-width="1"` : ''}/>` + qrSvg(233, 221, 134);
    g += txt('MOVEMOS CHILE JUNTOS', F.BCI, 15, 300, 392, p.lema, { ls: 3.2 });
  }
  return { g, claro: !!p.claro };
}

const png = (svg, file, w) => fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng());
const body = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const dir = OUT + '/diseno_limpio'; fs.mkdirSync(dir + '/archivos_impresion', { recursive: true });
const etiqueta = (t, x, y) => txt(t, F.BC7, 15, x, y, C.gris, { ls: 3 });
let general = '';
PAL.forEach((p, i) => {
  const opt = { cuello: p.cuello, interiorCuello: p.claro ? '#c9cfd9' : '#0d1430' };
  const fr = maqueta('frente', limpio(p, 'frente'), opt), es = maqueta('espalda', limpio(p, 'espalda'), opt);
  const par = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 860" width="1280" height="860"><rect width="1280" height="860" fill="#EEF1F6"/>
    ${txt(`COLOR ${p.L} · ${p.nombre.toUpperCase()}`, F.BC9I, 34, 640, 70, C.noche, { ls: 1 })}
    ${etiqueta('FRENTE', 330, 130)}${etiqueta('ESPALDA', 950, 130)}
    <svg x="30" y="130" width="600" height="720" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="650" y="130" width="600" height="720" viewBox="0 0 600 720">${body(es)}</svg></svg>`;
  png(par, `${dir}/color_${p.L}_${p.nombre.toLowerCase().replace(/ /g, '_')}.png`, 2560);
  for (const lado of ['frente', 'espalda']) fs.writeFileSync(`${dir}/archivos_impresion/color_${p.L}_${lado}.svg`, maqueta(lado, limpio(p, lado), { ...opt, sombra: false }));
  const x0 = 20 + (i % 2) * 960, y0 = Math.floor(i / 2) * 470;
  general += `${txt(`${p.L} · ${p.nombre.toUpperCase()}`, F.BC9I, 30, x0 + 460, y0 + 56, C.noche, { ls: 1 })}
    <svg x="${x0 + 60}" y="${y0 + 76}" width="330" height="396" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="${x0 + 470}" y="${y0 + 76}" width="330" height="396" viewBox="0 0 600 720">${body(es)}</svg>`;
});
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1940 960" width="1940" height="960"><rect width="1940" height="960" fill="#EEF1F6"/>${general}</svg>`, `${dir}/los_4_colores.png`, 2910);
console.log('ok');
