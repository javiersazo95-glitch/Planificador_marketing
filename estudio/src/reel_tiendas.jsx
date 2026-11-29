// REEL TIENDAS animado «¿Tu catálogo vive en un cuaderno?» — mismo estilo que reel_patente (2D plano en código).
// Personaje nuevo: el repuestero, detrás del mesón (solo se ve de la cintura para arriba).
// Brazos con hombro-codo-muñeca (las poses se interpolan punto a punto) y manos con pulgar.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, interpolate, spring, Easing } from 'remotion';
import { C, FUENTE, lerp, clamp01, Nube, Ampolleta, Subtitulo } from './prueba_patente.jsx';
import { Confeti } from './reel_patente.jsx';

export const FPS = 30;
export const S = (x) => Math.round(x * FPS);
export const PIEL = '#F2BE92', PIEL_OSC = '#D99A6C', PELO = '#3E2A1C', CANAS = '#8C8C8C';
const CAMISA = '#FFFFFF', CAMISA_SOMBRA = '#DDE4EF', DELANTAL = '#1B2440';
const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const tw = (f, a, b) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
export const mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
export const ang = (p, q) => (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;

/* ---------------- Fondo: pared con estanterías + mesón ---------------- */
const CAJAS = ['#F8C805', '#E5483A', '#FFFFFF', '#7FB2FF', '#F8C805', '#FFFFFF', '#E5483A'];
const Estante = ({ x, semilla = 0 }) => (
  <g transform={`translate(${x},0)`}>
    <rect x={0} y={330} width={18} height={900} fill="#0A3A93" />
    <rect x={462} y={330} width={18} height={900} fill="#0A3A93" />
    {[0, 1, 2, 3, 4].map((f) => (
      <g key={f}>
        <rect x={0} y={470 + f * 165} width={480} height={14} fill="#0A3A93" />
        {[0, 1, 2, 3].map((i) => {
          const w = 78 + ((i + f + semilla) % 3) * 14;
          const h = 80 + ((i * 7 + f * 3 + semilla) % 4) * 15;
          return (
            <g key={i}>
              <rect x={30 + i * 108} y={470 + f * 165 - h} width={w} height={h} rx={6} fill={CAJAS[(i + f * 2 + semilla) % CAJAS.length]} />
              <rect x={30 + i * 108 + 12} y={470 + f * 165 - h + 16} width={w - 24} height={10} rx={5} fill="#000" opacity={0.08} />
            </g>
          );
        })}
      </g>
    ))}
  </g>
);
const Letrero = () => (
  <g transform="translate(290,150)">
    <rect x={40} y={-150} width={6} height={150} fill={C.gris} />
    <rect x={454} y={-150} width={6} height={150} fill={C.gris} />
    <rect x={0} y={0} width={500} height={112} rx={14} fill="#E5483A" />
    <text x={250} y={78} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={66} fill="#fff">REPUESTOS</text>
  </g>
);
export const Local = ({ desenfoque = 0 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, filter: desenfoque ? `blur(${desenfoque}px)` : undefined }}>
    <rect width={1080} height={1920} fill="#DCE5F2" />
    <Estante x={-120} semilla={1} />
    <Estante x={720} semilla={2} />
    <Estante x={300} semilla={0} />
  </svg>
);

/* Mesón: cubierta vista apenas desde arriba + frente. y0 = borde de atrás de la cubierta. */
export const MESON_Y = 1180;
export const CINTURA_Y = 1220, ESCALA = 1.3;
export const Meson = ({ children }) => (
  <g>
    <rect x={-20} y={MESON_Y} width={1120} height={70} fill="#EEF2F8" />
    <rect x={-20} y={MESON_Y + 62} width={1120} height={14} fill="#C9D3E2" />
    {children}
    <rect x={-20} y={MESON_Y + 76} width={1120} height={700} fill={C.gris} />
    <rect x={-20} y={MESON_Y + 76} width={1120} height={18} fill="#2D3A4C" />
    <rect x={-20} y={MESON_Y + 120} width={1120} height={16} fill={C.amarillo} opacity={0.9} />
    <text x={540} y={MESON_Y + 215} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={58} letterSpacing={14} fill="#fff" opacity={0.22}>REPUESTOS</text>
  </g>
);

/* ---------------- Cuaderno sobre el mesón (perspectiva leve) ---------------- */
export const Garabatos = ({ x, y, w, tachado = [] }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={x} y={y + i * 11} width={w * (0.55 + ((i * 37) % 40) / 100)} height={4} rx={2} fill="#6B7A90" opacity={0.75} />
        {tachado.includes(i) ? <rect x={x - 4} y={y + i * 11 + 1} width={w * 0.6} height={3} fill="#E5483A" transform={`rotate(-4 ${x} ${y + i * 11})`} /> : null}
      </g>
    ))}
  </g>
);
// t: 0..1 avance de una página que se da vuelta (de derecha a izquierda, sobre el lomo)
export const Cuaderno = ({ cx, cy, vuelta }) => {
  const W = 150, H = 60; // media hoja
  const sk = -14; // inclinación de perspectiva
  const pag = (lado, contenido) => (
    <g transform={`translate(${cx},${cy}) skewX(${sk})`}>
      <rect x={lado < 0 ? -W : 0} y={0} width={W} height={H} rx={4} fill="#FFFDF5" />
      {contenido}
    </g>
  );
  const s = Math.cos(vuelta * Math.PI); // 1 -> -1
  return (
    <g>
      <g transform={`translate(${cx},${cy + 6}) skewX(${sk})`}><rect x={-W - 6} y={0} width={2 * W + 12} height={H + 4} rx={6} fill="#B23A2E" /></g>
      {pag(-1, <Garabatos x={-W + 14} y={8} w={W - 30} tachado={[1, 3]} />)}
      {pag(1, <Garabatos x={14} y={8} w={W - 30} tachado={[0, 2]} />)}
      {vuelta > 0 && vuelta < 1 ? (
        <g transform={`translate(${cx},${cy}) skewX(${sk}) scale(${s},1) translate(0,${-Math.sin(vuelta * Math.PI) * 10})`}>
          <rect x={0} y={0} width={W} height={H} rx={4} fill={s > 0 ? '#FFFFFF' : '#F3EFE2'} stroke="#E2DCC8" strokeWidth={1.5} />
        </g>
      ) : null}
      <g transform={`translate(${cx},${cy}) skewX(${sk})`}><rect x={-2} y={0} width={4} height={H} fill="#D8D1BC" /></g>
    </g>
  );
};
export const Lapiz = ({ x, y }) => (
  <g transform={`translate(${x},${y}) rotate(-18)`}>
    <rect x={0} y={-6} width={110} height={12} rx={3} fill={C.amarillo} />
    <path d="M110 -6 L130 0 L110 6Z" fill="#F2D8B0" /><path d="M124 -2 L130 0 L124 2Z" fill={C.marino} />
    <rect x={-10} y={-6} width={12} height={12} rx={3} fill="#E5483A" />
  </g>
);
export const CajaFiltro = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0 0 L120 0 L140 -18 L20 -18Z" fill="#F7D95A" />
    <rect x={0} y={0} width={120} height={70} fill={C.amarillo} />
    <path d="M120 0 L140 -18 L140 52 L120 70Z" fill="#D9AE00" />
    <rect x={14} y={24} width={92} height={10} rx={5} fill={C.marino} opacity={0.6} />
    <rect x={14} y={42} width={60} height={8} rx={4} fill={C.marino} opacity={0.35} />
  </g>
);

export const CelularMesa = ({ x, y }) => (
  <g transform={`translate(${x},${y}) skewX(-14)`}>
    <rect x={-52} y={-18} width={104} height={36} rx={10} fill="#0B1220" />
    <rect x={-44} y={-12} width={88} height={24} rx={6} fill="#1E2A44" />
  </g>
);

/* ---------------- Manos (estilo plano: palma redonda + pulgar) ---------------- */
// Mano en la oreja: se ve el dorso, dedos hacia arriba tapando el celular; el pulgar queda escondido detrás.
const ManoOreja = ({ x, y, rot }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d="M-27 20 C-33 -10 -29 -40 -16 -52 C-6 -58 6 -58 16 -52 C29 -40 33 -10 27 20 C19 32 -19 32 -27 20Z" fill={PIEL} />
    {[-10, 0, 10].map((dx) => <path key={dx} d={`M${dx} -50 L${dx * 1.05} -28`} stroke={PIEL_OSC} strokeWidth={3} strokeLinecap="round" opacity={0.7} />)}
  </g>
);
// Mano plana sobre una superficie (vista de frente): dorso, 4 dedos hacia el espectador y el pulgar hacia el centro del cuerpo.
export const ManoPlana = ({ x, y, rot = 0, pulgar = -1 }) => (
  <g transform={`translate(${x},${y + 6}) rotate(${rot}) scale(1.22)`}>
    {/* dedos */}
    {[-19, -6.5, 6.5, 19].map((dx, i) => (
      <rect key={i} x={dx - 6.5 - pulgar * 1} y={2} width={13} height={i === 0 || i === 3 ? 17 : 21} rx={6.5} fill={PIEL} />
    ))}
    {/* dorso */}
    <path d="M-27 6 C-28 -14 -20 -28 0 -28 C20 -28 28 -14 27 6 C18 12 -18 12 -27 6Z" fill={PIEL} />
    {[-13, 0, 13].map((dx) => <path key={dx} d={`M${dx} 9 L${dx} 20`} stroke={PIEL_OSC} strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />)}
    {/* pulgar (encima, hacia el centro del cuerpo) */}
    <path d={`M${pulgar * 18} -14 C${pulgar * 34} -12 ${pulgar * 40} 2 ${pulgar * 34} 12 C${pulgar * 30} 18 ${pulgar * 22} 14 ${pulgar * 22} 6 Z`} fill={PIEL} />
    <path d={`M${pulgar * 22} -6 C${pulgar * 26} 0 ${pulgar * 26} 4 ${pulgar * 24} 8`} stroke={PIEL_OSC} strokeWidth={2.5} strokeLinecap="round" fill="none" opacity={0.5} />
  </g>
);
// Mano que sostiene el celular bajado, de canto (se ve el pulgar encima y los dedos envolviendo por detrás).
const ManoCelular = ({ x, y, rot }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-12} y={-46} width={24} height={92} rx={8} fill="#0B1220" />
    <rect x={-8} y={-40} width={16} height={80} rx={5} fill="#1E2A44" />
    <path d="M-24 -12 C-28 -26 -14 -30 -10 -24 L-10 26 C-14 34 -28 30 -26 18Z" fill={PIEL} />
    <path d="M10 -20 C26 -24 30 -10 26 0 C30 8 28 22 14 24 Z" fill={PIEL} />
    <path d="M16 -6 L26 -6 M16 10 L26 10" stroke={PIEL_OSC} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
  </g>
);

/* ---------------- Brazo: hombro -> codo -> muñeca, manga arremangada ---------------- */
const Brazo = ({ h, c, m, grosor = 46 }) => {
  const mangaFin = mix(c, m, 0.18); // la manga arremangada cubre un poco el antebrazo
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${c[0]} ${c[1]} L${m[0]} ${m[1]}`} stroke={PIEL} strokeWidth={grosor - 12} />
      <path d={`M${h[0]} ${h[1]} L${c[0]} ${c[1]} L${mangaFin[0]} ${mangaFin[1]}`} stroke={CAMISA} strokeWidth={grosor + 4} />
      <path d={`M${c[0]} ${c[1]} L${mangaFin[0]} ${mangaFin[1]}`} stroke={CAMISA_SOMBRA} strokeWidth={grosor + 6} strokeLinecap="butt" opacity={0.9} />
    </g>
  );
};

/* ---------------- Repuestero ---------------- */
// Origen: centro de la cintura (queda escondida detrás del mesón).
// p = { animo 0..1, habla 0..1, mirada [dx,dy], cabeza (grados), brazoDer: {c,m,mano}, brazoIzq: {c,m,mano}, parpadeo 0..1 }
export const Repuestero = ({ frame, p }) => {
  const respira = Math.sin(frame / 14) * 2.5;
  const m = clamp01(p.animo);
  const HD = [-92, -395], HI = [92, -395]; // hombros (der. del personaje = izquierda de la pantalla)
  const boca = p.habla > 0 ? 6 + Math.abs(Math.sin(frame / 2.6)) * 12 * p.habla : 0;
  const ceja = (1 - m) * 16;
  const ojoY = 1 - clamp01(p.parpadeo || 0);
  const [mx, my] = p.mirada || [0, 0];
  const cabeza = (
    <g transform={`translate(0,${-455 + respira * 0.4}) rotate(${p.cabeza || 0}) translate(0,${455})`}>
      <rect x={-24} y={-470} width={48} height={44} fill={PIEL_OSC} />
      <circle cx={0} cy={-548} r={96} fill={PIEL} />
      <ellipse cx={-96} cy={-543} rx={15} ry={23} fill={PIEL} />
      <ellipse cx={96} cy={-543} rx={15} ry={23} fill={PIEL} />
      {/* pelo corto con entradas y canas a los lados */}
      <path d="M-98 -560 C-104 -668 96 -676 98 -566 C84 -606 60 -622 30 -620 C10 -630 -14 -630 -30 -620 C-62 -620 -86 -604 -98 -560Z" fill={PELO} />
      <path d="M-99 -566 C-100 -590 -94 -606 -86 -612 L-84 -548 C-90 -548 -96 -552 -99 -566Z" fill={CANAS} />
      <path d="M99 -566 C100 -590 94 -606 86 -612 L84 -548 C90 -548 96 -552 99 -566Z" fill={CANAS} />
      {/* ojos */}
      {[-34, 34].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={-548} rx={17} ry={17 * ojoY + 1} fill="#fff" />
          {ojoY > 0.3 ? <circle cx={x + mx * 7} cy={-545 + my * 7} r={8.5} fill={C.marino} /> : null}
        </g>
      ))}
      {/* cejas gruesas */}
      <g transform={`translate(-36,-588) rotate(${-ceja})`}><rect x={-23} y={-5} width={46} height={11} rx={5} fill={PELO} /></g>
      <g transform={`translate(36,-588) rotate(${ceja})`}><rect x={-23} y={-5} width={46} height={11} rx={5} fill={PELO} /></g>
      {/* nariz suave y mejillas */}
      <path d="M-6 -530 Q0 -516 8 -524" stroke={PIEL_OSC} strokeWidth={5} strokeLinecap="round" fill="none" />
      <circle cx={-62} cy={-512} r={13} fill="#F29B8C" opacity={0.3 + m * 0.35} />
      <circle cx={62} cy={-512} r={13} fill="#F29B8C" opacity={0.3 + m * 0.35} />
      {/* boca (debajo del bigote) */}
      {boca > 0 ? (
        <ellipse cx={0} cy={-487} rx={16} ry={boca / 2} fill="#7A2E2E" />
      ) : (
        <path d={`M-24 -488 Q0 ${lerp(-500, -462, m)} 24 -488`} stroke={C.marino} strokeWidth={7} strokeLinecap="round" fill={m > 0.6 ? '#fff' : 'none'} />
      )}
      {/* bigote */}
      <path d="M-40 -500 C-30 -516 -8 -514 0 -506 C8 -514 30 -516 40 -500 C30 -496 12 -498 0 -500 C-12 -498 -30 -496 -40 -500Z" fill={PELO} />
    </g>
  );
  return (
    <g transform={`translate(0,${respira * 0.3})`}>
      {/* torso: camisa + delantal */}
      <path d="M-104 -400 C-104 -430 -80 -440 -50 -442 L50 -442 C80 -440 104 -430 104 -400 L112 40 L-112 40Z" fill={CAMISA} />
      <path d="M-26 -442 L0 -404 L26 -442Z" fill={CAMISA_SOMBRA} />
      <path d="M-74 -330 L74 -330 L84 40 L-84 40Z" fill={DELANTAL} />
      <path d="M-62 -330 L-54 -440 M62 -330 L54 -440" stroke={DELANTAL} strokeWidth={14} strokeLinecap="round" />
      <rect x={-40} y={-262} width={80} height={46} rx={8} fill="#26335A" />
      <rect x={-40} y={-262} width={80} height={8} rx={4} fill={C.amarillo} />
      {cabeza}
    </g>
  );
};
// Capa de brazos: va DESPUÉS del mesón, para que las manos queden apoyadas sobre la cubierta.
export const BrazosRepuestero = ({ frame, p }) => {
  const respira = Math.sin(frame / 14) * 2.5;
  const HD = [-92, -395], HI = [92, -395];
  const bd = p.brazoDer, bi = p.brazoIzq;
  const manoDer = bd.mano === 'oreja'
    ? <ManoOreja x={bd.m[0]} y={bd.m[1]} rot={ang(bd.c, bd.m) + 90} />
    : bd.mano === 'nada' ? null : <ManoPlana x={bd.m[0]} y={bd.m[1]} pulgar={1} />;
  const manoIzq = <ManoPlana x={bi.m[0]} y={bi.m[1]} pulgar={-1} rot={bi.rot || 0} />;
  return (
    <g transform={`translate(0,${respira * 0.3})`}>
      <Brazo h={HI} c={bi.c} m={bi.m} />
      {manoIzq}
      {bd.mano === 'oreja' ? (
        <g transform={`translate(${bd.m[0] + 4},${bd.m[1] - 6}) rotate(${ang(bd.c, bd.m) + 90 + 8})`}>
          <rect x={-15} y={-62} width={30} height={104} rx={9} fill="#0B1220" />
        </g>
      ) : null}
      <Brazo h={HD} c={bd.c} m={bd.m} />
      {manoDer}
    </g>
  );
};

/* ---------------- Poses (coordenadas relativas a la cintura del personaje) ---------------- */
export const POSE = {
  // celular en la oreja derecha: codo abajo y hacia afuera, antebrazo sube a la oreja
  oreja: { c: [-176, -262], m: [-120, -496], mano: 'oreja' },
  // celular dejado sobre el mesón, mano apoyada al lado
  apoya: { c: [-176, -200], m: [-100, -4], mano: 'plana' },
  // mano izquierda sobre el cuaderno (dando vuelta la página: sube y va hacia el lomo)
  cuaderno: { c: [172, -206], m: [150, -2], rot: -6 },
  cuadernoArriba: { c: [160, -214], m: [100, -26], rot: -18 },
  // mano izquierda descansando sobre el mesón
  descansa: { c: [168, -204], m: [150, 0], rot: 0 },
};
export const interpBrazo = (a, b, t) => ({ c: mix(a.c, b.c, t), m: mix(a.m, b.m, t), mano: t < 0.92 ? a.mano : b.mano, rot: lerp(a.rot || 0, b.rot || 0, t) });

/* ---------------- Globo de la llamada ---------------- */
const Globo = ({ texto, e }) => (
  <div style={{ position: 'absolute', left: 26, top: 400, width: 360, transform: `scale(${e})`, transformOrigin: '85% 100%', opacity: clamp01(e * 1.5) }}>
    <div style={{ position: 'relative', background: '#fff', borderRadius: 30, padding: '20px 26px', fontFamily: FUENTE, fontWeight: 700, fontSize: 36, color: C.marino, lineHeight: 1.2, boxShadow: '0 10px 0 rgba(27,36,64,0.15)' }}>
      {texto}
      <div style={{ position: 'absolute', right: 40, bottom: -26, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '30px solid #fff' }} />
    </div>
  </div>
);

/* ---------------- Escena 1 + 2 ---------------- */
export const T_ESC = { total: 10.4, idea: 5.0, logo: 5.7 };
export const EscenaMeson = () => {
  const f = useCurrentFrame();
  const idea = S(T_ESC.idea);
  // páginas: 4 vueltas mientras busca
  const vueltas = [34, 62, 90, 118];
  let vuelta = 0, manoSube = 0;
  vueltas.forEach((v) => {
    const t = (f - v) / 14;
    if (t > 0 && t < 1) { vuelta = t; manoSube = Math.sin(t * Math.PI); }
  });
  // brazo derecho: oreja -> apoya el celular (al tener la idea)
  const baja = tw(f, idea - 4, idea + 12);
  const brazoDer = interpBrazo(POSE.oreja, POSE.apoya, baja);
  const brazoIzq = f < idea ? interpBrazo(POSE.cuaderno, POSE.cuadernoArriba, manoSube) : interpBrazo(POSE.cuaderno, POSE.descansa, tw(f, idea, idea + 12));
  // mirada: al cuaderno mientras busca, a cámara con la idea
  const mira = f < 22 ? [0.2, 0.2] : f < idea ? [0.35, 0.9] : [0, 0];
  const cabeza = f < idea ? lerp(-7, -4, tw(f, 20, 30)) + Math.sin(Math.max(0, f - 120) / 3) * (f > 120 && f < idea - 6 ? 4 : 0) : lerp(-4, 0, tw(f, idea, idea + 10));
  const animo = tw(f, idea, idea + 14);
  const parp = [70, 200, 270].some((b) => f >= b && f < b + 5) ? 1 : 0;
  const nubeOp = f < idea ? tw(f, 100, 116) : 1 - tw(f, idea, idea + 12);
  const bulbo = f >= idea ? spring({ frame: f - idea - 2, fps: FPS, config: { damping: 8, stiffness: 180 } }) : 0;
  const bulboSale = 1 - tw(f, idea + 50, idea + 62);
  const pill = spring({ frame: f - 3, fps: FPS, config: { damping: 14 } }) * (1 - tw(f, idea - 6, idea + 2));
  const globo = f < 16 ? 0 : spring({ frame: f - 16, fps: FPS, config: { damping: 12, stiffness: 170 } }) * (1 - tw(f, 96, 104));
  const logo = spring({ frame: f - S(T_ESC.logo), fps: FPS, config: { damping: 11, stiffness: 150 } });
  const p = { animo, habla: f > 108 && f < idea - 8 ? 0.8 : 0, mirada: mira, cabeza, brazoDer, brazoIzq, parpadeo: parp };
  return (
    <AbsoluteFill>
      <Local />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}>
          <Repuestero frame={f} p={p} />
          <g transform={`translate(170,${-760})`}><Nube frame={f} opacidad={nubeOp} /></g>
          <g transform="translate(200,-760)" opacity={bulboSale}><Ampolleta escala={bulbo} /></g>
        </g>
        <Meson>
          <CajaFiltro x={70} y={MESON_Y + 2} />
          <Cuaderno cx={690} cy={MESON_Y + 6} vuelta={vuelta} />
          <Lapiz x={860} y={MESON_Y + 50} />
          {f >= idea + 11 ? <CelularMesa x={395} y={MESON_Y + 30} /> : null}
        </Meson>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><BrazosRepuestero frame={f} p={p} /></g>
      </svg>
      <Globo texto="¿Tiene pastillas de freno para un Yaris 2015?" e={globo} />
      <div style={{ position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - clamp01(pill)) * -80}px)`, opacity: clamp01(pill) }}>
        <div style={{ background: C.amarillo, color: C.marino, fontFamily: FUENTE, fontWeight: 800, fontSize: 64, padding: '18px 40px', borderRadius: 999, boxShadow: '0 8px 0 rgba(0,0,0,0.15)' }}>¿Tienes repuestera?</div>
      </div>
      {f >= S(T_ESC.logo) ? (
        <div style={{ position: 'absolute', top: 245, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${logo})` }}>
          <div style={{ background: '#fff', borderRadius: 40, padding: '22px 44px', display: 'flex', alignItems: 'center', gap: 22, boxShadow: '0 14px 0 rgba(15,78,194,0.25)', border: `6px solid ${C.azul}` }}>
            <Img src={staticFile('logo_icono.svg')} style={{ width: 150, height: 84 }} />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 84, color: C.azul, letterSpacing: -2 }}>Repues<span style={{ color: C.marino }}>Top</span></span>
          </div>
        </div>
      ) : null}
      {f < idea ? (
        <Subtitulo palabras={[['¿Tu', 0], ['catálogo', 1], ['vive', 0], ['en', 0], ['un', 0], ['cuaderno?', 1]]} desde={8} />
      ) : (
        <Subtitulo palabras={[['Te', 0], ['presento', 0], ['Repuestop,', 1], ['el', 0], ['marketplace', 0], ['de', 0], ['repuestos', 0], ['de', 0], ['Chile', 1]]} desde={idea + 4} />
      )}
    </AbsoluteFill>
  );
};
export const ESCENA_MESON_FRAMES = S(T_ESC.total);
