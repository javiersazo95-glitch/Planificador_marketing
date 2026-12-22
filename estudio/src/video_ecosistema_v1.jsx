// VIDEO «Así funciona RepuesTop» (21-dic-2026): el ecosistema completo en 16:9, narrado por Repuestín.
// Guion: contenido/2026-12-21-video-ecosistema/guion.md · tiempos y boca: preparar_ecosistema.py -> eco_datos.json
// Imágenes: preparar_eco_imagenes.py -> public/eco/. Render: npx remotion render src/eco_index.jsx Ecosistema out/eco.mp4
import React from 'react';
import { AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, spring, Easing } from 'remotion';
import D from './eco_datos.json';
import { Personaje } from './comic/elenco.jsx';
import { LogoOficial } from './comic/nuevos.jsx';
import { RepuestinApp } from './repuestin_app.jsx';
import { DefsPro, Grano, Vineta } from './pro.jsx';

export const FPS = 30;
const s = (x) => Math.round(x * FPS);
const AZ = '#0F4EC2', NOCHE = '#1B2440', GR = '#3B4A5E', AM = '#F8C805', CLARO = '#EEF3FC', VERDE = '#1FA463';
const F = "'Plus Jakarta Sans',Arial,sans-serif";
const MONT = "'Montserrat','Plus Jakarta Sans',Arial,sans-serif";
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const suave = Easing.bezier(0.33, 0, 0.2, 1);
const entra = (f, a, d = 12) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: suave });

export const TOTAL = s(D.total);
const E = D.escenas;
const ORDEN = ['gancho', 'intro', 'patente', 'encargos', 'compra', 'fallas', 'garage', 'comunidad', 'tiendas', 'talleres', 'automotoras', 'empresas', 'cierre'];
// ventana de cada escena: desde que empieza su voz (un poco antes) hasta que empieza la siguiente escena o su tarjeta
const tarjetaDe = (e) => D.tarjetas.find((t) => t.escena === e);
const VENTANA = Object.fromEntries(ORDEN.map((e, i) => {
  const ini = i === 0 ? 0 : (tarjetaDe(e) ? tarjetaDe(e).fin : E[e].ini - 0.35);
  const sig = ORDEN[i + 1];
  const fin = sig ? (tarjetaDe(sig) ? tarjetaDe(sig).ini : E[sig].ini - 0.35) : D.total;
  return [e, [ini, fin]];
}));
const hablaEn = (f) => D.habla[Math.min(D.habla.length - 1, Math.max(0, f))] || null;

/* ---------------- piezas comunes ---------------- */
const FondoMarca = ({ oscuro = false }) => (
  <AbsoluteFill style={{ background: oscuro ? `radial-gradient(120% 90% at 30% 20%, #1D5BD6 0%, ${AZ} 45%, #0B3A94 100%)` : `radial-gradient(120% 100% at 25% 15%, #FFFFFF 0%, ${CLARO} 55%, #DCE6F8 100%)` }}>
    <svg width={1920} height={1080} style={{ position: 'absolute', opacity: oscuro ? 0.12 : 0.5 }}>
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-100 ${880 + i * 26} C 500 ${760 + i * 20}, 1200 ${1010 - i * 12}, 2050 ${820 + i * 18}`} stroke={oscuro ? '#fff' : '#C9D7F2'} strokeWidth={2} fill="none" />)}
    </svg>
  </AbsoluteFill>
);

const Marco = ({ toma, f }) => {
  const zoom = toma.zoom || 1;
  const z = interpolate(f, [0, s(toma.dur || 4)], [zoom, zoom * 1.035], cl);
  const img = (estilo) => <Img src={staticFile(toma.src)} style={{ width: '100%', display: 'block', transform: `scale(${z})`, transformOrigin: toma.origen || '50% 0%', ...estilo }} />;
  if (toma.tipo === 'web') {
    return (
      <div style={{ width: 1080, borderRadius: 18, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 80px rgba(16,30,70,0.28), 0 6px 18px rgba(16,30,70,0.12)' }}>
        <div style={{ height: 46, background: '#F2F4F8', display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px', borderBottom: '1px solid #E1E6EF' }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
          <div style={{ marginLeft: 24, flex: 1, height: 28, borderRadius: 14, background: '#fff', border: '1px solid #DDE3EC', fontFamily: F, fontSize: 16, color: GR, display: 'flex', alignItems: 'center', paddingLeft: 16 }}>🔒 repuestop.cl</div>
        </div>
        <div style={{ height: 607, overflow: 'hidden' }}>{img()}</div>
      </div>
    );
  }
  if (toma.tipo === 'tarjeta') {
    return <div style={{ width: toma.ancho || 900, maxHeight: 600, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 34px 70px rgba(16,30,70,0.26)', border: '1px solid #E1E6EF' }}>{img({ transform: 'none' })}</div>;
  }
  // celular: app recortada (1080x2093) o web de celular (1170 de ancho, se ve la parte de arriba)
  return (
    <div style={{ width: 452, height: 900, transform: 'scale(0.86)', transformOrigin: '50% 0%', borderRadius: 58, background: '#0E1424', padding: 13, boxSizing: 'border-box', boxShadow: '0 40px 80px rgba(16,30,70,0.32), inset 0 0 0 2px #39445E' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: '#fff', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0 }}>{img()}</div>
      </div>
    </div>
  );
};

/* tomas que se reemplazan con un fundido y un leve desplazamiento */
const Tomas = ({ tomas, dur, x, y }) => {
  const f = useCurrentFrame();
  return (
    <>
      {tomas.map((t, i) => {
        const a = s(t.desde * dur), b = i + 1 < tomas.length ? s(tomas[i + 1].desde * dur) : s(dur) + 30;
        if (f < a - 1 || f > b + 14) return null;
        const op = Math.min(entra(f, a, 12), 1 - entra(f, b, 12));
        const dy = (1 - entra(f, a, 16)) * 40;
        const cel = t.tipo !== 'web' && t.tipo !== 'tarjeta';
        const left = t.x ?? (cel ? x + 300 : t.tipo === 'tarjeta' ? x + 540 - (t.ancho || 900) / 2 : x);
        const top = t.y ?? (cel ? y - 10 : t.tipo === 'tarjeta' ? y + 110 : y + 90);
        return <div key={i} style={{ position: 'absolute', left, top: top + dy, opacity: op }}><Marco toma={{ ...t, dur: (b - a) / FPS }} f={f - a} /></div>;
      })}
    </>
  );
};

/* subtítulos pegados: mayúsculas blancas, la palabra activa en azul (tiempo repartido por letras) */
const Subtitulos = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const fr = D.frases.find((x) => t >= x.ini - 0.05 && t <= x.fin + 0.15);
  if (!fr || fr.escena === 'cierre') return null;
  const pal = fr.texto.split(' ');
  const largo = pal.reduce((a, p) => a + p.length + 1, 0);
  let acum = 0;
  const k = (t - fr.ini) / (fr.fin - fr.ini);
  return (
    <div style={{ position: 'absolute', left: 300, right: 300, bottom: 52, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: 'rgba(14,22,46,0.86)', borderRadius: 16, padding: '12px 28px', fontFamily: F, fontWeight: 800, fontSize: 34, lineHeight: 1.25, color: '#fff', textAlign: 'center', textTransform: 'uppercase', letterSpacing: 0.3, maxWidth: 1240 }}>
        {pal.map((p, i) => {
          const a = acum / largo; acum += p.length + 1;
          const activa = k >= a && k < acum / largo;
          return <span key={i} style={{ color: activa ? '#7FB0FF' : '#fff' }}>{p}{i < pal.length - 1 ? ' ' : ''}</span>;
        })}
      </div>
    </div>
  );
};

const RepuestinEsquina = ({ desde = 0 }) => {
  const f = useCurrentFrame();
  return <RepuestinApp x={36} y={772} w={250} habla={hablaEn(f)} f={f} medalla e={entra(f, desde, 10)} />;
};

/* textos de la izquierda: rótulo del capítulo y una línea por frase */
const Textos = ({ escena, rotulo, lineas, desde }) => {
  const f = useCurrentFrame();
  const frases = D.frases.filter((x) => x.escena === escena);
  return (
    <div style={{ position: 'absolute', left: 110, top: lineas.length > 4 ? 150 : 200, width: 640, fontFamily: F }}>
      <div style={{ display: 'inline-block', background: AZ, color: '#fff', fontWeight: 800, fontSize: 22, letterSpacing: 2, padding: '8px 18px', borderRadius: 30, textTransform: 'uppercase', opacity: entra(f, 0, 10) }}>{rotulo}</div>
      {lineas.map((l, i) => {
        const a = s((frases[Math.min(i, frases.length - 1)]?.ini ?? 0) - desde - 0.1) + (i >= frases.length ? s(1.2) : 0);
        const o = entra(f, a, 12);
        const activa = i === lineas.length - 1 || f < s((frases[i + 1]?.ini ?? 999) - desde - 0.1);
        return (
          <div key={i} style={{ marginTop: i === 0 ? 34 : lineas.length > 4 ? 14 : 22, opacity: o * (activa ? 1 : 0.42), transform: `translateX(${(1 - o) * -30}px)`, fontSize: i === 0 ? 62 : lineas.length > 4 ? 38 : 44, fontWeight: 800, lineHeight: 1.12, color: NOCHE, letterSpacing: -0.8 }}>
            {l}
            {i === 0 ? <div style={{ width: interpolate(o, [0, 1], [0, 150]), height: 10, background: AM, borderRadius: 5, marginTop: 14 }} /> : null}
          </div>
        );
      })}
    </div>
  );
};

const Burbuja = ({ texto, a, b }) => {
  const f = useCurrentFrame();
  const o = Math.min(entra(f, a, 10), 1 - entra(f, b, 10));
  if (o <= 0) return null;
  return <div style={{ position: 'absolute', left: 250, top: 735, opacity: o, transform: `scale(${0.85 + o * 0.15})`, transformOrigin: '0% 100%', background: '#fff', borderRadius: 26, borderBottomLeftRadius: 6, padding: '18px 26px', fontFamily: F, fontWeight: 700, fontSize: 30, color: NOCHE, boxShadow: '0 18px 40px rgba(16,30,70,0.2)', maxWidth: 520 }}>{texto}</div>;
};

/* escena tipo «pantalla»: textos a la izquierda, tomas a la derecha, Repuestín en la esquina */
const Pantalla = ({ escena, rotulo, lineas, tomas, extra }) => {
  const [a, b] = VENTANA[escena];
  const dur = b - a;
  return (
    <AbsoluteFill>
      <FondoMarca />
      <Textos escena={escena} rotulo={rotulo} lineas={lineas} desde={a} />
      <Tomas tomas={tomas} dur={dur} x={760} y={120} />
      {extra ? extra(dur) : null}
      <RepuestinEsquina />
    </AbsoluteFill>
  );
};

/* ---------------- íconos de los perfiles ---------------- */
const ICONOS = {
  conductores: <g fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M-44 14 L-34 -16 Q-30 -26 -18 -26 L18 -26 Q30 -26 34 -16 L44 14 Z" /><path d="M-50 14 H50 V30 H-50 Z" /><circle cx={-28} cy={34} r={8} /><circle cx={28} cy={34} r={8} /></g>,
  tiendas: <g fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M-44 -10 L-36 -34 H36 L44 -10 Z" /><path d="M-38 -10 V34 H38 V-10" /><path d="M-12 34 V10 H12 V34" /></g>,
  talleres: <g fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"><path d="M18 -36 a20 20 0 1 0 18 18 l-12 0 -6 -6 0 -12 z" /><path d="M8 -8 L-34 34" /></g>,
  automotoras: <g fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><circle cx={-18} cy={-6} r={18} /><path d="M0 -6 H40 M30 -6 V8 M40 -6 V6" /><path d="M-40 34 H40" /></g>,
};
const NODOS = [['conductores', 'Conductores', -1, -1], ['tiendas', 'Tiendas', 1, -1], ['talleres', 'Talleres', -1, 1], ['automotoras', 'Automotoras', 1, 1]];

const Ecosistema = ({ f, cx = 960, cy = 520, rx = 430, ry = 250, lineas = 1, luz = 0, k = 1, quinto = 0 }) => (
  <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
    <g transform={`translate(${cx},${cy}) scale(${k})`}>
      {NODOS.map(([id, , sx, sy], i) => {
        const largo = Math.hypot(rx, ry);
        return <line key={id} x1={0} y1={0} x2={sx * rx} y2={sy * ry} stroke={luz ? AM : '#9DB6E6'} strokeWidth={luz ? 8 : 6} strokeDasharray={luz ? 'none' : '4 16'} strokeLinecap="round" opacity={0.95 * interpolate(lineas, [i / 4, i / 4 + 0.25], [0, 1], cl)} strokeDashoffset={luz ? 0 : -f * 1.2} style={{ clipPath: 'none' }} pathLength={1} />;
      })}
      {quinto > 0 ? (
        <g opacity={quinto}>
          <line x1={0} y1={0} x2={0} y2={-ry - 120} stroke="#fff" strokeWidth={5} strokeDasharray="10 14" />
          <circle cx={0} cy={-ry - 170} r={78} fill="rgba(255,255,255,0.12)" stroke="#fff" strokeWidth={5} strokeDasharray="12 12" style={{ transformOrigin: `0px ${-ry - 170}px`, transform: `rotate(${f * 0.6}deg)` }} />
          <text x={0} y={-ry - 160} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#fff">Tu empresa</text>
        </g>
      ) : null}
      <circle r={128} fill="#fff" stroke={AM} strokeWidth={10} />
      <LogoOficial x={0} y={-22} w={150} />
      <text x={0} y={70} textAnchor="middle" fontFamily={MONT} fontWeight={700} fontSize={40}><tspan fill={GR}>Repues</tspan><tspan fill={AZ}>Top</tspan></text>
      {NODOS.map(([id, nombre, sx, sy], i) => {
        const e = interpolate(lineas, [i / 4, i / 4 + 0.25], [0, 1], cl);
        return (
          <g key={id} transform={`translate(${sx * rx},${sy * ry}) scale(${0.6 + e * 0.4})`} opacity={e}>
            <circle r={84} fill={luz ? AZ : NOCHE} stroke="#fff" strokeWidth={8} />
            {ICONOS[id]}
            <rect x={-120} y={98} width={240} height={52} rx={26} fill="#fff" />
            <text y={134} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={NOCHE}>{nombre}</text>
          </g>
        );
      })}
    </g>
  </svg>
);

/* ---------------- 1. gancho: tres viñetas que no se conectan ---------------- */
const VINETAS = [
  { quien: 'seba', expr: 'preocupado', pose: 'muestra', color: '#2E7D6B', fondo: ['#D7EFE6', '#A9D8C6'], rotulo: 'El conductor' },
  { quien: 'carmen', expr: 'preocupado', pose: 'muestra', color: '#7B4FA3', fondo: ['#ECE3F6', '#CDB8E6'], rotulo: 'La tienda' },
  { quien: 'lucho', expr: 'preocupado', pose: 'quieto', color: '#E0AE00', fondo: ['#FFF3CC', '#F6DA85'], rotulo: 'El taller' },
];
const Ring = ({ x, y, f, a }) => {
  const p = ((f - a) % 24) / 24;
  if (f < a) return null;
  return <g>{[0, 1].map((k) => <circle key={k} cx={x} cy={y} r={30 + ((p + k / 2) % 1) * 60} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - ((p + k / 2) % 1)} />)}<circle cx={x} cy={y} r={30} fill="#fff" /><text x={x} y={y + 13} textAnchor="middle" fontSize={34}>📞</text></g>;
};
const Gancho = () => {
  const f = useCurrentFrame();
  const [g0, g1] = VENTANA.gancho;
  const fr = D.frases.filter((x) => x.escena === 'gancho');
  const t2 = s(fr[1].ini - g0);
  const unidas = entra(f, t2 + s(1.6), 18);
  const sale = entra(f, s(g1 - g0) - 10, 10);
  return (
    <AbsoluteFill style={{ background: NOCHE, opacity: 1 - sale }}>
      <div style={{ position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 64, color: '#fff', letterSpacing: -1 }}>
        <span style={{ opacity: f < t2 ? entra(f, 4, 10) : 1 - entra(f, t2, 8) }}>¿Se echó a perder el auto?</span>
        <span style={{ position: 'absolute', left: 0, right: 0, opacity: entra(f, t2, 10) }}>Una tienda… otra… el taller…</span>
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <DefsPro />
        {VINETAS.map((v, i) => {
          const a = s(0.2) + i * s(0.55) + (i > 0 ? t2 * 0.55 : 0);
          const e = spring({ frame: f - a, fps: FPS, config: { damping: 14 } });
          const x = 120 + i * 600, y = 230;
          return (
            <g key={v.quien} transform={`translate(${x},${y + (1 - e) * 60})`} opacity={Math.min(1, e * 1.4)}>
              <defs>
                <linearGradient id={`gv${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={v.fondo[0]} /><stop offset="1" stopColor={v.fondo[1]} /></linearGradient>
                <clipPath id={`cv${i}`}><rect width={480} height={620} rx={36} /></clipPath>
              </defs>
              <rect width={480} height={620} rx={36} fill={`url(#gv${i})`} />
              <g clipPath={`url(#cv${i})`}>
                <circle cx={240} cy={260} r={200} fill={v.color} opacity={0.14} />
                <g className="cel" transform={`translate(${i === 2 ? 250 : 230},${905}) scale(0.74)`}><Personaje quien={v.quien} expresion={v.expr} pose={v.pose} uid={`g${i}`} mirada={i === 1 ? [-0.5, -0.2] : [0.4, -0.1]} espejo={i === 1} /></g>
              </g>
              <Ring x={i === 1 ? 110 : 380} y={120} f={f} a={a + 10} />
              <rect x={120} y={570} width={240} height={64} rx={32} fill="#fff" />
              <text x={240} y={612} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={NOCHE}>{v.rotulo}</text>
            </g>
          );
        })}
        {[0, 1].map((i) => {
          const x1 = 600 + i * 600, x2 = 720 + i * 600;
          return (
            <g key={i} opacity={unidas}>
              <path d={`M${x1} 540 H${x1 + 40}`} stroke={AM} strokeWidth={8} strokeDasharray="10 12" strokeLinecap="round" />
              <path d={`M${x2 - 40} 540 H${x2}`} stroke={AM} strokeWidth={8} strokeDasharray="10 12" strokeLinecap="round" />
              <text x={(x1 + x2) / 2} y={555} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#FF7A6B">✕</text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', right: 40, top: 40, fontFamily: F, fontWeight: 700, fontSize: 20, color: 'rgba(255,255,255,0.6)', letterSpacing: 1 }}>RECREACIÓN</div>
      <Vineta fuerza={0.35} />
      <Grano fuerza={0.06} />
    </AbsoluteFill>
  );
};

/* ---------------- 2. presentación ---------------- */
const Intro = () => {
  const f = useCurrentFrame();
  const [a] = VENTANA.intro;
  const fr = D.frases.filter((x) => x.escena === 'intro');
  const tRed = s(fr[1].ini - a), tWeb = s(fr[2].ini - a);
  const lineas = interpolate(f, [tRed + s(1.4), tRed + s(4.2)], [0, 1], cl);
  const dev = entra(f, tWeb - 6, 16);
  return (
    <AbsoluteFill>
      <FondoMarca />
      <div style={{ opacity: 1 - dev * 0.85, transform: `translateX(${dev * 120}px) scale(${1 - dev * 0.18})`, transformOrigin: '75% 50%', position: 'absolute', inset: 0 }}>
        <Ecosistema f={f} cx={1180} cy={470} rx={420} ry={240} lineas={lineas} />
      </div>
      <div style={{ position: 'absolute', left: 640, top: 190 + (1 - dev) * 60, opacity: dev, transform: 'scale(0.9)', transformOrigin: '0 0' }}>
        <div style={{ position: 'absolute', left: 0, top: 0 }}><Marco toma={{ tipo: 'web', src: 'eco/web_inicio.png' }} f={f - tWeb} /></div>
        <div style={{ position: 'absolute', left: 940, top: -60, transform: 'scale(0.82)', transformOrigin: '0 0' }}><Marco toma={{ src: 'eco/app_inicio.png' }} f={f - tWeb} /></div>
      </div>
      <RepuestinApp x={60} y={250 - (1 - entra(f, 0, 14)) * 40} w={430} habla={hablaEn(f + s(a))} f={f} e={entra(f, 0, 14)} />
      <div style={{ position: 'absolute', left: 120, top: 760, fontFamily: F, fontWeight: 800, fontSize: 40, color: NOCHE, opacity: entra(f, s(0.3), 10) }}>¡Hola! Soy <span style={{ color: AZ }}>Repuestín</span></div>
    </AbsoluteFill>
  );
};

/* ---------------- tarjeta de capítulo ---------------- */
const Tarjeta = ({ n, titulo, icono }) => {
  const f = useCurrentFrame();
  const e = spring({ frame: f, fps: FPS, config: { damping: 15 } });
  return (
    <AbsoluteFill>
      <FondoMarca oscuro />
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g transform={`translate(960,430) scale(${0.7 + e * 0.3})`} opacity={e}><circle r={110} fill={NOCHE} stroke={AM} strokeWidth={10} /><g transform="scale(1.35)">{ICONOS[icono]}</g></g>
      </svg>
      <div style={{ position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontFamily: F, color: '#fff', opacity: e }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: AM, letterSpacing: 4 }}>{`CAPÍTULO ${n}`}</div>
        <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2, marginTop: 6 }}>{titulo}</div>
      </div>
      <Grano fuerza={0.05} />
    </AbsoluteFill>
  );
};

/* ---------------- empresas ---------------- */
const SELLOS = ['Tiendas y talleres verificados', 'Pago seguro con Flow', 'Soporte por chat'];
const Empresas = () => {
  const f = useCurrentFrame();
  const [a] = VENTANA.empresas;
  const fr = D.frases.filter((x) => x.escena === 'empresas');
  const t2 = s(fr[1].ini - a);
  const aleja = entra(f, t2 - 4, 22);
  return (
    <AbsoluteFill>
      <FondoMarca oscuro />
      <Ecosistema f={f} cx={960} cy={480 + aleja * 120} rx={430} ry={240} lineas={1} luz={1} k={1 - aleja * 0.3} quinto={aleja} />
      <div style={{ position: 'absolute', top: 70, width: '100%', display: 'flex', justifyContent: 'center', gap: 22, opacity: 1 - aleja }}>
        {SELLOS.map((x, i) => (
          <div key={x} style={{ opacity: entra(f, s(0.3) + i * s(0.7), 8), transform: `scale(${0.8 + 0.2 * entra(f, s(0.3) + i * s(0.7), 8)})`, background: '#fff', color: NOCHE, fontFamily: F, fontWeight: 800, fontSize: 30, padding: '14px 26px', borderRadius: 40, display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ color: VERDE }}>✔</span>{x}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 40, width: '100%', textAlign: 'center', fontFamily: F, color: '#fff', opacity: aleja }}>
        <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -1 }}>¿Tu empresa mueve a los conductores de Chile?</div>
      </div>
      <div style={{ position: 'absolute', bottom: 150, width: '100%', display: 'flex', justifyContent: 'center', opacity: entra(f, t2 + s(1.4), 12) }}>
        <div style={{ background: AM, color: NOCHE, fontFamily: F, fontWeight: 800, fontSize: 40, padding: '16px 40px', borderRadius: 50 }}>Conversemos · contacto@repuestop.cl</div>
      </div>
      <RepuestinEsquina />
      <Grano fuerza={0.05} />
    </AbsoluteFill>
  );
};

/* ---------------- cierre L2 horizontal ---------------- */
const Cierre = () => {
  const f = useCurrentFrame();
  const e = spring({ frame: f, fps: FPS, config: { damping: 13 } });
  const l = entra(f, s(0.7), 14), b = entra(f, s(1.3), 12), g = entra(f, s(1.9), 12);
  return (
    <AbsoluteFill>
      <FondoMarca />
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g transform={`translate(960,330) scale(${0.6 + e * 0.4})`} opacity={e}><LogoOficial x={0} y={0} w={330} /></g>
        <text x={960} y={560} textAnchor="middle" fontFamily={MONT} fontWeight={700} fontSize={120} opacity={e}><tspan fill={GR}>Repues</tspan><tspan fill={AZ}>Top</tspan></text>
        <rect x={960 - 380 * l} y={622} width={760 * l} height={64} fill={AM} />
        <text x={960} y={668} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={48} fill={NOCHE} opacity={l}>Movemos Chile juntos</text>
      </svg>
      <div style={{ position: 'absolute', top: 750, width: '100%', display: 'flex', justifyContent: 'center', opacity: b, transform: `translateY(${(1 - b) * 20}px)` }}>
        <div style={{ background: AZ, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 46, padding: '18px 64px', borderRadius: 50, boxShadow: '0 16px 34px rgba(15,78,194,0.35)' }}>repuestop.cl</div>
      </div>
      <div style={{ position: 'absolute', top: 870, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: g, fontFamily: F, fontWeight: 700, fontSize: 30, color: GR }}>
        Disponible en la web y en <Img src={staticFile('v4/google_play_es.png')} style={{ height: 64 }} />
      </div>
      <Grano fuerza={0.05} />
    </AbsoluteFill>
  );
};

/* ---------------- guion de pantallas ---------------- */
const cel = (src, desde, extra = {}) => ({ src: `eco/${src}.png`, desde, ...extra });
const web = (src, desde, extra = {}) => ({ tipo: 'web', src: `eco/${src}.png`, desde, ...extra });
const tar = (src, desde, ancho = 900, extra = {}) => ({ tipo: 'tarjeta', src, desde, ancho, ...extra });

const ESCENAS = {
  patente: { rotulo: 'Conductores', lineas: ['Pon tu patente', 'Ve lo que le sirve a tu auto', 'Compara tiendas en un solo lugar'], tomas: [cel('web_patente_escrita', 0), cel('web_patente_auto', 0.28), cel('app_repuestos', 0.6)] },
  encargos: { rotulo: 'Conductores', lineas: ['¿No lo encuentras?', 'Repuestín les escribe a las tiendas', 'Encargos: las tiendas te ofertan'], tomas: [web('web_encargar', 0), cel('app_encargos', 0.55)], burbuja: ['Le escribí a 3 casas de repuestos 👍', 0.12, 0.5] },
  compra: { rotulo: 'Conductores', lineas: ['Conversa con la tienda', 'Pagas seguro con Flow', 'Retiras con tu código'], tomas: [tar('vistas/cotizacion.png', 0, 980), web('web_ficha', 0.4)] },
  fallas: { rotulo: 'Conductores', lineas: ['¿Tu auto suena raro?', 'Los talleres te responden', 'Agenda tu hora ahí mismo'], tomas: [cel('web_fallas', 0), cel('web_falla12', 0.3), tar('talleres/diag_ver.png', 0.55, 860), web('web_taller_arriba', 0.8)] },
  garage: { rotulo: 'Tu Garage', lineas: ['La salud de tu auto', 'Todo su historial en un lugar', 'Si lo vendes, su historia se va con él', 'Planifica tu viaje'], tomas: [cel('app_garage', 0), cel('app_funciones', 0.13), cel('app_inspeccion', 0.24), cel('app_historial', 0.33), cel('app_documentos', 0.42, { zoom: 1.32 }), cel('app_vender', 0.51), cel('app_viaje_rutas', 0.61), cel('app_viaje_resumen', 0.78, { zoom: 1.25, origen: '50% 100%' })] },
  comunidad: { rotulo: 'Comunidad', lineas: ['Pregunta, comparte y participa', 'Concursos y autos en venta'], tomas: [cel('app_comunidad', 0), cel('web_concursos', 0.5)] },
  tiendas: { rotulo: 'Tiendas de repuestos', lineas: ['Tu propia tienda', 'Sube tu catálogo desde tu Excel', 'Te encuentran por el auto del cliente', 'Cotizaciones, encargos y ventas', 'Mira quién te visita'], tomas: [web('web_tienda_arriba', 0), tar('vistas/excel.png', 0.2, 860), web('web_tienda_promos', 0.36), tar('vistas/cotizacion.png', 0.53, 980), tar('tiendas/encargo_titulo.jpg', 0.64, 900), tar('v4/venta_embrague.png', 0.74, 980), tar('v4/notif_ventas.png', 0.86, 700)] },
  talleres: { rotulo: 'Talleres', lineas: ['Te encuentran en tu comuna', 'Respondes fallas', 'Recibes citas en tu agenda', 'Compras repuestos por patente'], tomas: [web('web_taller_arriba', 0), web('web_taller_servicios', 0.2), tar('talleres/diag_form.png', 0.4, 940), cel('app_funciones', 0.6), cel('web_patente_auto', 0.8)] },
  automotoras: { rotulo: 'Automotoras', lineas: ['Tu flota en un solo lugar', 'El comprador ve el Garage del auto'], tomas: [web('web_automotoras', 0), web('web_automotoras_funciones', 0.3), cel('app_vender', 0.55), cel('web_vehiculos', 0.78)] },
};

const TARJETAS = { patente: [1, 'Conductores', 'conductores'], tiendas: [2, 'Tiendas de repuestos', 'tiendas'], talleres: [3, 'Talleres', 'talleres'], automotoras: [4, 'Automotoras', 'automotoras'] };

export const VideoEcosistema = () => (
  <AbsoluteFill style={{ background: '#fff' }}>
    {ORDEN.map((e) => {
      const [a, b] = VENTANA[e];
      const cfg = ESCENAS[e];
      let cont;
      if (e === 'gancho') cont = <Gancho />;
      else if (e === 'intro') cont = <Intro />;
      else if (e === 'empresas') cont = <Empresas />;
      else if (e === 'cierre') cont = <Cierre />;
      else cont = <Pantalla escena={e} {...cfg} extra={cfg.burbuja ? (dur) => <Burbuja texto={cfg.burbuja[0]} a={s(cfg.burbuja[1] * dur)} b={s(cfg.burbuja[2] * dur)} /> : null} />;
      return <Sequence key={e} from={s(a)} durationInFrames={Math.max(1, s(b) - s(a))}>{cont}</Sequence>;
    })}
    {D.tarjetas.map((t) => {
      const [n, titulo, icono] = TARJETAS[t.escena];
      return <Sequence key={t.escena} from={s(t.ini)} durationInFrames={s(t.fin) - s(t.ini)}><Tarjeta n={n} titulo={titulo} icono={icono} /></Sequence>;
    })}
    <Subtitulos />
  </AbsoluteFill>
);
