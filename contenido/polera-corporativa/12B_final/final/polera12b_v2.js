// 12B fiel: huella diagonal + degradé noche→azul→amarillo que se difumina en blanco. 2 versiones (QR atrás / QR adelante) + running aprobada.
const OUTD = REPO + '/contenido/polera-corporativa/12B_final';
fs.mkdirSync(OUTD + '/archivos_impresion', { recursive: true });
const CX = 300, CY = 145, ANG = -20;
const MI = "M150 86 C146 140 146 190 148 222 C130 226 110 236 92 250 L40 196 C70 150 108 106 150 86 Z", MD = "M450 86 C454 140 454 190 452 222 C470 226 490 236 508 250 L560 196 C530 150 492 106 450 86 Z";
function defs(id) {
  return `<linearGradient id="g${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="62">
      <stop offset="0" stop-color="${C.noche}"/><stop offset=".59" stop-color="${C.noche}"/><stop offset=".69" stop-color="${C.azul}"/>
      <stop offset=".8" stop-color="${C.azul}"/><stop offset=".86" stop-color="${C.amarillo}"/><stop offset="1" stop-color="${C.amarillo}"/></linearGradient>
    <linearGradient id="f${id}" gradientUnits="userSpaceOnUse" x1="0" y1="38" x2="0" y2="64">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="k${id}" maskUnits="userSpaceOnUse" x="-700" y="-700" width="1400" height="1400"><rect x="-700" y="-700" width="1400" height="1400" fill="url(#f${id})"/></mask>
    <linearGradient id="sl${id}" gradientUnits="userSpaceOnUse" x1="140" y1="120" x2="66" y2="223">
      <stop offset="0" stop-color="${C.noche}"/><stop offset=".25" stop-color="${C.noche}"/><stop offset=".48" stop-color="${C.azul}"/>
      <stop offset=".66" stop-color="${C.amarillo}"/><stop offset=".74" stop-color="${C.amarillo}"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <linearGradient id="sr${id}" gradientUnits="userSpaceOnUse" x1="460" y1="120" x2="534" y2="223">
      <stop offset="0" stop-color="${C.noche}"/><stop offset=".25" stop-color="${C.noche}"/><stop offset=".48" stop-color="${C.azul}"/>
      <stop offset=".66" stop-color="${C.amarillo}"/><stop offset=".74" stop-color="${C.amarillo}"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient>`;
}
function huella() {
  let top = '', bot = '';
  for (let u = -440; u <= 440; u += 19) {
    top += `M${u} -32 L${u + 11} -32 L${u + 7} -12 L${u - 4} -12 Z `;
    bot += `M${u} 30 L${u} 8 Q${u + 9.5} -6 ${u + 19} 8 M${u} 30 L${u + 9.5} 4 `;
  }
  return `<path d="${top}" fill="#fff" opacity=".28"/>
    <path d="${bot}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" opacity=".8"/>
    <path d="M-440 -36 L440 -36 M-440 -7 L440 -7 M-440 32 L440 32" stroke="#fff" stroke-width="2" opacity=".6"/>`;
}
function rayas() {
  const R = [[40, 60, 330, 3, C.amarillo], [47, 120, 330, 2, C.amarillo], [54, 180, 330, 2.5, C.amarillo], [60, 230, 330, 1.6, C.azul],
             [44, -330, -170, 2.5, C.amarillo], [52, -330, -250, 2, C.azul]];
  return R.map(([v, a, b, w, c]) => `<path d="M${a} ${v} L${b} ${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity=".8"/>`).join('');
}
function diseno(id) {
  return `<g transform="translate(${CX} ${CY}) rotate(${ANG})">
      <g mask="url(#k${id})"><rect x="-700" y="-700" width="1400" height="764" fill="url(#g${id})"/></g>
      ${rayas()}${huella()}</g>
    <path d="${MI}" fill="url(#sl${id})"/><path d="${MD}" fill="url(#sr${id})"/>`;
}
const V = [
  { k: 'A', nombre: '12B · QR en la espalda', desc: 'Adelante el logo grande. Atrás el nombre, el QR, la web y el Instagram' },
  { k: 'B', nombre: '12B · QR adelante', desc: 'Adelante el logo grande y un QR chico. Atrás el nombre grande, la web y el Instagram' },
];
function arte(v, lado) {
  const id = v.k + lado[0];
  let g = `<rect width="600" height="720" fill="#fff"/>` + diseno(id);
  if (lado === 'frente') {
    if (v.k === 'A') {
      g += icono(300, 262, 160, 'c');
      g += wordmark(26, 300, 378, C.gris, C.azul);
    } else {
      g += icono(300, 256, 150, 'c');
      g += wordmark(25, 300, 366, C.gris, C.azul);
      g += `<rect x="256" y="392" width="88" height="88" rx="7" fill="#fff" stroke="#D5DCE8" stroke-width="1"/>` + qrSvg(261, 397, 78);
      g += txt('ESCANÉAME', F.BC7, 11, 300, 498, C.azul, { ls: 2.4 });
    }
  } else {
    if (v.k === 'A') {
      g += wordmark(34, 300, 290, C.gris, C.azul);
      g += `<rect x="226" y="314" width="148" height="148" rx="10" fill="#fff" stroke="#D5DCE8" stroke-width="1"/>` + qrSvg(233, 321, 134);
      g += txt('ESCANÉAME', F.BC7, 13, 300, 484, C.azul, { ls: 2.6 });
      g += txt('repuestop.cl', F.M, 17, 300, 522, C.noche);
      g += igLinea(300, 554);
    } else {
      g += wordmark(44, 300, 300, C.gris, C.azul);
      g += txt('repuestop.cl', F.M, 19, 300, 372, C.noche);
      g += igLinea(300, 406);
    }
  }
  return { g, claro: true, defs: defs(id) };
}
const OPT = { cuello: '#fff', interiorCuello: '#c9cfd9' };
const etiqueta = (t, x, y) => txt(t, F.BC7, 15, x, y, C.gris, { ls: 3 });
const lam = (titulo, desc, fr, es) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 860" width="1280" height="860"><rect width="1280" height="860" fill="#EEF1F6"/>
    ${txt(titulo.toUpperCase(), F.BC9I, 34, 640, 58, C.noche, { ls: 1 })}${txt(desc, F.BC7, 18, 640, 86, C.gris, { ls: 0.5 })}
    ${etiqueta('FRENTE', 330, 130)}${etiqueta('ESPALDA', 950, 130)}
    <svg x="30" y="130" width="600" height="720" viewBox="0 0 600 720">${body(fr)}</svg>
    <svg x="650" y="130" width="600" height="720" viewBox="0 0 600 720">${body(es)}</svg></svg>`;
for (const f of fs.readdirSync(OUTD)) if (f.endsWith('.png')) fs.unlinkSync(OUTD + '/' + f);
for (const f of fs.readdirSync(OUTD + '/archivos_impresion')) fs.unlinkSync(OUTD + '/archivos_impresion/' + f);
const piezas = [];
V.forEach(v => {
  const fr = maqueta('frente', arte(v, 'frente'), OPT), es = maqueta('espalda', arte(v, 'espalda'), OPT);
  const slug = '12B_' + v.k + (v.k === 'A' ? '_qr_espalda' : '_qr_adelante');
  png(lam(v.nombre, v.desc, fr, es), `${OUTD}/${slug}.png`, 2560);
  for (const lado of ['frente', 'espalda']) fs.writeFileSync(`${OUTD}/archivos_impresion/${slug}_${lado}.svg`, maqueta(lado, arte(v, lado), { ...OPT, sombra: false }));
  piezas.push({ t: v.nombre, fr, es });
  png(maqueta('frente', arte(v, 'frente'), { ...OPT, sombra: false }), `${__dirname}/t_${v.k}_f.png`, 1200);
  png(maqueta('espalda', arte(v, 'espalda'), { ...OPT, sombra: false }), `${__dirname}/t_${v.k}_e.png`, 1200);
});
const B = VAR.find(x => x.L === 'B'), oB = { cuello: B.cuello, interiorCuello: '#c9cfd9' };
piezas.push({ t: 'Running aprobada', fr: maqueta('frente', v5(B, 'frente'), oB), es: maqueta('espalda', v5(B, 'espalda'), oB) });
let gen = '';
piezas.forEach((p, i) => {
  const x0 = i * 640 + 20;
  gen += `${txt(p.t.toUpperCase(), F.BC9I, 28, x0 + 300, 52, C.noche, { ls: 1 })}
    <svg x="${x0}" y="70" width="300" height="360" viewBox="0 0 600 720">${body(p.fr)}</svg>
    <svg x="${x0 + 300}" y="70" width="300" height="360" viewBox="0 0 600 720">${body(p.es)}</svg>`;
});
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1940 460" width="1940" height="460"><rect width="1940" height="460" fill="#EEF1F6"/>${gen}</svg>`, `${OUTD}/las_3_poleras.png`, 3880);
console.log('ok');
