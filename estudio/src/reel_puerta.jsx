// REEL «La segunda puerta» (17-dic-2026). Dos tiendas iguales en la misma calle; la de doña Carmen tiene otra puerta: RepuesTop.
// v2 (17-dic): Repuestín con el diseño original de la app, voz chilena, vistas reales y clientes de todo Chile. La v1 está en el historial de git.
// Narra Repuestín (voz «Repuestin - Chileno mayor alegre», Eleven v3). Datos de boca y subtítulos: preparar_puerta2.py.
// Formato inspirado en el contraste de dos tiendas que pidió el usuario; historia, guion y dibujos propios.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender, Easing } from 'remotion';
import { L, G, EXPRESIONES, Tubo, Brazo, Ojos, Cejas, Boca, Sombra, Zapato } from './comic/personaje.jsx';
import { Personaje } from './comic/elenco.jsx';
import { LogoOficial } from './comic/nuevos.jsx';
import { RepuestinApp } from './repuestin_app.jsx';
import DATOS from './puerta2_datos.json';
import CHILE from './chile.json';

const FPS = 30;
const AZ = '#0F4EC2', NOCHE = '#1B2440', GR = '#3B4A5E', AM = '#F8C805', VERDE = '#1FA463', ROJO = '#E5483A';
const F = "'Plus Jakarta Sans',Arial,sans-serif";
const MARCA = "'Montserrat','Plus Jakarta Sans',Arial,sans-serif";
const S = { stroke: L, strokeWidth: G, strokeLinejoin: 'round', strokeLinecap: 'round' };
const s = (x) => Math.round(x * FPS);
// inicio de cada escena en segundos (sigue la voz)
export const TP = { calle: 0, interior: 9.15, cierra: 12.65, noche: 17.1, vistas: 21.15, chile: 25.3, ciudad: 30.1, pedido: 33.42, encargo: 35.72, manana: 40.05, final: 44.85, total: 49.3 };
export const PUERTA_FRAMES = s(TP.total);

export const tr = (f, a, b, x = 0, y = 1, e = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
export const salta = (f, desde, damping = 11, stiffness = 170) => (f < desde ? 0 : spring({ frame: f - desde, fps: FPS, config: { damping, stiffness } }));
const boca = (g) => { const v = DATOS.habla[g]; return v === undefined ? null : v; };
export const parpadeo = (f, cada = 83, off = 20) => { const d = (f + off) % cada; return d < 4 ? [0.6, 1, 1, 0.5][d] : 0; };

export const useFuente = () => {
  const [espera] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all([600, 700, 800].map((w) => new FontFace('Plus Jakarta Sans', `url(${staticFile(`fuentes/PJS-${w}.ttf`)})`, { weight: String(w) }).load().then((x) => document.fonts.add(x))))
      .then(() => continueRender(espera)).catch(() => continueRender(espera));
  }, [espera]);
};

/* ===================== DON LUIS (personaje nuevo, mismo estilo del elenco) ===================== */
const PIEL_L = '#E9B48A', CHALECO = '#8A6B3D', CAMISA_L = '#E9EDF5', PELO_L = '#7A6A5E';
export const Luis = ({ expresion = 'neutro', habla = null, uid = 'l', mirada = [0.35, 0], a, b, piernas = true, cabeza = 0, parp = 0 }) => {
  const e0 = EXPRESIONES[expresion];
  const e = parp ? { ...e0, parpado: Math.max(e0.parpado, parp) } : e0;
  const h = [[-98, -545], [104, -545]];
  const comun = { piel: PIEL_L, manga: CAMISA_L, puno: '#C9D3E2' };
  const pa = a || { codo: [-146, -436], muneca: [-134, -336], mano: 'abierta' };
  const pb = b || { codo: [152, -436], muneca: [148, -336], mano: 'abierta', flip: true };
  return (
    <g>
      {piernas ? (
        <g>
          <Sombra rx={195} />
          <Tubo d="M-52 -340 L-60 -50" color="#4A4F63" w={72} /><Tubo d="M52 -340 L58 -50" color="#4A4F63" w={72} />
          <Zapato x={-60} color="#3A2A20" suela="#241A14" /><Zapato x={64} color="#3A2A20" suela="#241A14" />
        </g>
      ) : null}
      <Brazo hombro={h[0]} {...pa} {...comun} />
      <Tubo d="M6 -620 L6 -550" color={PIEL_L} w={58} />
      <path d="M-108 -574 Q4 -610 114 -574 Q146 -450 130 -318 Q4 -288 -122 -318 Q-140 -450 -108 -574 Z" fill={CHALECO} {...S} />
      <path d="M-44 -590 L4 -478 L54 -590 Q4 -606 -44 -590 Z" fill={CAMISA_L} {...S} />
      <path d="M4 -478 L6 -300" fill="none" {...S} strokeWidth={5} />
      {[-440, -390, -340].map((y) => <circle key={y} cx={18} cy={y} r={7} fill={L} />)}
      <path d="M-92 -420 L-30 -412 M44 -412 L106 -420" fill="none" {...S} strokeWidth={5} />
      <Brazo hombro={h[1]} {...pb} {...comun} />
      <g transform={`rotate(${cabeza} 6 -600)`}>
        <path d="M-102 -744 C-106 -846 -48 -872 12 -870 C80 -866 116 -820 112 -734 C112 -650 70 -596 12 -594 C-52 -596 -100 -656 -102 -744 Z" fill={PIEL_L} {...S} />
        {/* pelo solo a los lados (calvo arriba) */}
        <path d="M-100 -800 C-136 -800 -144 -724 -116 -690 C-104 -684 -94 -700 -92 -722 C-90 -756 -84 -782 -100 -800 Z" fill={PELO_L} {...S} />
        <path d="M-34 -862 Q4 -882 40 -862" fill="none" stroke={PELO_L} strokeWidth={9} strokeLinecap="round" />
        <path d="M-58 -836 Q-40 -850 -20 -852" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
        {/* oreja y lápiz */}
        <path d="M-92 -750 C-126 -764 -136 -712 -114 -694 C-102 -684 -90 -694 -86 -706 Z" fill={PIEL_L} {...S} />
        <path d="M-146 -800 L-66 -770" fill="none" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M-146 -800 L-66 -770" fill="none" stroke={AM} strokeWidth={9} strokeLinecap="round" />
        <Ojos x={-6} y={-742} rx={34} ry={38} sep={68} piel={PIEL_L} e={e} id={`luis-${expresion}-${uid}`} mirada={mirada} />
        <Cejas x={-8} y={-796} sep={70} e={e} color={PELO_L} h={17} w={58} />
        <path d="M44 -716 C82 -716 108 -686 84 -668 C68 -658 48 -664 40 -676" fill="#DD9F74" {...S} />
        <Boca x={34} y={-636} tipo={e.boca} habla={habla} s={0.85} />
      </g>
    </g>
  );
};

/* Carmen y Seba con parpadeo: se usa la expresión base y se tapa el ojo con una expresión de párpado alto solo 4 cuadros */
export const Carmen = (p) => <Personaje quien="carmen" {...p} />;

/* ===================== Objetos ===================== */
export const CajaRep = ({ x, y, w, h, c }) => (
  <g><rect x={x} y={y - h} width={w} height={h} rx={5} fill={c} {...S} strokeWidth={4} /><rect x={x + 8} y={y - h * 0.62} width={w - 16} height={7} rx={3} fill={L} opacity={0.5} /></g>
);
const COL = [AM, ROJO, '#fff', '#7FB2FF', '#9AD1B0'];
export const Disco = ({ x, y, r = 60 }) => (
  <g transform={`translate(${x},${y}) scale(${r / 60})`} {...S}>
    <circle r={60} fill="#AEB8C8" /><circle r={44} fill="none" strokeWidth={4} opacity={0.5} /><circle r={26} fill="#E3E8F0" /><circle r={9} fill={L} />
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={0} cy={-17} r={3.5} fill={L} stroke="none" transform={`rotate(${a})`} />)}
  </g>
);
const Etiqueta = ({ x, y, texto, w = 150, color = '#fff', tinta = L, size = 34 }) => (
  <g transform={`translate(${x},${y})`}><rect x={-w / 2} y={-32} width={w} height={64} rx={32} fill={color} {...S} strokeWidth={6} /><text y={size * 0.36} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={size} fill={tinta}>{texto}</text></g>
);
export const Paquete = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${k})`} {...S}>
    <path d="M-80 -50 L0 -74 L80 -50 L80 46 L0 74 L-80 46 Z" fill="#D9A766" /><path d="M-80 -50 L0 -24 L80 -50 M0 -24 L0 74" fill="none" strokeWidth={5} />
    <path d="M-44 -62 L38 -36 L38 -8 L20 -14 L20 -30 L-60 -56 Z" fill={AM} strokeWidth={5} />
    <g transform="translate(-40,18) skewY(17)"><rect x={-26} y={-20} width={52} height={34} rx={4} fill="#fff" strokeWidth={4} /></g>
  </g>
);

/* ===================== La calle ===================== */
const PISO = 1230;
const Tienda = ({ x, nombre, color, oscuro, cortina = 0, uid }) => {
  const W = 490, y0 = 690;
  const caida = cortina * 348;
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={0} y={y0} width={W} height={PISO - y0} fill="#F4EBD8" {...S} />
      <rect x={-12} y={y0 - 22} width={W + 24} height={34} rx={6} fill="#D9CBAE" {...S} />
      {/* letrero */}
      <rect x={26} y={y0 + 26} width={W - 52} height={108} rx={14} fill={color} {...S} />
      <text x={W / 2} y={y0 + 62} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={27} letterSpacing={7} fill="#fff" opacity={0.92}>REPUESTOS</text>
      <text x={W / 2} y={y0 + 116} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill="#fff">{nombre}</text>
      {/* vitrina */}
      <rect x={30} y={880} width={268} height={240} rx={6} fill="#2D4A73" {...S} />
      {[0, 1].map((f) => (
        <g key={f}>
          {[0, 1, 2, 3].map((i) => <CajaRep key={i} x={44 + i * 62} y={990 + f * 112} w={50} h={46 + ((i * 3 + f * 2) % 4) * 12} c={COL[(i + f * 2) % 5]} />)}
          <path d={`M34 ${992 + f * 112} h260`} stroke={L} strokeWidth={9} />
        </g>
      ))}
      <path d="M50 896 L96 896 L60 960 Z" fill="#fff" opacity={0.25} />
      <rect x={30} y={1120} width={268} height={110} fill={oscuro} {...S} />
      {/* puerta */}
      <rect x={328} y={880} width={136} height={350} rx={6} fill="#4B6894" {...S} />
      <rect x={348} y={902} width={96} height={196} rx={6} fill="#CDE8FA" {...S} strokeWidth={5} />
      <path d="M362 1000 L420 918" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><circle cx={446} cy={1122} r={9} fill={AM} {...S} strokeWidth={4} />
      {/* toldo */}
      <g {...S} strokeWidth={5}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${14 + i * 66} 838 h66 v34 q-33 34 -66 0 Z`} fill={i % 2 ? '#fff' : color} />)}
      </g>
      {/* cortina metálica */}
      {cortina > 0.01 ? (
        <g>
          <clipPath id={`cort-${uid}`}><rect x={16} y={882} width={W - 32} height={caida} /></clipPath>
          <g clipPath={`url(#cort-${uid})`}>
            <rect x={16} y={882} width={W - 32} height={350} fill="#A9B3C4" />
            {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M16 ${(((caida + i * 24) % 384) + 870)} h${W - 32}`} stroke="#7F8BA0" strokeWidth={5} />)}
          </g>
          <rect x={16} y={882} width={W - 32} height={caida} fill="none" {...S} />
          <rect x={16} y={874 + caida} width={W - 32} height={16} rx={6} fill="#6B778C" {...S} strokeWidth={5} />
          {cortina > 0.97 ? <g transform={`translate(${W / 2},1056) rotate(-3)`}><rect x={-128} y={-40} width={256} height={80} rx={10} fill="#fff" {...S} /><text y={18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={48} fill={ROJO}>CERRADO</text></g> : null}
        </g>
      ) : null}
    </g>
  );
};

// La segunda puerta: (0,0) = centro abajo. abre 0..1, luz 0..1, trazo 0..1 (aparece), marca: muestra el logo adentro
export const Puerta2 = ({ x = 0, y = 0, k = 1, abre = 0, luz = 0, ve = 1, cartel = null, uid = 'p' }) => {
  const w = 216, h = 400;
  const lado = Math.cos(abre * Math.PI * 0.42);            // ancho aparente de la hoja
  const borde = Math.sin(abre * Math.PI * 0.42) * 34;      // perspectiva de la hoja abierta
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={ve}>
      <defs>
        <radialGradient id={`halo-${uid}`}><stop offset="0" stopColor="#FFE680" stopOpacity="0.95" /><stop offset="0.45" stopColor="#6AA7FF" stopOpacity="0.5" /><stop offset="1" stopColor="#6AA7FF" stopOpacity="0" /></radialGradient>
        <linearGradient id={`dentro-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#DCE9FF" /></linearGradient>
      </defs>
      {luz > 0 ? <ellipse cx={0} cy={-h / 2} rx={360} ry={420} fill={`url(#halo-${uid})`} opacity={luz} /> : null}
      {abre > 0 ? <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 + 120 * abre} 150 L${-w / 2 - 90 * abre} 150 Z`} fill="#FFF3B8" opacity={0.75 * abre} /> : null}
      <rect x={-w / 2 - 16} y={-h - 16} width={w + 32} height={h + 16} rx={10} fill={AM} {...S} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={`url(#dentro-${uid})`} {...S} />
      {abre > 0.15 ? (
        <g opacity={Math.min(1, (abre - 0.15) * 2)}>
          <LogoOficial x={28} y={-h / 2 - 40} w={136} />
          <text x={28} y={-h / 2 + 34} textAnchor="middle" fontFamily={MARCA} fontWeight={700} fontSize={27} letterSpacing={-0.6}><tspan fill={GR}>Repues</tspan><tspan fill={AZ}>Top</tspan></text>
        </g>
      ) : null}
      {/* hoja con bisagra a la izquierda */}
      <g>
        <path d={`M${-w / 2} ${-h} L${-w / 2 + w * lado} ${-h + borde} L${-w / 2 + w * lado} ${borde} L${-w / 2} 0 Z`} fill={AZ} {...S} />
        {lado > 0.3 ? (
          <g transform={`translate(${-w / 2},0) scale(${lado},1) skewY(${(Math.atan2(borde, w) * 180) / Math.PI})`}>
            <rect x={28} y={-h + 34} width={w - 56} height={140} rx={8} fill="#2E6BE0" {...S} strokeWidth={5} />
            <rect x={28} y={-h + 206} width={w - 56} height={150} rx={8} fill="#2E6BE0" {...S} strokeWidth={5} />
            <circle cx={w - 26} cy={-h / 2 + 12} r={12} fill={AM} {...S} strokeWidth={5} />
          </g>
        ) : null}
      </g>
      {cartel ? <g transform={`translate(0,${-h - 62})`}><rect x={-150} y={-34} width={300} height={66} rx={33} fill="#fff" {...S} /><text y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill={AZ}>{cartel}</text></g> : null}
    </g>
  );
};

const Nubes = ({ f }) => (
  <g fill="#fff" opacity={0.9}>
    {[[120, 250, 1], [760, 190, 1.25], [1320, 300, 1]].map(([x, y, k], i) => (
      <g key={i} transform={`translate(${x + f * 0.35},${y}) scale(${k})`}><circle cx={0} cy={0} r={38} /><circle cx={46} cy={-18} r={50} /><circle cx={98} cy={0} r={36} /><rect x={-4} y={0} width={104} height={36} rx={18} /></g>
    ))}
  </g>
);

/* noche 0..1 = oscurece todo; lo iluminado se dibuja después (encima) */
export const Calle = ({ f, cam = [540, 960, 1], noche = 0, cortL = 0, cortC = 0, puerta = null, children = null, encima = null, amanece = 0 }) => {
  const [cx, cy, z] = cam;
  const luces = noche > 0.4;
  return (
    <AbsoluteFill style={{ background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={amanece ? '#8EC5F2' : '#A9D6F7'} /><stop offset="1" stopColor={amanece ? '#FFE2B0' : '#DDF0FC'} /></linearGradient>
          <radialGradient id="sol"><stop offset="0" stopColor="#FFF1B0" /><stop offset="0.4" stopColor="#FFD85A" stopOpacity="0.7" /><stop offset="1" stopColor="#FFD85A" stopOpacity="0" /></radialGradient>
        </defs>
        <g transform={`translate(540,960) scale(${z}) translate(${-cx},${-cy})`}>
          <rect x={-700} y={-600} width={3000} height={1900} fill="url(#cielo)" />
          {amanece ? <circle cx={800} cy={620 - amanece * 240} r={230} fill="url(#sol)" /> : null}
          <Nubes f={f} />
          {/* edificios del fondo */}
          <g {...S} strokeWidth={5} opacity={0.75}>
            {[[-320, 430, 250], [-60, 520, 190], [150, 380, 210], [430, 500, 230], [680, 420, 190], [900, 540, 240], [1160, 400, 220], [1400, 500, 260]].map(([x, y, w], i) => (
              <g key={i}><rect x={x} y={y} width={w} height={900} fill={['#C6D6EA', '#B5C9E2', '#D2DFEF'][i % 3]} />
                {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={x + 24 + c * (w / 3.4)} y={y + 34 + r * 74} width={30} height={40} fill={luces && (r + c + i) % 3 === 0 ? '#FFD85A' : '#8FA9CC'} strokeWidth={3} />))}</g>
            ))}
          </g>
          {/* muro de Carmen que sigue hacia la derecha: ahí está la segunda puerta */}
          <rect x={1050} y={690} width={420} height={540} fill="#EFE3CB" {...S} />
          {[[1076, 740], [1396, 800], [1406, 1130], [1070, 1150]].map(([x, y], i) => <path key={i} d={`M${x} ${y} h44 v20 h-44 Z M${x + 22} ${y + 20} h44 v20 h-44 Z`} fill="#DCCBA6" stroke="none" />)}
          <rect x={-520} y={690} width={550} height={540} fill="#C9D3E2" {...S} />
          <Tienda x={30} nombre="DON LUIS" color="#9A5B3A" oscuro="#7A452A" cortina={cortL} uid="l" />
          <Tienda x={560} nombre="CARMEN" color="#7B4FA3" oscuro="#5C3A7D" cortina={cortC} uid="c" />
          {/* vereda y calle */}
          <rect x={-700} y={PISO} width={3000} height={130} fill="#D3D7DF" {...S} />
          {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-600 + i * 200} ${PISO} l-30 130`} stroke={L} strokeWidth={4} opacity={0.3} />)}
          <rect x={-700} y={PISO + 130} width={3000} height={1200} fill="#5B6478" {...S} />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-560 + i * 260} y={PISO + 520} width={140} height={20} rx={8} fill="#F4F6FA" opacity={0.75} />)}
          {children}
          {noche > 0 ? <rect x={-700} y={-600} width={3000} height={3200} fill="#0A1230" opacity={noche * 0.7} /> : null}
          {noche > 0 ? (
            <g opacity={noche}>
              {[[90, 260], [240, 130], [420, 300], [640, 160], [1000, 240], [1180, 120], [1360, 280], [330, 420]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />)}
              <path d="M850 190 a78 78 0 1 0 74 112 a62 62 0 1 1 -74 -112 Z" fill="#FFF3C4" />
            </g>
          ) : null}
          {puerta ? <Puerta2 x={1230} y={PISO} uid="calle" {...puerta} /> : null}
          {encima}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ===================== Textos ===================== */
export const Pildora = ({ top, e, children, color = AM, tinta = NOCHE, size = 46, rot = 0, left = 0, right = 0, borde = L }) => (
  <div style={{ position: 'absolute', top, left, right, display: 'flex', justifyContent: 'center', transform: `scale(${e}) rotate(${rot}deg)`, opacity: Math.min(1, e * 1.5) }}>
    <div style={{ background: color, color: tinta, border: `7px solid ${borde}`, fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 1.12, padding: '14px 34px', borderRadius: 999, boxShadow: '0 9px 0 rgba(27,36,64,0.35)', whiteSpace: 'nowrap' }}>{children}</div>
  </div>
);

export const Subtitulos = ({ grupos = DATOS.grupos }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gs = grupos;
  let k = -1;
  for (let i = 0; i < gs.length; i++) if (t >= gs[i][0][1] - 0.06) k = i;
  if (k < 0) return null;
  const g = gs[k];
  if (t > g[g.length - 1][2] + 0.5) return null;
  let act = 0;
  g.forEach((p, i) => { if (t >= p[1] - 0.04) act = i; });
  const e = salta(f, Math.max(0, s(g[0][1] - 0.06)), 14, 230);
  return (
    <div style={{ position: 'absolute', left: 56, right: 56, top: 1400, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.88 + 0.12 * e})` }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 8px', fontFamily: F, fontWeight: 800, fontSize: 68, lineHeight: 1.1 }}>
        {g.map(([p, a], i) => {
          const on = i === act;
          const marca = p.startsWith('RepuesTop');
          return (
            <span key={i} style={{ padding: '4px 18px 8px', borderRadius: 18, color: on ? NOCHE : '#fff', background: on ? AM : 'transparent', WebkitTextStroke: on ? '0' : `14px ${NOCHE}`, paintOrder: 'stroke fill', opacity: t >= a - 0.12 ? 1 : 0.35 }}>
              {marca ? p.replace(/[.,]/g, '') : p.replace(/[.,:]$/, '').toUpperCase()}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ===================== 1 y 2 · La calle de día ===================== */
const EscenaCalle = () => {
  const f = useCurrentFrame();
  const z = tr(f, s(7.2), s(8.3));
  const cam = [540 + z * 590, 960 + z * 40, 1 + 0.03 * tr(f, 0, s(7), 0, 1, Easing.linear) + z * 0.62];
  const tit = 1 - tr(f, s(4.7), s(5.0));
  const p1 = salta(f, s(5.2)), p2 = salta(f, s(5.45)), igual = salta(f, s(6.1), 9);
  const sale = 1 - tr(f, s(7.1), s(7.35));
  const p = salta(f, s(8.2), 10, 140);
  const luis = salta(f, s(3.05), 9, 220), car = salta(f, s(4.05), 9, 220);
  const salto = (v) => -Math.sin(Math.min(1, v) * Math.PI) * 42;
  const habla = boca(f);
  return (
    <AbsoluteFill>
      <Calle f={f} cam={cam} puerta={{ ve: 1, luz: p * 0.9 * (0.85 + 0.15 * Math.sin(f / 5)), cartel: null }}>
        <g transform={`translate(190,${PISO + 70 + salto(luis)}) scale(0.46)`}><Luis expresion="neutro" uid="c1" mirada={[0.4, 0.1]} parp={parpadeo(f)} /></g>
        <g transform={`translate(905,${PISO + 70 + salto(car)}) scale(0.46)`}><Carmen expresion={z > 0.2 ? 'feliz' : 'neutro'} pose={z > 0.2 ? 'senala' : 'quieto'} uid="c1" /></g>
      </Calle>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity: sale }}>
        {[[275, p1], [805, p2]].map(([x, e], i) => (e > 0 ? (
          <g key={i} transform={`translate(${x},${470 - 10 * Math.sin(f / 10 + i)}) scale(${e})`}>
            <circle r={104} fill="#fff" {...S} /><Disco x={0} y={-6} r={74} /><Etiqueta x={0} y={118} texto="$ $ $" w={170} color={AM} />
          </g>
        ) : null))}
        <g transform={`translate(${-500 + f * 11},1800) scale(0.9)`}><AutoLado /></g>
        {igual > 0 ? <g transform={`translate(540,470) scale(${igual})`}><circle r={62} fill={AZ} {...S} /><path d="M-28 -13 H28 M-28 15 H28" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g> : null}
      </svg>
      <RepuestinApp x={338} y={950} w={404} f={f} habla={habla} medalla e={sale} />
      {tit > 0 ? (
        <div style={{ position: 'absolute', top: 236, left: 50, right: 50, textAlign: 'center', opacity: tit, transform: `translateY(${(1 - tit) * -50}px)` }}>
          <div style={{ display: 'inline-block', background: '#fff', border: `8px solid ${L}`, borderRadius: 40, padding: '26px 44px 32px', boxShadow: '0 12px 0 rgba(27,36,64,0.35)', fontFamily: F, fontWeight: 800, fontSize: 82, lineHeight: 1.06, color: NOCHE }}>
            ¿Cuántas <span style={{ color: AZ }}>puertas</span><br />tiene tu tienda?
          </div>
        </div>
      ) : null}
      {f > s(8.3) ? <Pildora top={420} e={salta(f, s(8.35))} rot={-2} size={56}>La segunda puerta</Pildora> : null}
    </AbsoluteFill>
  );
};

/* ===================== 3 · Don Luis espera ===================== */
const EscenaInterior = () => {
  const f = useCurrentFrame();
  const g = f + s(TP.interior);
  const cuaderno = tr(f, s(1.85), s(2.5));
  const z = 1.0 + 0.32 * cuaderno;
  const cx = 540 + 60 * cuaderno, cy = 960 + 210 * cuaderno;
  const pasa = (off) => ((f * 5.2 + off) % 900) - 150;
  const ang = f * 5;
  return (
    <AbsoluteFill style={{ background: '#D8CDB8' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540,960) scale(${z}) translate(${-cx},${-cy})`}>
          <rect x={-200} y={-100} width={1500} height={1500} fill="#E3D8C2" />
          <rect x={-200} y={1120} width={1500} height={900} fill="#B9AA8C" />
          {/* estantes */}
          {[0, 1, 2].map((r) => (
            <g key={r}>
              {[0, 1, 2, 3, 4].map((i) => <CajaRep key={i} x={40 + i * 88} y={452 + r * 210} w={70} h={70 + ((i * 5 + r * 3) % 4) * 18} c={['#C9B27A', '#B98B7C', '#E8E2D4', '#9FB0C6', '#A9BBAA'][(i + r) % 5]} />)}
              <rect x={10} y={452 + r * 210} width={490} height={20} rx={5} fill="#8A6B3D" {...S} />
            </g>
          ))}
          {/* telaraña: nadie mueve esos repuestos */}
          <path d="M10 330 L96 330 M10 330 L10 420 M10 330 L74 398 M52 330 Q48 372 10 376 M82 330 Q76 398 10 408" fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} />
          {/* puerta de vidrio: la gente pasa de largo */}
          <rect x={580} y={330} width={440} height={800} rx={10} fill="#8A6B3D" {...S} />
          <clipPath id="vidrio"><rect x={606} y={356} width={388} height={774} /></clipPath>
          <rect x={606} y={356} width={388} height={774} fill="#CFE7F8" />
          <g clipPath="url(#vidrio)">
            <rect x={606} y={1010} width={388} height={130} fill="#B9C0CE" />
            {[[0, '#8C9BB5', 1], [430, '#A3AFC4', 0.92]].map(([o, c, k], i) => (
              <g key={i} transform={`translate(${570 + pasa(o)},${1050 + Math.abs(Math.sin((f + o) / 5)) * -8}) scale(${k})`} fill={c}>
                <circle cx={0} cy={-470} r={52} /><path d="M-62 -390 Q0 -430 62 -390 L54 -190 L-54 -190 Z" />
                <path d={`M-22 -200 L${-22 + Math.sin(f / 4 + i) * 44} 0 M22 -200 L${22 - Math.sin(f / 4 + i) * 44} 0`} stroke={c} strokeWidth={40} strokeLinecap="round" />
              </g>
            ))}
          </g>
          <rect x={606} y={356} width={388} height={774} fill="none" {...S} /><path d="M800 356 V1130" stroke={L} strokeWidth={10} />
          <path d="M640 420 L710 420 L650 560 Z" fill="#fff" opacity={0.4} />
          {/* reloj */}
          <g transform="translate(540,236)"><circle r={70} fill="#fff" {...S} /><path d={`M0 0 L0 -44`} stroke={L} strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang})`} /><path d="M0 0 L0 -28" stroke={ROJO} strokeWidth={9} strokeLinecap="round" transform={`rotate(${ang / 12 + 120})`} /><circle r={7} fill={L} /></g>
          {/* don Luis apoyado en el mesón */}
          <g transform={`translate(430,${1500 + Math.sin(f / 16) * 3}) scale(1.08)`}>
            <Luis piernas={false} expresion={cuaderno > 0.4 ? 'preocupado' : 'canchero'} uid="in" mirada={cuaderno > 0.4 ? [0.5, 0.9] : [0.9, -0.1]} cabeza={cuaderno > 0.4 ? 5 : -4} parp={parpadeo(f, 60, 30)}
              a={{ codo: [-190, -400], muneca: [-120, -318], mano: 'puno' }} b={{ codo: [190, -400], muneca: [206, -318], mano: 'puno', flip: true }} />
          </g>
          {/* mesón */}
          <rect x={-200} y={1180} width={1500} height={60} rx={8} fill="#A8793F" {...S} />
          <rect x={-200} y={1240} width={1500} height={800} fill="#7F5A2C" {...S} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-120 + i * 330} y={1290} width={280} height={420} rx={14} fill="#8F6836" {...S} strokeWidth={5} />)}
          {/* cuaderno con tachones */}
          <g transform={`translate(690,1196) scale(${1 + 0.12 * cuaderno}) rotate(-3)`}>
            <path d="M-170 20 L-150 -58 Q-70 -84 0 -56 Q70 -84 150 -58 L170 20 Q80 -6 0 22 Q-80 -6 -170 20 Z" fill="#B23A2E" {...S} transform="translate(0,12)" />
            <path d="M-166 12 L-146 -62 Q-70 -86 0 -58 L0 16 Q-80 -14 -166 12 Z" fill="#FFFDF5" {...S} /><path d="M166 12 L146 -62 Q70 -86 0 -58 L0 16 Q80 -14 166 12 Z" fill="#FFFDF5" {...S} />
            {[0, 1, 2].map((i) => <g key={i} fill="none" strokeLinecap="round"><path d={`M${-128 - i * 5} ${-52 + i * 20} q44 -12 ${88 - i * 8} 0`} stroke="#6B7A90" strokeWidth={6} /><path d={`M28 ${-58 + i * 20} q44 -12 ${88 - i * 12} 4`} stroke="#6B7A90" strokeWidth={6} /></g>)}
            <path d="M-136 -40 L-60 -58 M34 -30 L118 -44 M40 -56 L96 -62" stroke={ROJO} strokeWidth={8} strokeLinecap="round" />
          </g>
          <path d="M880 1204 L980 1170" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d="M880 1204 L980 1170" stroke={AM} strokeWidth={12} strokeLinecap="round" />
        </g>
      </svg>
      <AbsoluteFill style={{ background: 'rgba(120,110,95,0.16)' }} />
      {cuaderno < 0.2 ? <Pildora top={1020} e={salta(f, s(0.75))} left={560} right={0} size={44} rot={3} color="#fff">Pasan de largo</Pildora> : null}
    </AbsoluteFill>
  );
};

/* ===================== 4 · Las dos cierran ===================== */
const EscenaCierra = () => {
  const f = useCurrentFrame();
  const noche = tr(f, s(0.3), s(2.9));
  const cortL = tr(f, s(0.75), s(1.5), 0, 1, Easing.in(Easing.quad));
  const cortC = tr(f, s(3.4), s(4.1), 0, 1, Easing.in(Easing.quad));
  const aC = tr(f, s(2.45), s(3.1));
  const mez = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const cam = mez(mez([330, 985, 1.42], [300, 985, 1.5], tr(f, 0, s(2.5))), [805, 985, 1.5], aC);
  const golpe = [s(1.5), s(4.1)].reduce((a, c) => a + (f >= c && f < c + 8 ? Math.sin((f - c) * 2.4) * (8 - (f - c)) * 0.9 : 0), 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateY(${golpe}px)` }}>
        <Calle f={f} cam={cam} noche={noche} cortL={cortL} cortC={cortC} puerta={{ abre: 0, luz: 0 }}>
          {f < s(3) ? <g transform={`translate(${212 - tr(f, s(1.6), s(2.8)) * 260},${PISO + 74}) scale(0.46)`}><Luis expresion="canchero" uid="ci" mirada={[f < s(1.6) ? 0.6 : -0.4, 0.4]} a={f < s(1.6) ? { codo: [-196, -640 + cortL * 130], muneca: [-206, -790 + cortL * 330], mano: 'puno', rot: 180 - cortL * 150 } : undefined} /></g> : null}
          {f > s(2.3) ? <g transform={`translate(1012,${PISO + 74}) scale(0.46)`}><Carmen expresion="neutro" pose="quieto" uid="ci" mirada={[-0.6, 0]} /></g> : null}
        </Calle>
      </AbsoluteFill>
      {f > s(0.35) ? <Pildora top={270} e={salta(f, s(0.35))} size={58} color="#fff">🕖 19:00</Pildora> : null}
    </AbsoluteFill>
  );
};

/* ===================== 5 · Las diez de la noche: la segunda puerta sigue abierta ===================== */
const EscenaNoche = () => {
  const f = useCurrentFrame(), g = f + s(TP.noche);
  const z = tr(f, s(3.45), s(4.05), 0, 1, Easing.in(Easing.cubic));   // la cámara entra por la puerta
  const abre = f < s(1.6) ? 0 : spring({ frame: f - s(1.6), fps: FPS, config: { damping: 13, stiffness: 75 } });
  return (
    <AbsoluteFill>
      <Calle f={f} cam={[1120 + 110 * z, 985 + 60 * z, 1.75 + 3.4 * z]} noche={1} cortL={1} cortC={1} puerta={{ abre, luz: tr(f, s(1.2), s(2)) * (0.9 + 0.1 * Math.sin(f / 6)) }}
        encima={<g transform="translate(965,1300) scale(0.5)"><Carmen expresion={f > s(1.6) ? 'feliz' : 'neutro'} pose={f > s(1.3) ? 'senala' : 'quieto'} uid="no" mirada={[0.6, 0]} /></g>} />
      <Pildora top={262} e={salta(f, 4) * (1 - z)} size={62} color="#fff">🕙 22:00</Pildora>
      {f > s(2.7) ? <Pildora top={392} e={salta(f, s(2.7), 10) * (1 - z)} size={54} rot={-2}>Abierta a toda hora</Pildora> : null}
      <RepuestinApp x={745} y={1108} w={285} f={g} habla={boca(g)} medalla e={salta(f, 5, 12, 140) * (1 - z)} />
      <AbsoluteFill style={{ background: '#fff', opacity: tr(f, s(3.85), s(4.05)) }} />
    </AbsoluteFill>
  );
};

/* ===================== 5b · Vistas reales de RepuesTop (entorno de pruebas) ===================== */
const VISTAS = [['excel.png', 'Subes tu Excel', 686, 225, AZ, '#fff'], ['publica.png', 'Publicas tus repuestos', 630, 222, AM, NOCHE], ['busqueda.png', 'Te encuentran', 560, 330, AZ, '#fff'], ['cotiza.png', 'Cotizas por el chat', 402, 152, AM, NOCHE]];
const EN_VISTA = [0.1, 1.12, 2.1, 3.1];
const EscenaVistas = () => {
  const f = useCurrentFrame(), g = f + s(TP.vistas), AN = 940;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#EAF1FF 0%,#EAF1FF 50%,#0F4EC2 50.2%,#0B3C98 100%)' }}>
      {VISTAS.map(([src, tit, w, h, color, tinta], i) => {
        const e = salta(f, s(EN_VISTA[i]), 14, 150);
        const atras = EN_VISTA.slice(i + 1).reduce((a, x) => a + salta(f, s(x), 16, 130), 0);
        if (e <= 0) return null;
        return (
          <div key={src} style={{ position: 'absolute', left: (1080 - AN) / 2 - 8, top: 236 + i * 92, transform: `translateY(${(1 - e) * 600}px) scale(${1 - atras * 0.035}) rotate(${[-1.2, 1, -0.8, 0.8][i]}deg)`, transformOrigin: '50% 0' }}>
            <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 34, overflow: 'hidden', boxShadow: '0 18px 40px rgba(11,20,54,0.35)' }}>
              <div style={{ background: color, color: tinta, borderBottom: `8px solid ${L}`, fontFamily: F, fontWeight: 800, fontSize: 56, lineHeight: 1.05, padding: '12px 32px 18px' }}>{tit}</div>
              <div style={{ width: AN, height: (AN * h) / w, overflow: 'hidden' }}><Img src={staticFile(`vistas/${src}`)} style={{ width: AN, display: 'block' }} /></div>
            </div>
          </div>
        );
      })}
      <RepuestinApp x={335} y={985} w={410} f={g} habla={boca(g)} e={salta(f, 2, 13, 140)} medalla />
    </AbsoluteFill>
  );
};

/* ===================== 5c · Clientes nuevos de todo Chile ===================== */
const MX = 420, MY = 225, MK = 1.12;
const CIU = Object.fromEntries(Object.entries(CHILE.ciudades).map(([k, [x, y]]) => [k, [MX + x * MK, MY + y * MK]]));
// segundos del reel: siguen «clientes nuevos de todo Chile» y los nombres que dice la voz
const ORDEN = [['Santiago', 26.5], ['Antofagasta', 26.7], ['Temuco', 26.9], ['La Serena', 27.1], ['Puerto Montt', 27.35], ['Coyhaique', 27.6], ['Arica', 28.45], ['Punta Arenas', 29.05]];
const Cliente = ({ x, y, e, color }) => (
  <g transform={`translate(${x},${y}) scale(${e})`}>
    <path d="M0 0 C-14 -22 -34 -34 -34 -62 A34 34 0 1 1 34 -62 C34 -34 14 -22 0 0 Z" fill={color} {...S} strokeWidth={6} />
    <circle cx={0} cy={-70} r={10} fill="#fff" /><path d="M-18 -44 Q0 -66 18 -44 Z" fill="#fff" />
  </g>
);
const EscenaChile = () => {
  const f = useCurrentFrame(), g = f + s(TP.chile), t = (x) => s(x - TP.chile);
  const D = [905, 1010];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C5BD6" /><stop offset="1" stopColor="#0B3C98" /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#mar)" />
        {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${((i * 211 + f) % 1200) - 60} ${140 + i * 78} q14 -12 28 0 q14 12 28 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.14} strokeLinecap="round" />)}
        <g transform={`translate(${MX},${MY + (1 - salta(f, 0, 15, 120)) * 300}) scale(${MK})`}><path d={CHILE.d} fill="#0A2E78" stroke="#0A2E78" strokeWidth={16} strokeLinejoin="round" transform="translate(7,10)" opacity={0.6} /><path d={CHILE.d} fill="#fff" stroke={L} strokeWidth={10} strokeLinejoin="round" /><path d={CHILE.d} fill="#FFF6CF" stroke="#FFF6CF" strokeWidth={1.5} strokeLinejoin="round" /></g>
        {ORDEN.map(([c, seg]) => {
          const [x, y] = CIU[c], p = tr(f, t(seg + 0.1), t(seg + 0.65));
          const q = [Math.max(x, D[0]) - 40, Math.min(y, D[1]) - 90 + (y > D[1] ? 260 : 0)];
          const pt = (u) => [(1 - u) ** 2 * x + 2 * (1 - u) * u * q[0] + u * u * D[0], (1 - u) ** 2 * y + 2 * (1 - u) * u * q[1] + u * u * (D[1] - 150)];
          const va = ((f - t(seg + 0.65)) / 26) % 1, b = va > 0 ? pt(va) : null;
          return p > 0 ? <g key={c}><path d={`M${x} ${y} Q${q[0]} ${q[1]} ${D[0]} ${D[1] - 150}`} fill="none" stroke={AM} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={0.9} />{b ? <circle cx={b[0]} cy={b[1]} r={11} fill="#fff" stroke={L} strokeWidth={4} /> : null}</g> : null;
        })}
        <g transform={`translate(${D[0]},${D[1] + 80}) scale(${0.78 * salta(f, 6, 12, 150)})`}><Puerta2 abre={1} luz={0.8} uid="chi" cartel="Carmen" /></g>
        {ORDEN.map(([c, seg], i) => <Cliente key={c} x={CIU[c][0]} y={CIU[c][1]} e={0.92 * salta(f, t(seg), 9, 220)} color={[AZ, VERDE, ROJO, '#7B4FA3'][i % 4]} />)}
        {ORDEN.map(([c, seg]) => {
          const e = salta(f, t(seg), 12, 200), der = c === 'Punta Arenas', fin = der || c === 'Arica', w = c.length * (fin ? 23 : 17) + 36;
          return <g key={c} transform={`translate(${CIU[c][0] + (der ? 54 + w : -54)},${CIU[c][1] - 46}) scale(${e})`}><rect x={-w} y={-28} width={w} height={54} rx={27} fill={fin ? AM : '#fff'} {...S} strokeWidth={5} /><text x={-w / 2} y={fin ? 11 : 10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={fin ? 38 : 29} fill={NOCHE}>{c}</text></g>;
        })}
      </svg>
      <Pildora top={250} left={650} right={10} e={salta(f, t(26.45))} size={44} rot={2}>Clientes nuevos</Pildora>
      <RepuestinApp x={36} y={1030} w={330} f={g} habla={boca(g)} medalla e={salta(f, 1, 13, 150)} />
      <div style={{ position: 'absolute', top: 1612, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,0.85)' }}>Envío a regiones: se paga al recibir</div>
    </AbsoluteFill>
  );
};

/* ===================== 6 · Otra ciudad, 22:00: busca por patente ===================== */
const Ciudad = ({ f }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
    <defs><linearGradient id="nocheG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1436" /><stop offset="1" stopColor="#24407F" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#nocheG)" />
    {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 131) % 720} r={2 + (i % 3) * 1.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(f / 14 + i))} />)}
    <path d="M830 200 a82 82 0 1 0 78 118 a66 66 0 1 1 -78 -118 Z" fill="#FFF3C4" />
    {/* cerros y luces de otra ciudad */}
    <path d="M-20 900 Q160 700 360 860 Q560 660 760 840 Q920 720 1100 860 L1100 1300 L-20 1300 Z" fill="#1B2F63" {...S} />
    {Array.from({ length: 46 }).map((_, i) => <rect key={i} x={(i * 83) % 1060} y={930 + ((i * 47) % 250)} width={14} height={14} rx={2} fill={i % 4 ? '#FFD85A' : '#FFF3C4'} opacity={0.55 + 0.4 * Math.sin(f / 20 + i * 2)} />)}
    <rect x={-20} y={1240} width={1120} height={120} fill="#3A4668" {...S} /><rect x={-20} y={1360} width={1120} height={600} fill="#2A3350" {...S} />
  </svg>
);
export const AutoLado = () => (
  <g {...S}>
    <path d="M-330 -70 L-330 -170 Q-320 -190 -280 -194 L-210 -200 L-140 -296 Q-124 -312 -96 -312 L96 -312 Q122 -312 140 -294 L218 -200 L300 -184 Q336 -176 338 -140 L338 -70 Z" fill="#3F86C9" />
    <path d="M-178 -202 L-120 -280 L-14 -280 L-14 -202 Z M14 -202 L14 -280 L96 -280 L166 -202 Z" fill="#CDE8FA" />
    <path d="M-330 -96 H338" strokeWidth={5} opacity={0.5} /><rect x={302} y={-164} width={34} height={28} rx={8} fill="#FFE680" />
    {[-200, 206].map((x) => <g key={x}><circle cx={x} cy={-66} r={66} fill="#2B3350" /><circle cx={x} cy={-66} r={34} fill="#C7CDD8" /><circle cx={x} cy={-66} r={10} fill={L} /></g>)}
  </g>
);
const EscenaCiudad = () => {
  const f = useCurrentFrame();
  const T = (x) => s(x);   // segundos locales
  const sube = f < T(0.55) ? 0 : spring({ frame: f - T(0.55), fps: FPS, config: { damping: 15, stiffness: 110 } });
  const res = salta(f, T(1.85), 11, 150);
  const W = 560, H = 1010;
  const toca = tr(f, T(1.5), T(1.62)) - tr(f, T(1.66), T(1.8));
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, filter: sube > 0.05 ? `blur(${sube * 9}px)` : 'none', transform: `scale(${1.02 + 0.05 * sube})` }}>
        <Ciudad f={f} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          <g transform="translate(690,1330) scale(0.98)"><AutoLado /></g>
          <g transform={`translate(290,${1345 + Math.sin(f / 15) * 2}) scale(0.78)`}><Personaje quien="cata" expresion="feliz" pose="muestra" uid="ci" mirada={[0.9, 0.5]} /></g>
        </svg>
      </div>
      {sube > 0 ? <AbsoluteFill style={{ background: `rgba(11,20,54,${0.45 * sube})` }} /> : null}
      <Pildora top={252} e={salta(f, 0) * (1 - sube)} size={62} color="#fff">🕙 22:05</Pildora>
      <Pildora top={382} e={salta(f, 2) * (1 - sube)} size={50}>En otra ciudad</Pildora>
      {sube > 0 ? (
        <div style={{ position: 'absolute', left: (1080 - W) / 2, top: 250 + (1 - sube) * 1500, width: W, height: H, borderRadius: 72, background: '#0B1220', padding: 15, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.5)', transform: `scale(${1 - res * 0.06})` }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 58, overflow: 'hidden', background: '#fff' }}>
            <Sequence from={T(0.55)}><OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={s(1.2)} playbackRate={1.5} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></Sequence>
          </div>
        </div>
      ) : null}
      {res > 0 ? (
        <div style={{ position: 'absolute', left: 130, right: 130, top: 800, transform: `translateY(${(1 - res) * 260}px) scale(${0.7 + 0.3 * res}) rotate(-2deg)`, opacity: Math.min(1, res * 1.6) }}>
          <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 38, padding: '28px 32px', boxShadow: '0 16px 0 rgba(27,36,64,0.45)', fontFamily: F, display: 'flex', gap: 28, alignItems: 'center' }}>
            <svg width={210} height={210} viewBox="-105 -105 210 210"><rect x={-100} y={-100} width={200} height={200} rx={26} fill="#E6EEFC" /><Disco x={0} y={0} r={78} /></svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 46, color: NOCHE, lineHeight: 1.1 }}>Disco de freno</div>
              <div style={{ fontWeight: 700, fontSize: 36, color: '#7B4FA3', margin: '8px 0 16px' }}>Repuestos Carmen</div>
              <div style={{ display: 'inline-block', background: VERDE, color: '#fff', fontWeight: 800, fontSize: 32, padding: '8px 20px', borderRadius: 999 }}>✓ Le sirve a tu auto</div>
            </div>
          </div>
        </div>
      ) : null}
      {toca > 0 ? <div style={{ position: 'absolute', left: 490, top: 797, width: 100, height: 100, borderRadius: 999, border: `10px solid ${AM}`, opacity: toca, transform: `scale(${0.6 + toca * 0.6})` }} /> : null}
    </AbsoluteFill>
  );
};

/* ===================== 7 · A Carmen le llega el pedido pagado ===================== */
const EscenaPedido = () => {
  const f = useCurrentFrame();
  const T = (x) => s(x - TP.pedido);
  const av = salta(f, T(34.0), 11, 150);
  const pag = salta(f, T(34.85), 8, 200);
  const vib = f > T(33.95) && f < T(34.5) ? Math.sin(f * 2.4) * 5 : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <rect width={1080} height={1920} fill="#31457E" /><rect y={1330} width={1080} height={600} fill="#6B4A2B" /><rect y={1310} width={1080} height={26} fill="#4E3520" {...S} />
        {/* ventana de noche */}
        <rect x={90} y={560} width={330} height={400} rx={14} fill="#0B1436" {...S} strokeWidth={14} /><path d="M255 560 V960 M90 760 H420" stroke={L} strokeWidth={10} />
        <path d="M330 610 a44 44 0 1 0 42 62 a36 36 0 1 1 -42 -62 Z" fill="#FFF3C4" />{[[130, 620], [200, 700], [150, 860], [320, 880]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" />)}
        {/* lámpara */}
        <g><path d="M900 1310 V760" stroke={L} strokeWidth={18} /><path d="M900 1310 V760" stroke="#C7CDD8" strokeWidth={8} /><ellipse cx={900} cy={850} rx={260} ry={300} fill="#FFE680" opacity={0.2} /><path d="M810 770 L850 640 H950 L990 770 Z" fill={AM} {...S} /></g>
        <g transform={`translate(500,${1440 + Math.sin(f / 15) * 3}) scale(0.9) rotate(${vib * 0.15})`}><Carmen expresion={f < T(34.05) ? 'neutro' : f < T(34.6) ? 'sorpresa' : 'feliz'} pose="muestra" uid="pe" mirada={f < T(34.05) ? [0.8, 0.6] : [0.5, -0.9]} /></g>
      </svg>
      {av > 0 ? (
        <div style={{ position: 'absolute', left: 70, right: 70, top: 250 - (1 - av) * 300 + vib, opacity: Math.min(1, av * 1.4) }}>
          <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 40, padding: '26px 34px', boxShadow: '0 14px 0 rgba(27,36,64,0.45)', display: 'flex', gap: 26, alignItems: 'center', fontFamily: F }}>
            <svg width={120} height={120} viewBox="-60 -60 120 120"><rect x={-58} y={-58} width={116} height={116} rx={28} fill="#E6EEFC" /><LogoOficial x={0} y={0} w={92} /></svg>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 32, color: GR }}>RepuesTop · ahora</div><div style={{ fontWeight: 800, fontSize: 54, color: NOCHE, lineHeight: 1.1 }}>¡Nuevo pedido!</div><div style={{ fontWeight: 700, fontSize: 36, color: GR }}>Disco de freno</div></div>
          </div>
        </div>
      ) : null}
      {pag > 0 ? <Pildora top={470} left={480} e={pag} color={VERDE} tinta="#fff" size={56} rot={-6}>✓ PAGADO</Pildora> : null}
    </AbsoluteFill>
  );
};

/* ===================== 8 · Encargos (captura real del entorno de pruebas) ===================== */
const EscenaEncargo = () => {
  const f = useCurrentFrame();
  const T = (x) => s(x - TP.encargo);
  const car = spring({ frame: f, fps: FPS, config: { damping: 14, stiffness: 130 } });
  const clic = tr(f, T(38.35), T(38.5)) - tr(f, T(38.55), T(38.75));
  const of = salta(f, T(38.8), 10, 150);
  return (
    <AbsoluteFill style={{ background: AZ }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <rect width={1080} height={1920} fill="#EAF1FF" /><path d="M-20 1010 Q540 900 1100 1010 L1100 1960 L-20 1960 Z" fill={AZ} {...S} />
        {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={60 + (i % 8) * 138} cy={200 + Math.floor(i / 8) * 150} r={6} fill="#C5D6F7" />)}
        <g transform={`translate(300,${1475 + Math.sin(f / 14) * 3}) scale(0.72)`}><Carmen expresion={of > 0 ? 'feliz' : 'neutro'} pose={f > T(38.2) ? 'senala' : 'muestra'} uid="en" mirada={[0.6, -0.8]} /></g>
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 250 + (1 - car) * -400, transform: `rotate(${-1.5 + 1.5 * Math.sin(f / 30)}deg)` }}>
        <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 38, overflow: 'hidden', boxShadow: '0 16px 0 rgba(27,36,64,0.35)' }}>
          <div style={{ background: AM, borderBottom: `8px solid ${L}`, fontFamily: F, fontWeight: 800, fontSize: 48, color: NOCHE, padding: '14px 34px' }}>📌 Encargo de un comprador</div>
          <div style={{ padding: '18px 14px 16px' }}><Img src={staticFile('vistas/encargo.png')} style={{ width: '100%', display: 'block' }} /></div>
        </div>
      </div>
      {clic > 0 ? <div style={{ position: 'absolute', left: 815, top: 372, width: 130, height: 130, borderRadius: 999, border: `12px solid ${AM}`, opacity: clic, transform: `scale(${0.5 + clic * 0.6})` }} /> : null}
      {of > 0 ? (
        <div style={{ position: 'absolute', left: 470, right: 60, top: 900, transform: `scale(${of}) rotate(3deg)`, transformOrigin: 'left center' }}>
          <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 34, padding: '24px 30px', boxShadow: '0 14px 0 rgba(27,36,64,0.45)', fontFamily: F }}>
            <div style={{ fontWeight: 700, fontSize: 34, color: '#7B4FA3' }}>Repuestos Carmen</div><div style={{ fontWeight: 800, fontSize: 50, color: NOCHE, lineHeight: 1.12 }}>«Yo lo tengo»</div>
            <div style={{ marginTop: 14, display: 'inline-block', background: VERDE, color: '#fff', fontWeight: 800, fontSize: 36, padding: '8px 22px', borderRadius: 999 }}>✓ Oferta enviada</div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ===================== 9 · La mañana siguiente ===================== */
const EscenaManana = () => {
  const f = useCurrentFrame();
  const T = (x) => s(x - TP.manana);
  const aL = tr(f, T(42.25), T(42.9));
  const cam = [830 - aL * 560, 985, 1.46 + aL * 0.06];
  const sube = 1 - 0.62 * tr(f, T(43.1), T(44.6));
  const sol = tr(f, 0, s(1.4));
  const caja = salta(f, T(40.6), 10, 150), chip = salta(f, T(41.5), 10, 160);
  return (
    <AbsoluteFill>
      <Calle f={f} cam={cam} amanece={0.2 + 0.8 * sol} noche={0.35 * (1 - sol)} cortL={sube} cortC={0} puerta={{ abre: 1, luz: 0.35 }}>
        <g transform={`translate(770,${PISO + 78}) scale(0.5)`}><Carmen expresion="feliz" pose={{ a: { codo: [-132, -470], muneca: [-60, -410], mano: 'puno' }, b: { codo: [142, -470], muneca: [78, -410], mano: 'puno', flip: true } }} uid="ma" mirada={[0.2, 0.3]} /></g>
        {caja > 0 ? <Paquete x={776} y={PISO + 78 - 208} k={0.66 * caja} /> : null}
        <g transform={`translate(${190},${PISO + 78}) scale(0.48)`}><Luis expresion={aL > 0.4 && f < T(43.5) ? 'sorpresa' : 'neutro'} uid="ma" mirada={[0.9, -0.1]} parp={aL > 0.4 ? 0.5 : 0.2}
          b={{ codo: [206, -560 - 130 * (1 - sube)], muneca: [232, -640 - 260 * (1 - sube)], mano: 'puno', rot: 180, flip: true }} /></g>
      </Calle>
      <Pildora top={262} e={salta(f, 4) * (1 - aL)} size={58} color="#fff">🌅 A la mañana siguiente</Pildora>
      {chip > 0 ? <Pildora top={400} e={chip * (1 - aL)} size={52} color={VERDE} tinta="#fff" rot={-2}>1 venta por despachar</Pildora> : null}
      {aL > 0.9 ? <Pildora top={300} e={salta(f, T(43.0))} size={56} color="#fff" rot={2}>Recién abriendo…</Pildora> : null}
    </AbsoluteFill>
  );
};

/* ===================== 10 · ¿Cuántas puertas tiene tu tienda? ===================== */
const EscenaFinal = () => {
  const f = useCurrentFrame();
  const g = f + s(TP.final);
  const T = (x) => s(x - TP.final);
  const abre = f < T(47.2) ? 0 : spring({ frame: f - T(47.2), fps: FPS, config: { damping: 12, stiffness: 80 } });
  const p1 = salta(f, 2, 12, 150), p2 = salta(f, T(45.75), 10, 150);
  const bot = salta(f, T(47.75), 10, 160);
  return (
    <AbsoluteFill style={{ background: AZ }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs><radialGradient id="fondoF" cx="0.5" cy="0.4"><stop offset="0" stopColor="#2E6BE0" /><stop offset="1" stopColor="#0B3C98" /></radialGradient></defs>
        <rect width={1080} height={1920} fill="url(#fondoF)" />
        <g opacity={0.1 + 0.14 * abre} transform={`translate(800,880) rotate(${f * 0.5})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500 Z" fill="#fff" transform={`rotate(${i * 30})`} />)}</g>
        <rect y={1180} width={1080} height={760} fill="#0A2E78" /><path d="M0 1180 H1080" stroke={L} strokeWidth={G} />
        {/* puerta 1: el local */}
        <g transform={`translate(230,1180) scale(${p1 * 0.98})`}>
          <rect x={-124} y={-416} width={248} height={416} rx={10} fill="#D9CBAE" {...S} /><rect x={-108} y={-400} width={216} height={400} fill="#8A6B3D" {...S} />
          <rect x={-78} y={-366} width={156} height={150} rx={8} fill="#CDE8FA" {...S} strokeWidth={5} /><circle cx={78} cy={-180} r={12} fill={AM} {...S} strokeWidth={5} />
          <g transform="translate(0,-480)"><rect x={-130} y={-36} width={260} height={70} rx={35} fill="#fff" {...S} /><text y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={38} fill={NOCHE}>Tu local</text></g>
        </g>
        {/* puerta 2 */}
        <g transform={`translate(830,1180) scale(${p2 * (0.98 + 0.06 * abre)})`}><Puerta2 uid="fin" abre={abre} luz={0.35 + 0.65 * abre} /></g>
        {p2 > 0 && abre < 0.3 ? <g transform={`translate(830,690) scale(${p2 * (1 + 0.06 * Math.sin(f / 4))})`}><circle r={54} fill={AM} {...S} /><text y={24} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={68} fill={NOCHE}>?</text></g> : null}
      </svg>
      <RepuestinApp x={322} y={955} w={420} f={g} habla={boca(g)} medalla e={salta(f, 0, 13, 150)} />
      {bot > 0 ? (
        <div style={{ position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${bot})` }}>
          <div style={{ background: AM, border: `8px solid ${L}`, color: NOCHE, fontFamily: F, fontWeight: 800, fontSize: 74, padding: '20px 48px 26px', borderRadius: 999, boxShadow: '0 14px 0 rgba(27,36,64,0.5)' }}>repuestop.cl/vender</div>
        </div>
      ) : null}
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.75)' }}>Historia ilustrativa</div>
    </AbsoluteFill>
  );
};

/* Barrido amarillo/azul entre escenas, como una puerta que se abre */
const Cambio = ({ en }) => {
  const f = useCurrentFrame() - s(en) + 5;
  if (f < 0 || f > 11) return null;
  const x = interpolate(f, [0, 11], [-125, 125]);
  return <AbsoluteFill style={{ transform: `translateX(${x}%) skewX(-8deg)` }}><AbsoluteFill style={{ background: AZ, left: '-12%', right: '-12%', width: 'auto', borderLeft: `46px solid ${AM}`, borderRight: `46px solid ${AM}` }} /></AbsoluteFill>;
};

const ESC = [[TP.calle, TP.interior, EscenaCalle], [TP.interior, TP.cierra, EscenaInterior], [TP.cierra, TP.noche, EscenaCierra], [TP.noche, TP.vistas, EscenaNoche], [TP.vistas, TP.chile, EscenaVistas], [TP.chile, TP.ciudad, EscenaChile],
  [TP.ciudad, TP.pedido, EscenaCiudad],
  [TP.pedido, TP.encargo, EscenaPedido], [TP.encargo, TP.manana, EscenaEncargo], [TP.manana, TP.final, EscenaManana], [TP.final, TP.total, EscenaFinal]];

export const ReelPuerta = () => {
  useFuente();
  return (
    <AbsoluteFill style={{ background: NOCHE }}>
      {ESC.map(([a, b, C], i) => <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}><C /></Sequence>)}
      {ESC.slice(1).filter(([a]) => a !== TP.vistas).map(([a], i) => <Cambio key={i} en={a} />)}
      <Subtitulos />
    </AbsoluteFill>
  );
};
