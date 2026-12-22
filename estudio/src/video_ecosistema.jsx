// VIDEO «Así funciona RepuesTop» v2 visual (21-dic-2026): el ecosistema en 16:9, narrado por Repuestín.
// Dirección visual: el mundo del auto en Chile. Capítulos como patentes («CO·ND·01»), el ecosistema como un mapa de
// caminos con línea central amarilla, azul noche con luz de taller y grano, equipos en perspectiva con sombra de contacto.
// Sin emojis, sin píldoras en mayúsculas, sin tarjetas iguales. v1 en video_ecosistema_v1.jsx.
// Guion: contenido/2026-12-21-video-ecosistema/guion.md · tiempos y boca: preparar_ecosistema.py -> eco_datos.json
import React from 'react';
import { AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, spring, Easing } from 'remotion';
import D from './eco_datos.json';
import { Personaje } from './comic/elenco.jsx';
import { LogoOficial } from './comic/nuevos.jsx';
import { RepuestinApp } from './repuestin_app.jsx';
import { DefsPro, Grano, Vineta } from './pro.jsx';

export const FPS = 30;
const s = (x) => Math.round(x * FPS);
const AZ = '#0F4EC2', NOCHE = '#1B2440', GR = '#3B4A5E', AM = '#F8C805', CELESTE = '#8DB5FF';
const F = "'Plus Jakarta Sans',Arial,sans-serif";
const MONT = "'Montserrat','Plus Jakarta Sans',Arial,sans-serif";
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const suave = Easing.bezier(0.33, 0, 0.2, 1);
const entra = (f, a, d = 12) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: suave });

export const TOTAL = s(D.total);
const E = D.escenas;
const ORDEN = ['gancho', 'intro', 'patente', 'encargos', 'compra', 'fallas', 'garage', 'comunidad', 'tiendas', 'talleres', 'automotoras', 'empresas', 'cierre'];
const tarjetaDe = (e) => D.tarjetas.find((t) => t.escena === e);
const VENTANA = Object.fromEntries(ORDEN.map((e, i) => {
  const ini = i === 0 ? 0 : (tarjetaDe(e) ? tarjetaDe(e).fin : E[e].ini - 0.35);
  const sig = ORDEN[i + 1];
  const fin = sig ? (tarjetaDe(sig) ? tarjetaDe(sig).ini : E[sig].ini - 0.35) : D.total;
  return [e, [ini, fin]];
}));
const hablaEn = (f) => D.habla[Math.min(D.habla.length - 1, Math.max(0, f))] || null;

/* ---------------- íconos de línea (trazos de 24x24) ---------------- */
const TRAZOS = {
  auto: ['M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2', 'M9 17h6', 'M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0'],
  tienda: ['m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7', 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8', 'M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4', 'M2 7h20', 'M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.6-.6a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.6-.6a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.6-.6a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.6-.6a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7'],
  llave: ['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'],
  automotora: ['M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z', 'M7 7.5a.5.5 0 1 0 1 0a.5.5 0 1 0 -1 0'],
  telefono: ['M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z'],
  candado: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  check: ['M22 11.1V12a10 10 0 1 1-5.9-9.1', 'M22 4 12 14.01l-3-3'],
};
const Icono = ({ n, x = 0, y = 0, t = 48, color = '#fff', grosor = 2 }) => (
  <g transform={`translate(${x - t / 2},${y - t / 2}) scale(${t / 24})`} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
    {TRAZOS[n].map((d, i) => <path key={i} d={d} />)}
  </g>
);
const IconoDiv = ({ n, t = 40, color = '#fff' }) => <svg width={t} height={t} viewBox={`0 0 ${t} ${t}`} style={{ display: 'block', flex: 'none' }}><Icono n={n} x={t / 2} y={t / 2} t={t} color={color} /></svg>;

/* ---------------- patente chilena: el elemento propio del video ---------------- */
const Placa = ({ texto, w = 360, sombra = true }) => (
  <div style={{ width: w, height: w / 2.77, boxSizing: 'border-box', background: 'linear-gradient(180deg,#FFFFFF 0%,#F1F1EC 100%)', border: `${w * 0.022}px solid #141414`, borderRadius: w * 0.05, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: sombra ? `0 ${w * 0.04}px ${w * 0.09}px rgba(0,0,0,0.45), inset 0 -${w * 0.012}px 0 rgba(0,0,0,0.08)` : 'none', fontFamily: F, color: '#141414' }}>
    <div style={{ fontSize: w * 0.06, fontWeight: 700, letterSpacing: w * 0.012, marginTop: -w * 0.01, lineHeight: 1 }}>CHILE</div>
    <div style={{ fontSize: w * 0.158, fontWeight: 800, letterSpacing: w * 0.004, lineHeight: 1.1, whiteSpace: 'nowrap' }}>{texto}</div>
  </div>
);

/* ---------------- fondo: azul noche, luz de taller desde arriba, piso con reflejo y grano ---------------- */
const Fondo = ({ piso = true }) => (
  <AbsoluteFill style={{ background: 'radial-gradient(70% 60% at 62% 0%, #2C4384 0%, #1D2A55 45%, #141D3A 100%)' }}>
    <AbsoluteFill style={{ background: 'radial-gradient(30% 45% at 70% 8%, rgba(255,236,190,0.10) 0%, rgba(255,236,190,0) 100%)' }} />
    {piso ? <div style={{ position: 'absolute', left: 0, right: 0, top: 850, bottom: 0, background: 'linear-gradient(180deg, rgba(8,13,30,0.0) 0%, rgba(8,13,30,0.55) 100%)', borderTop: '1px solid rgba(255,255,255,0.05)' }} /> : null}
    <Vineta fuerza={0.45} color="5,8,20" />
    <Grano fuerza={0.085} />
  </AbsoluteFill>
);

/* ---------------- equipos ---------------- */
const Pantallazo = ({ toma, f, dur }) => {
  const zoom = toma.zoom || 1;
  const z = interpolate(f, [0, s(dur)], [zoom, zoom * 1.03], cl);
  return <Img src={staticFile(toma.src)} style={{ width: '100%', display: 'block', transform: `scale(${z})`, transformOrigin: toma.origen || '50% 0%' }} />;
};

/* contenido que entra empujando al anterior, como al navegar en la app */
const Pila = ({ tomas, f }) => (
  <>
    {tomas.map((t, i) => {
      const a = t.a, b = t.b;
      if (f < a - 2 || f > b + 16) return null;
      const dentro = i === 0 ? 1 : entra(f, a, 14), fuera = entra(f, b, 14);
      const x = (1 - dentro) * 100 - fuera * 28;
      return (
        <div key={i} style={{ position: 'absolute', inset: 0, transform: `translateX(${x}%)`, filter: `brightness(${1 - fuera * 0.35})`, zIndex: i }}>
          <Pantallazo toma={t} f={f - a} dur={(b - a) / FPS} />
        </div>
      );
    })}
  </>
);

const Celular = ({ tomas, f, giro }) => (
  <div style={{ position: 'relative', width: 404, height: 830, transform: `perspective(2400px) rotateY(${giro}deg) rotateX(3deg)` }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 62, background: 'linear-gradient(150deg,#4A5368 0%,#151A26 38%,#0C0F17 60%,#3A4256 100%)', boxShadow: '0 50px 90px rgba(0,0,0,0.55)' }} />
    {[[-4, 190, 70], [-4, 280, 110], [400, 230, 120]].map(([x, y, h], i) => <div key={i} style={{ position: 'absolute', left: x, top: y, width: 8, height: h, borderRadius: 4, background: '#2A3040' }} />)}
    <div style={{ position: 'absolute', inset: 9, borderRadius: 54, background: '#05070C' }} />
    <div style={{ position: 'absolute', inset: 19, borderRadius: 45, overflow: 'hidden', background: '#fff' }}>
      <Pila tomas={tomas} f={f} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(118deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0) 32%)', pointerEvents: 'none', zIndex: 50 }} />
    </div>
  </div>
);

const Navegador = ({ tomas, f, giro }) => (
  <div style={{ width: 1010, transform: `perspective(2600px) rotateY(${giro}deg) rotateX(2deg)`, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 50px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08)' }}>
    <div style={{ height: 44, background: '#262E42', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px' }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 11, height: 11, borderRadius: 6, background: '#4A5470' }} />)}
      <div style={{ marginLeft: 22, flex: 1, maxWidth: 520, height: 26, borderRadius: 7, background: '#1A2133', display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 12, fontFamily: F, fontSize: 15, color: '#AEB8CF' }}>
        <IconoDiv n="candado" t={14} color="#AEB8CF" />repuestop.cl
      </div>
    </div>
    <div style={{ height: 568, position: 'relative', overflow: 'hidden' }}><Pila tomas={tomas} f={f} /></div>
  </div>
);

const Recorte = ({ toma, f }) => (
  <div style={{ width: toma.ancho || 900, maxHeight: 560, borderRadius: 12, overflow: 'hidden', background: '#fff', transform: `perspective(2600px) rotateY(-6deg) rotateX(2deg) translateY(${-f * 0.12}px)`, boxShadow: '0 44px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)' }}>
    <Img src={staticFile(toma.src)} style={{ width: '100%', display: 'block' }} />
  </div>
);

/* sombra de contacto bajo el equipo */
const Sombra = ({ w, abajo = -34 }) => <div style={{ position: 'absolute', left: '50%', bottom: abajo, width: w, height: 40, marginLeft: -w / 2, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), rgba(0,0,0,0))' }} />;

/* las tomas se agrupan en tramos del mismo equipo: el equipo se queda y cambia la pantalla */
const Equipos = ({ tomas, dur }) => {
  const f = useCurrentFrame();
  const conTiempo = tomas.map((t, i) => ({ ...t, a: s(t.desde * dur), b: i + 1 < tomas.length ? s(tomas[i + 1].desde * dur) : s(dur) + 40 }));
  const tramos = [];
  conTiempo.forEach((t) => {
    const tipo = t.tipo || 'cel';
    const ult = tramos[tramos.length - 1];
    if (ult && ult.tipo === tipo && tipo !== 'tarjeta') { ult.tomas.push(t); ult.b = t.b; } else tramos.push({ tipo, tomas: [t], a: t.a, b: t.b });
  });
  const giro = interpolate(f, [0, s(dur)], [-13, -8], cl);
  return (
    <>
      {tramos.map((tr, i) => {
        if (f < tr.a - 2 || f > tr.b + 16) return null;
        const o = Math.min(i === 0 ? entra(f, 0, 14) : entra(f, tr.a, 14), 1 - entra(f, tr.b, 12));
        const sube = (1 - o) * 50;
        const ancho = tr.tomas[0].ancho || 900;
        const caja = tr.tipo === 'web' ? { left: 830, top: 175, w: 1010 } : tr.tipo === 'tarjeta' ? { left: 1340 - ancho / 2, top: 230, w: ancho } : { left: 1150, top: 70, w: 404 };
        return (
          <div key={i} style={{ position: 'absolute', left: caja.left, top: caja.top + sube, opacity: o }}>
            <Sombra w={caja.w * 0.9} />
            {tr.tipo === 'web' ? <Navegador tomas={tr.tomas} f={f} giro={giro * 0.6} /> : tr.tipo === 'tarjeta' ? <Recorte toma={tr.tomas[0]} f={f - tr.a} /> : <Celular tomas={tr.tomas} f={f} giro={giro} />}
          </div>
        );
      })}
    </>
  );
};

/* ---------------- texto de la escena: título y puntos que se encienden con la voz ---------------- */
const Textos = ({ escena, lineas, desde }) => {
  const f = useCurrentFrame();
  const frases = D.frases.filter((x) => x.escena === escena);
  const [titulo, ...puntos] = lineas;
  const largo = puntos.length > 3;
  const aparece = (i) => s((frases[Math.min(i, frases.length - 1)]?.ini ?? 0) - desde - 0.1) + (i >= frases.length ? s(1.2) : 0);
  const ot = entra(f, 2, 14);
  return (
    <div style={{ position: 'absolute', left: 120, top: largo ? 250 : 300, width: 600, fontFamily: F }}>
      <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.04, color: '#fff', letterSpacing: -1.6, opacity: ot, transform: `translateY(${(1 - ot) * 18}px)`, textWrap: 'balance' }}>{titulo}</div>
      <div style={{ marginTop: largo ? 34 : 44 }}>
        {puntos.map((l, k) => {
          const i = k + 1;
          const o = entra(f, aparece(i), 12);
          const activa = k === puntos.length - 1 || f < aparece(i + 1);
          return (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: largo ? 16 : 22, opacity: o * (activa ? 1 : 0.42) }}>
              <div style={{ width: 26 * o, height: 6, borderRadius: 3, background: AM, flex: 'none' }} />
              <div style={{ fontSize: largo ? 32 : 36, fontWeight: 600, color: '#E8EEFA', lineHeight: 1.2 }}>{l}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* patente chica arriba a la izquierda: en qué capítulo estamos */
const CAPITULO = {
  patente: ['CO·ND·01', 'Conductores'], encargos: ['CO·ND·01', 'Conductores'], compra: ['CO·ND·01', 'Conductores'], fallas: ['CO·ND·01', 'Conductores'],
  garage: ['CO·ND·01', 'El Garage de tu auto'], comunidad: ['CO·ND·01', 'Comunidad'],
  tiendas: ['TI·EN·02', 'Tiendas de repuestos'], talleres: ['TA·LL·03', 'Talleres'], automotoras: ['AU·TO·04', 'Automotoras'],
};
const Indicador = ({ escena }) => {
  const f = useCurrentFrame();
  const [placa, nombre] = CAPITULO[escena];
  return (
    <div style={{ position: 'absolute', left: 120, top: 92, display: 'flex', alignItems: 'center', gap: 20, opacity: entra(f, 0, 10) }}>
      <Placa texto={placa} w={150} />
      <div style={{ fontFamily: F, fontSize: 26, fontWeight: 600, color: 'rgba(255,255,255,0.78)' }}>{nombre}</div>
    </div>
  );
};

/* subtítulos: mayúsculas blancas sin caja, la palabra que se dice en celeste */
const Subtitulos = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const fr = D.frases.find((x) => t >= x.ini - 0.05 && t <= x.fin + 0.15);
  if (!fr || fr.escena === 'cierre') return null;
  const pal = fr.texto.split(' ');
  const largo = pal.reduce((a, p) => a + p.length + 1, 0);
  let acum = 0;
  const k = (t - fr.ini) / (fr.fin - fr.ini);
  return (
    <div style={{ position: 'absolute', left: 360, right: 360, bottom: 44, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 34, lineHeight: 1.28, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.4, textShadow: '0 2px 3px rgba(0,0,0,0.85), 0 0 22px rgba(0,0,0,0.65)' }}>
      {pal.map((p, i) => {
        const a = acum / largo; acum += p.length + 1;
        const activa = k >= a && k < acum / largo;
        return <span key={i} style={{ color: activa ? CELESTE : '#fff' }}>{p}{i < pal.length - 1 ? ' ' : ''}</span>;
      })}
    </div>
  );
};

/* Repuestín asoma desde abajo, sin medallón */
const RepuestinAsoma = () => {
  const f = useCurrentFrame();
  const e = entra(f, 4, 14);
  return <RepuestinApp x={-10} y={1080 - 190 * e} w={250} habla={hablaEn(f)} f={f} e={1} />;
};

/* globo de chat de Repuestín */
const Globo = ({ texto, a, b }) => {
  const f = useCurrentFrame();
  const o = Math.min(entra(f, a, 10), 1 - entra(f, b, 10));
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 210, top: 850, opacity: o, transform: `translateY(${(1 - o) * 14}px)`, background: '#fff', borderRadius: 22, borderBottomLeftRadius: 4, padding: '16px 24px', fontFamily: F, fontWeight: 600, fontSize: 28, color: NOCHE, boxShadow: '0 18px 40px rgba(0,0,0,0.35)' }}>{texto}</div>
  );
};

const Pantalla = ({ escena, lineas, tomas, globo }) => {
  const [a, b] = VENTANA[escena];
  const dur = b - a;
  return (
    <AbsoluteFill>
      <Fondo />
      <Indicador escena={escena} />
      <Textos escena={escena} lineas={lineas} desde={a} />
      <Equipos tomas={tomas} dur={dur} />
      <RepuestinAsoma />
      {globo ? <Globo texto={globo[0]} a={s(globo[1] * dur)} b={s(globo[2] * dur)} /> : null}
    </AbsoluteFill>
  );
};

/* ---------------- el mapa del ecosistema: caminos que llegan a RepuesTop ---------------- */
const LUGARES = [['conductores', 'Conductores', 'auto', -470, -235], ['tiendas', 'Tiendas', 'tienda', 470, -235], ['talleres', 'Talleres', 'llave', -470, 245], ['automotoras', 'Automotoras', 'automotora', 470, 245]];
const curva = (x, y) => [[0, 0], [x * 0.55, 0], [x * 0.45, y], [x, y]];
const bez = ([p0, p1, p2, p3], t) => {
  const u = 1 - t;
  const pt = (k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k];
  const dt = (k) => 3 * u * u * (p1[k] - p0[k]) + 6 * u * t * (p2[k] - p1[k]) + 3 * t * t * (p3[k] - p2[k]);
  return [pt(0), pt(1), (Math.atan2(dt(1), dt(0)) * 180) / Math.PI];
};
const dCurva = (c) => `M${c[0][0]} ${c[0][1]} C${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]} ${c[3][0]} ${c[3][1]}`;

const Pin = ({ icono, nombre, e, luz }) => (
  <g transform={`scale(${0.5 + e * 0.5})`} opacity={e}>
    <ellipse cx={0} cy={6} rx={42} ry={11} fill="rgba(0,0,0,0.45)" />
    <path d="M0 0 C -34 -44 -58 -74 -58 -108 a58 58 0 1 1 116 0 C 58 -74 34 -44 0 0 Z" fill={luz ? AZ : '#2D4FA3'} stroke="#fff" strokeWidth={5} />
    <Icono n={icono} x={0} y={-108} t={58} color="#fff" grosor={2.1} />
    <text y={56} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={32} fill="#fff" style={{ paintOrder: 'stroke', stroke: 'rgba(10,16,36,0.85)', strokeWidth: 8 }}>{nombre}</text>
  </g>
);

const Mapa = ({ f, cx = 960, cy = 520, k = 1, avance = 1, autos = 0, obra = 0 }) => (
  <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
    <g transform={`translate(${cx},${cy}) scale(${k})`}>
      {LUGARES.map(([id, , , x, y], i) => {
        const p = interpolate(avance, [i / 4, i / 4 + 0.3], [0, 1], cl);
        const c = curva(x, y);
        return (
          <g key={id}>
            <path d={dCurva(c)} stroke="#0C1226" strokeWidth={58} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} opacity={0.6} transform="translate(0,10)" />
            <path d={dCurva(c)} stroke="#39425C" strokeWidth={50} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
            <path d={dCurva(c)} stroke="#4A5470" strokeWidth={50} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} opacity={0.35} transform="translate(0,-2)" />
            <path d={dCurva(c)} stroke={AM} strokeWidth={5} fill="none" strokeDasharray="20 18" opacity={interpolate(p, [0.9, 1], [0, 1], cl)} />
            {autos > 0 && p >= 1 ? [0, 0.5].map((off) => {
              const t = ((f / 150 + off + i * 0.23) % 1);
              const ida = (Math.floor(f / 150 + off + i * 0.23) % 2) === 0;
              const [px, py, ang] = bez(c, ida ? t : 1 - t);
              return <g key={off} transform={`translate(${px},${py}) rotate(${ang + (ida ? 0 : 180)})`} opacity={autos}><rect x={-17} y={-9} width={34} height={18} rx={6} fill="#fff" /><rect x={4} y={-7} width={8} height={14} rx={2} fill="#9DB0D6" /><rect x={14} y={-8} width={3} height={4} fill={AM} /><rect x={14} y={4} width={3} height={4} fill={AM} /></g>;
            }) : null}
          </g>
        );
      })}
      {obra > 0 ? (
        <g opacity={obra}>
          <path d="M0 0 L0 -330" stroke="rgba(255,255,255,0.75)" strokeWidth={4} strokeDasharray="14 12" transform="translate(-26,0)" />
          <path d="M0 0 L0 -330" stroke="rgba(255,255,255,0.75)" strokeWidth={4} strokeDasharray="14 12" transform="translate(26,0)" />
          {[-150, -250].map((y) => <g key={y} transform={`translate(${y === -150 ? 46 : -46},${y})`}><path d="M-12 18 L0 -18 L12 18 Z" fill="#F57C1F" /><rect x={-7} y={-2} width={14} height={5} fill="#fff" /><rect x={-15} y={17} width={30} height={5} rx={2} fill="#C45F12" /></g>)}
          <rect x={-150} y={-470} width={300} height={130} rx={10} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeWidth={4} strokeDasharray="16 12" />
          <text x={0} y={-393} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill="#fff">Tu empresa</text>
        </g>
      ) : null}
      <g>
        <rect x={-170} y={-96} width={340} height={192} rx={22} fill="#fff" stroke={AM} strokeWidth={8} />
        <LogoOficial x={0} y={-26} w={128} />
        <text x={0} y={58} textAnchor="middle" fontFamily={MONT} fontWeight={700} fontSize={46}><tspan fill={GR}>Repues</tspan><tspan fill={AZ}>Top</tspan></text>
      </g>
      {LUGARES.map(([id, nombre, icono, x, y], i) => {
        const e = spring({ frame: Math.round((avance - i / 4 - 0.22) * 90), fps: FPS, config: { damping: 12 } });
        return <g key={id} transform={`translate(${x},${y + 30})`}><Pin icono={icono} nombre={nombre} e={avance >= 1 ? 1 : e} luz={autos > 0} /></g>;
      })}
    </g>
  </svg>
);

/* ---------------- 1. gancho: tres lugares que no se conectan ---------------- */
const Calle = () => (
  <g>
    <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E1630" /><stop offset="1" stopColor="#2B4377" /></linearGradient></defs>
    <rect width={620} height={1080} fill="url(#cielo)" />
    {[[20, 560, 120, 300], [150, 600, 90, 260], [430, 520, 160, 340]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y - h + 200} width={w} height={h} fill="#16213F" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={x + 14 + (k % 3) * (w / 3.4)} y={y - h + 230 + Math.floor(k / 3) * 60} width={14} height={22} fill={k % 4 === 1 ? '#F7D98A' : '#24325A'} />)}</g>)}
    <rect y={760} width={620} height={320} fill="#262B36" />
    <path d="M0 900 H620" stroke={AM} strokeWidth={6} strokeDasharray="44 36" opacity={0.7} />
    <rect x={500} y={300} width={10} height={470} fill="#3A4258" /><path d="M505 300 q0 -30 -60 -30" stroke="#3A4258" strokeWidth={10} fill="none" />
    <path d="M445 278 L300 780 L620 780 L470 278 Z" fill="#FFE9A8" opacity={0.13} />
    <circle cx={450} cy={282} r={14} fill="#FFF3C9" />
  </g>
);
const Repisa = () => (
  <g>
    <rect width={620} height={1080} fill="#E6D7BA" />
    <path d="M620 0 L380 0 L620 520 Z" fill="#FFF4D2" opacity={0.35} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        {Array.from({ length: 6 }, (_, i) => { const h = 60 + ((i * 5 + r * 3) % 4) * 16; return <rect key={i} x={30 + i * 96} y={300 + r * 190 - h} width={78} height={h} rx={5} fill={['#C9A66B', '#B5776A', '#E9E1CF', '#8FA6C4', '#9DB59F', '#D9B44A'][(i + r) % 6]} stroke="#3B2A22" strokeWidth={3} />; })}
        <rect x={10} y={300 + r * 190} width={600} height={16} rx={4} fill="#8A6B3D" stroke="#3B2A22" strokeWidth={4} />
      </g>
    ))}
  </g>
);
const Taller = () => (
  <g>
    <rect width={620} height={1080} fill="#53647F" />
    <rect x={30} y={180} width={300} height={190} rx={6} fill="#6B7C99" />
    {[[60, 210, 'M0 0 v90'], [110, 210, 'M0 0 v70 m-14 0 h28'], [170, 210, 'M0 0 l20 80'], [230, 210, 'M0 0 v100']].map(([x, y, d], i) => <path key={i} d={d} transform={`translate(${x},${y})`} stroke="#2E3A50" strokeWidth={10} strokeLinecap="round" />)}
    <circle cx={500} cy={200} r={52} fill="#F4F1E8" stroke="#2E3A50" strokeWidth={8} /><path d="M500 200 V165 M500 200 L526 214" stroke="#2E3A50" strokeWidth={7} strokeLinecap="round" />
    <rect x={40} y={420} width={26} height={460} fill="#F2B705" /><rect x={556} y={420} width={26} height={460} fill="#F2B705" />
    <path d="M90 520 Q120 450 220 440 L400 440 Q470 450 520 520 L540 560 L70 560 Z" fill="#3A4766" opacity={0.9} />
    <rect x={60} y={560} width={500} height={14} fill="#2E3A50" />
    <rect y={880} width={620} height={200} fill="#3B4458" />
    <path d="M0 0 L620 0 L520 600 L100 600 Z" fill="#E8F1FF" opacity={0.08} />
  </g>
);
const LUGAR_GANCHO = [
  { quien: 'seba', expr: 'preocupado', pose: 'muestra', Esc: Calle, nombre: 'El conductor', tel: [480, 430] },
  { quien: 'carmen', expr: 'preocupado', pose: 'muestra', Esc: Repisa, nombre: 'La tienda', tel: [130, 430], meson: true },
  { quien: 'lucho', expr: 'preocupado', pose: 'quieto', Esc: Taller, nombre: 'El taller', tel: [480, 430] },
];
const Llamada = ({ x, y, f, a }) => {
  if (f < a) return null;
  const p = ((f - a) % 26) / 26;
  return (
    <g transform={`translate(${x},${y})`}>
      {[0, 1].map((k) => { const q = (p + k / 2) % 1; return <circle key={k} r={44 + q * 50} fill="none" stroke={AM} strokeWidth={5} opacity={(1 - q) * 0.9} />; })}
      <circle r={40} fill="#fff" /><Icono n="telefono" t={40} color={NOCHE} grosor={2.2} />
    </g>
  );
};
const Gancho = () => {
  const f = useCurrentFrame();
  const [g0, g1] = VENTANA.gancho;
  const fr = D.frases.filter((x) => x.escena === 'gancho');
  const t2 = s(fr[1].ini - g0);
  const corte = entra(f, t2 + s(2.2), 16);
  const sale = entra(f, s(g1 - g0) - 10, 10);
  return (
    <AbsoluteFill style={{ background: '#070B16', opacity: 1 - sale }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <DefsPro />
        <defs><linearGradient id="oscurece" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.6" /><stop offset="0.28" stopColor="#000" stopOpacity="0" /><stop offset="0.78" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.65" /></linearGradient></defs>
        {LUGAR_GANCHO.map((v, i) => {
          const a = i === 0 ? 0 : t2 + (i - 1) * s(0.9);
          const e = entra(f, a, 16);
          return (
            <g key={v.quien} transform={`translate(${i * 650},0)`} opacity={e}>
              <clipPath id={`lg${i}`}><rect width={620} height={1080} /></clipPath>
              <g clipPath={`url(#lg${i})`}>
                <g transform={`translate(${-(1 - e) * 40},0)`}><v.Esc /></g>
                <g className="cel" transform={`translate(${i === 1 ? 330 : 300},1030) scale(0.86)`}><Personaje quien={v.quien} expresion={v.expr} pose={v.pose} uid={`g${i}`} mirada={i === 1 ? [-0.5, -0.2] : [0.4, -0.1]} espejo={i === 1} /></g>
                {v.meson ? <g><rect y={850} width={620} height={230} fill="#7A5C34" /><rect y={850} width={620} height={18} fill="#5E4426" /></g> : null}
                <rect width={620} height={1080} fill="url(#oscurece)" />
              </g>
              <Llamada x={v.tel[0]} y={v.tel[1]} f={f} a={a + 8} />
              <text x={36} y={200} fontFamily={F} fontWeight={700} fontSize={32} fill="#fff" style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.6)', strokeWidth: 8 }}>{v.nombre}</text>
            </g>
          );
        })}
        {[0, 1].map((i) => (
          <g key={i} opacity={corte}>
            <path d={`M${560 + i * 650} 700 H${600 + i * 650}`} stroke={AM} strokeWidth={8} strokeLinecap="round" />
            <path d={`M${670 + i * 650} 700 H${710 + i * 650}`} stroke={AM} strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 62, color: '#fff', letterSpacing: -1.2, textShadow: '0 4px 18px rgba(0,0,0,0.6)' }}>
        <span style={{ opacity: f < t2 ? entra(f, 4, 10) : 1 - entra(f, t2, 8) }}>¿Se echó a perder el auto?</span>
        <span style={{ position: 'absolute', left: 0, right: 0, opacity: entra(f, t2, 10) }}>Una tienda, otra, el taller…</span>
      </div>
      <div style={{ position: 'absolute', right: 34, bottom: 30, fontFamily: F, fontWeight: 600, fontSize: 20, color: 'rgba(255,255,255,0.55)' }}>Recreación</div>
      <Vineta fuerza={0.5} color="0,0,0" />
      <Grano fuerza={0.08} />
    </AbsoluteFill>
  );
};

/* ---------------- 2. presentación ---------------- */
const Intro = () => {
  const f = useCurrentFrame();
  const [a] = VENTANA.intro;
  const fr = D.frases.filter((x) => x.escena === 'intro');
  const tRed = s(fr[1].ini - a), tWeb = s(fr[2].ini - a);
  const avance = interpolate(f, [tRed + s(1.2), tRed + s(5)], [0, 1], cl);
  const dev = entra(f, tWeb - 6, 18);
  const siempre = (src) => [{ src, a: -999, b: 99999 }];
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - dev, transform: `scale(${1 - dev * 0.08})`, transformOrigin: '65% 50%' }}>
        <Mapa f={f} cx={1210} cy={500} k={0.86} avance={avance} autos={interpolate(avance, [0.95, 1], [0, 1], cl)} />
      </div>
      <div style={{ position: 'absolute', left: 640, top: 230 + (1 - dev) * 50, opacity: dev, transform: 'scale(0.86)', transformOrigin: '0 0' }}>
        <Sombra w={900} />
        <Navegador tomas={siempre('eco/web_inicio.png')} f={f} giro={-6} />
      </div>
      <div style={{ position: 'absolute', left: 1460, top: 170 + (1 - dev) * 70, opacity: dev, transform: 'scale(0.86)', transformOrigin: '0 0' }}>
        <Celular tomas={siempre('eco/app_inicio.png')} f={f} giro={-12} />
      </div>
      <RepuestinApp x={70} y={250 - (1 - entra(f, 0, 14)) * 40} w={460} habla={hablaEn(f + s(a))} f={f} e={entra(f, 0, 14)} />
    </AbsoluteFill>
  );
};

/* ---------------- tarjeta de capítulo: una patente que se coloca ---------------- */
const CAPS = {
  patente: ['CO·ND·01', 'Conductores', 'Buscar, comprar y cuidar tu auto'],
  tiendas: ['TI·EN·02', 'Tiendas de repuestos', 'Vender tus repuestos también por internet'],
  talleres: ['TA·LL·03', 'Talleres', 'Recibir clientes y ordenar tu agenda'],
  automotoras: ['AU·TO·04', 'Automotoras', 'Mostrar y vender tus autos'],
};
const Tarjeta = ({ escena }) => {
  const f = useCurrentFrame();
  const [placa, titulo, bajada] = CAPS[escena];
  const e = spring({ frame: f, fps: FPS, config: { damping: 11, stiffness: 120 } });
  const t = entra(f, 8, 14);
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', left: 960 - 330, top: 210 - (1 - e) * 120, transform: `rotate(${(1 - e) * -6}deg)`, opacity: Math.min(1, e * 1.6) }}>
        <Placa texto={placa} w={660} />
      </div>
      <div style={{ position: 'absolute', top: 540, width: '100%', textAlign: 'center', fontFamily: F, opacity: t, transform: `translateY(${(1 - t) * 16}px)` }}>
        <div style={{ fontSize: 92, fontWeight: 800, color: '#fff', letterSpacing: -2 }}>{titulo}</div>
        <div style={{ fontSize: 36, fontWeight: 500, color: 'rgba(232,238,250,0.72)', marginTop: 10 }}>{bajada}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- empresas: los caminos andando y uno nuevo en construcción ---------------- */
const RESPALDO = ['Tiendas y talleres verificados', 'Pago seguro con Flow', 'Soporte por chat'];
const Empresas = () => {
  const f = useCurrentFrame();
  const [a] = VENTANA.empresas;
  const fr = D.frases.filter((x) => x.escena === 'empresas');
  const t2 = s(fr[1].ini - a);
  const obra = entra(f, t2 - 4, 22);
  return (
    <AbsoluteFill>
      <Fondo />
      <Mapa f={f} cx={960} cy={560 + obra * 90} k={0.86 - obra * 0.12} avance={1} autos={1} obra={obra} />
      <div style={{ position: 'absolute', top: 92, width: '100%', display: 'flex', justifyContent: 'center', gap: 56, opacity: 1 - obra }}>
        {RESPALDO.map((x, i) => {
          const o = entra(f, s(0.3) + i * s(0.7), 10);
          return <div key={x} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: o, fontFamily: F, fontWeight: 700, fontSize: 32, color: '#fff' }}><IconoDiv n="check" t={34} color={AM} />{x}</div>;
        })}
      </div>
      <div style={{ position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 56, color: '#fff', letterSpacing: -1.2, opacity: obra }}>¿Tu empresa mueve a los conductores de Chile?</div>
      <div style={{ position: 'absolute', bottom: 130, width: '100%', display: 'flex', justifyContent: 'center', opacity: entra(f, t2 + s(1.4), 12) }}>
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 40, color: '#fff' }}>Conversemos: <span style={{ borderBottom: `4px solid ${AM}`, paddingBottom: 2 }}>contacto@repuestop.cl</span></div>
      </div>
      <RepuestinAsoma />
    </AbsoluteFill>
  );
};

/* ---------------- cierre L2 horizontal (diseño aprobado) ---------------- */
const Cierre = () => {
  const f = useCurrentFrame();
  const e = spring({ frame: f, fps: FPS, config: { damping: 13 } });
  const l = entra(f, s(0.7), 14), b = entra(f, s(1.3), 12), g = entra(f, s(1.9), 12);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 100% at 50% 20%, #FFFFFF 0%, #EEF3FC 60%, #DCE6F8 100%)' }}>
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
  patente: { lineas: ['Pon tu patente', 'Ve lo que le sirve a tu auto', 'Compara tiendas en un solo lugar'], tomas: [cel('web_patente_escrita', 0), cel('web_patente_auto', 0.28), cel('app_repuestos', 0.6)] },
  encargos: { lineas: ['¿No lo encuentras?', 'Repuestín les escribe a las tiendas', 'Encargos: las tiendas te ofertan'], tomas: [web('web_encargar', 0), cel('app_encargos', 0.55)], globo: ['Le escribí a 3 casas de repuestos.', 0.12, 0.5] },
  compra: { lineas: ['Conversa con la tienda', 'Pagas seguro con Flow', 'Retiras con tu código'], tomas: [tar('vistas/cotizacion.png', 0, 960), web('web_ficha', 0.4)] },
  fallas: { lineas: ['¿Tu auto suena raro?', 'Los talleres te responden', 'Agenda tu hora ahí mismo'], tomas: [cel('web_fallas', 0), cel('web_falla12', 0.3), tar('talleres/diag_ver.png', 0.55, 860), web('web_taller_arriba', 0.8)] },
  garage: { lineas: ['La salud de tu auto', 'Todo su historial en un lugar', 'Si lo vendes, su historia se va con él', 'Planifica tu viaje'], tomas: [cel('app_garage', 0), cel('app_funciones', 0.13), cel('app_inspeccion', 0.24), cel('app_historial', 0.33), cel('app_documentos', 0.42, { zoom: 1.32 }), cel('app_vender', 0.51), cel('app_viaje_rutas', 0.61), cel('app_viaje_resumen', 0.78, { zoom: 1.25, origen: '50% 100%' })] },
  comunidad: { lineas: ['Una comunidad de autos', 'Pregunta, comparte y participa', 'Concursos y autos en venta'], tomas: [cel('app_comunidad', 0), cel('web_concursos', 0.5)] },
  tiendas: { lineas: ['Tu propia tienda', 'Sube tu catálogo desde tu Excel', 'Te encuentran por el auto del cliente', 'Cotizaciones, encargos y ventas', 'Mira quién te visita'], tomas: [web('web_tienda_arriba', 0), tar('vistas/excel.png', 0.2, 860), web('web_tienda_promos', 0.36), tar('vistas/cotizacion.png', 0.53, 960), tar('tiendas/encargo_titulo.jpg', 0.64, 900), tar('v4/venta_embrague.png', 0.74, 960), tar('v4/notif_ventas.png', 0.86, 700)] },
  talleres: { lineas: ['Te encuentran en tu comuna', 'Respondes fallas', 'Recibes citas en tu agenda', 'Compras repuestos por patente'], tomas: [web('web_taller_arriba', 0), web('web_taller_servicios', 0.2), tar('talleres/diag_form.png', 0.4, 920), cel('app_funciones', 0.6), cel('web_patente_auto', 0.8)] },
  automotoras: { lineas: ['Tu flota en un solo lugar', 'Publicas y conversas con interesados', 'El comprador ve el Garage del auto'], tomas: [web('web_automotoras', 0), web('web_automotoras_funciones', 0.3), cel('app_vender', 0.55), cel('web_vehiculos', 0.78)] },
};

export const VideoEcosistema = () => (
  <AbsoluteFill style={{ background: '#141D3A' }}>
    {ORDEN.map((e) => {
      const [a, b] = VENTANA[e];
      let cont;
      if (e === 'gancho') cont = <Gancho />;
      else if (e === 'intro') cont = <Intro />;
      else if (e === 'empresas') cont = <Empresas />;
      else if (e === 'cierre') cont = <Cierre />;
      else cont = <Pantalla escena={e} {...ESCENAS[e]} />;
      return <Sequence key={e} from={s(a)} durationInFrames={Math.max(1, s(b) - s(a))}>{cont}</Sequence>;
    })}
    {D.tarjetas.map((t) => <Sequence key={t.escena} from={s(t.ini)} durationInFrames={s(t.fin) - s(t.ini)}><Tarjeta escena={t.escena} /></Sequence>)}
    <Subtitulos />
  </AbsoluteFill>
);
