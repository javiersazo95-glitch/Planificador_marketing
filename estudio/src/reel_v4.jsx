// REEL TIENDAS v4 (17-dic-2026, guion aprobado): don Luis no vende; doña Carmen le cuenta que vende también por internet
// con RepuesTop; Repuestín muestra la búsqueda por patente; Luis se suma y vende en el local y por internet; app en Google Play.
// Voces y tiempos: preparar_v4.py -> v4_datos.json. Reutiliza personajes y piezas de reel_puerta.jsx.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring, interpolate, Easing, registerRoot, Composition } from 'remotion';
import { L, G } from './comic/personaje.jsx';
import { Personaje } from './comic/elenco.jsx';
import { LogoOficial } from './comic/nuevos.jsx';
import { Luis, Paquete, Disco, CajaRep, Pildora, useFuente, salta, tr, parpadeo } from './reel_puerta.jsx';
import { RepuestinApp } from './repuestin_app.jsx';
import D from './v4_datos.json';
import { DefsPro, Grano, Vineta } from './pro.jsx';

const FPS = 30, s = (x) => Math.round(x * FPS);
const AZ = '#0F4EC2', NOCHE = '#1B2440', GR = '#3B4A5E', AM = '#F8C805', VERDE = '#1FA463', ROJO = '#E5483A', MORADO = '#7B4FA3';
const F = "'Plus Jakarta Sans',Arial,sans-serif";
const S = { stroke: L, strokeWidth: G, strokeLinejoin: 'round', strokeLinecap: 'round' };
export const T4 = { luis: 0, carmen: 5.25, ventas: 11.9, busqueda: 18.1, sumo: 28.15, mes: 34.25, final: 37.95, total: D.total + 0.05 };
const habla = (q, g) => { const v = D.habla[q][g]; return v ? v : null; };
// segundo en que la voz dice una palabra (de la frase n, a partir de la aparición k)
const dice = (n, palabra, k = 0) => D.frases[n].pal.filter((p) => p[0].toLowerCase().replace(/[¿¡,.:?!…]/g, '') === palabra)[k][1];

/* ---------- local de don Luis en capas (v4 pro, 17-dic): fondo con luz de ventana y desenfoque, personajes con luz, mesón al frente ---------- */
const camara = ([cx, cy, z], k = 1) => `translate(540,960) scale(${1 + (z - 1) * k}) translate(${-(540 + (cx - 540) * k)},${-(960 + (cy - 960) * k)})`;
const CAJAS = ['#C9A66B', '#B5776A', '#E9E1CF', '#8FA6C4', '#9DB59F', '#D9B44A'];
const Fondo = ({ f, luz, ang }) => {
  const pasa = (off) => ((f * 4.2 + off) % 900) - 150;
  return (
    <g>
      <defs>
        <linearGradient id="muro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={luz ? '#E8D9BC' : '#D9CBB0'} /><stop offset="1" stopColor={luz ? '#F7ECD6' : '#EADFC8'} /></linearGradient>
        <linearGradient id="calle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE8F8" /><stop offset="1" stopColor="#EAF5FC" /></linearGradient>
      </defs>
      <rect x={-300} y={-200} width={1700} height={1600} fill="url(#muro)" />
      <rect x={-300} y={860} width={1700} height={300} fill="#C8B28C" opacity={0.55} />
      <path d="M-300 860 H1400" stroke="#A88F68" strokeWidth={10} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={14} y={452 + r * 210 + 20} width={486} height={10} fill="#5A4026" opacity={0.25} />
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 70 + ((i * 5 + r * 3) % 4) * 18, x = 40 + i * 88, y = 452 + r * 210;
            return <g key={i}><rect x={x} y={y - h} width={70} height={h} rx={6} fill={CAJAS[(i + r) % 6]} stroke="#3B2A22" strokeWidth={4} /><rect x={x} y={y - h} width={20} height={h} rx={6} fill="#000" opacity={0.12} /><rect x={x + 12} y={y - h * 0.6} width={46} height={8} rx={4} fill="#3B2A22" opacity={0.35} /></g>;
          })}
          <rect x={10} y={452 + r * 210} width={490} height={20} rx={5} fill="#8A6B3D" stroke="#3B2A22" strokeWidth={5} />
        </g>
      ))}
      <rect x={580} y={330} width={440} height={800} rx={10} fill="#7A5C34" stroke="#3B2A22" strokeWidth={6} />
      <clipPath id="vidrioP"><rect x={606} y={356} width={388} height={774} /></clipPath>
      <rect x={606} y={356} width={388} height={774} fill="url(#calle)" />
      <g clipPath="url(#vidrioP)">
        <rect x={606} y={1010} width={388} height={130} fill="#C3CAD6" />
        <rect x={640} y={420} width={140} height={600} fill="#BFD0E2" /><rect x={810} y={500} width={160} height={520} fill="#B2C5DA" />
        {[[0, '#8C9BB5', 1], [430, '#A3AFC4', 0.92]].map(([o, c, k], i) => (
          <g key={i} transform={`translate(${570 + pasa(o)},${1050 + Math.abs(Math.sin((f + o) / 5)) * -8}) scale(${k})`} fill={c} opacity={0.85}>
            <circle cx={0} cy={-470} r={52} /><path d="M-62 -390 Q0 -430 62 -390 L54 -190 L-54 -190 Z" />
            <path d={`M-22 -200 L${-22 + Math.sin(f / 4 + i) * 44} 0 M22 -200 L${22 - Math.sin(f / 4 + i) * 44} 0`} stroke={c} strokeWidth={40} strokeLinecap="round" />
          </g>
        ))}
      </g>
      <path d="M800 356 V1130" stroke="#3B2A22" strokeWidth={10} />
      <path d="M640 420 L700 420 L650 540 Z M880 600 L920 600 L890 680 Z" fill="#fff" opacity={0.5} />
      <g transform="translate(540,236)"><circle r={72} fill="#3B2A22" opacity={0.18} cx={8} cy={8} /><circle r={70} fill="#FDFBF5" stroke="#3B2A22" strokeWidth={7} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-3} y={-60} width={6} height={12} rx={3} fill="#3B2A22" transform={`rotate(${i * 30})`} />)}
        <path d="M0 0 L0 -44" stroke="#3B2A22" strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang})`} /><path d="M0 0 L0 -28" stroke={ROJO} strokeWidth={9} strokeLinecap="round" transform={`rotate(${ang / 12 + 120})`} /><circle r={7} fill="#3B2A22" /></g>
    </g>
  );
};
const Meson = ({ children }) => (
  <g>
    <defs><linearGradient id="tapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C4955A" /><stop offset="1" stopColor="#9C7140" /></linearGradient>
      <linearGradient id="frente" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5E4122" /><stop offset="0.6" stopColor="#7F5A2C" /><stop offset="1" stopColor="#8E6633" /></linearGradient></defs>
    <rect x={-300} y={1172} width={1700} height={30} fill="#2A1A10" opacity={0.25} />
    <rect x={-300} y={1180} width={1700} height={60} rx={8} fill="url(#tapa)" stroke={L} strokeWidth={G} />
    <path d="M-300 1190 H1400" stroke="#E2BC82" strokeWidth={5} opacity={0.8} />
    <rect x={-300} y={1240} width={1700} height={800} fill="url(#frente)" stroke={L} strokeWidth={G} />
    <rect x={-300} y={1240} width={1700} height={26} fill="#000" opacity={0.22} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-220 + i * 330} y={1290} width={280} height={420} rx={14} fill="#8F6836" stroke={L} strokeWidth={5} /><rect x={-208 + i * 330} y={1302} width={256} height={14} rx={6} fill="#fff" opacity={0.12} /></g>)}
    {children}
  </g>
);
/* personajes: van entre el fondo y el mesón, con luz y sombra en cada pieza */
const Local = ({ f, luz = 0, children, delante = null, cam = [540, 960, 1], desenfoque = 2.2 }) => {
  const ang = f * (luz ? 1.2 : 5);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, filter: `blur(${desenfoque}px) saturate(0.92)` }}>
        <g transform={camara(cam, 0.8)}><Fondo f={f} luz={luz} ang={ang} />
          <path d="M1020 330 L1400 330 L760 1180 L380 1180 Z" fill="url(#haz)" opacity={0.55} style={{ mixBlendMode: 'screen' }} /></g>
        <DefsPro />
      </svg>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <DefsPro />
        <g transform={camara(cam)}>
          <ellipse cx={420} cy={1190} rx={330} ry={40} fill="url(#sombraPiso)" />
          <g className="cel">{children}</g>
          <Meson>{delante}</Meson>
        </g>
      </svg>
      <Vineta fuerza={0.36} />
      <Grano />
    </AbsoluteFill>
  );
};
const Cuaderno = ({ x, y }) => (
  <g transform={`translate(${x},${y}) rotate(-3)`}>
    <ellipse cx={8} cy={26} rx={190} ry={22} fill="#2A1A10" opacity={0.25} />
    <path d="M-170 20 L-150 -58 Q-70 -84 0 -56 Q70 -84 150 -58 L170 20 Q80 -6 0 22 Q-80 -6 -170 20 Z" fill="#B23A2E" {...S} transform="translate(0,12)" />
    <path d="M-166 12 L-146 -62 Q-70 -86 0 -58 L0 16 Q-80 -14 -166 12 Z" fill="#FFFDF5" {...S} /><path d="M166 12 L146 -62 Q70 -86 0 -58 L0 16 Q80 -14 166 12 Z" fill="#FFFDF5" {...S} />
    {[0, 1, 2].map((i) => <g key={i} fill="none" strokeLinecap="round"><path d={`M${-128 - i * 5} ${-52 + i * 20} q44 -12 ${88 - i * 8} 0`} stroke="#6B7A90" strokeWidth={6} /><path d={`M28 ${-58 + i * 20} q44 -12 ${88 - i * 12} 4`} stroke="#6B7A90" strokeWidth={6} /></g>)}
    <path d="M-136 -40 L-60 -58 M34 -30 L118 -44 M40 -56 L96 -62" stroke={ROJO} strokeWidth={8} strokeLinecap="round" />
  </g>
);
const brazosApoyado = { a: { codo: [-190, -400], muneca: [-120, -318], mano: 'puno' }, b: { codo: [190, -400], muneca: [206, -318], mano: 'puno', flip: true } };

/* ---------- 1 · Don Luis: «Otro día flojo… ¿Cómo hago para vender más?» ---------- */
const EscenaLuis = () => {
  const f = useCurrentFrame(), g = f;
  const sube = tr(f, s(2.0), s(2.6));
  const tit = salta(f, 0, 12, 140);
  return (
    <AbsoluteFill>
      <Local f={f} cam={[540, 980 - 40 * tr(f, 0, s(5)), 1.02 + 0.08 * tr(f, 0, s(5), 0, 1, Easing.linear)]} delante={<Cuaderno x={690} y={1196} />}>
        <g transform={`translate(400,${1500 + Math.sin(f / 16) * 3}) scale(1.08)`}>
          <Luis piernas={false} expresion="preocupado" habla={habla('luis', g)} uid="v1" mirada={sube > 0.5 ? [0.2, -0.6] : [0.4, 0.9]} cabeza={6 - 10 * sube} parp={parpadeo(f, 70, 30)} {...brazosApoyado} />
        </g>
      </Local>
      <div style={{ position: 'absolute', top: 236, left: 50, right: 50, textAlign: 'center', transform: `scale(${tit})`, opacity: Math.min(1, tit * 1.5) }}>
        <div style={{ display: 'inline-block', background: '#fff', border: `8px solid ${L}`, borderRadius: 40, padding: '22px 44px 28px', boxShadow: '0 12px 0 rgba(27,36,64,0.35)', fontFamily: F, fontWeight: 800, fontSize: 76, lineHeight: 1.06, color: NOCHE }}>
          ¿Las ventas<br /><span style={{ color: ROJO }}>no despegan?</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2 · Llega doña Carmen ---------- */
const EscenaCarmen = () => {
  const f = useCurrentFrame(), g = f + s(T4.carmen);
  const entra = spring({ frame: f, fps: FPS, config: { damping: 17, stiffness: 80 } });
  const paso = Math.abs(Math.sin(f / 3.2)) * (1 - entra) * 14;
  return (
    <AbsoluteFill>
      <Local f={f + 160} cam={[560, 990, 1.06]} delante={<Cuaderno x={560} y={1196} />}>
        <g transform={`translate(320,${1500 + Math.sin(f / 16) * 3}) scale(1.05)`}>
          <Luis piernas={false} expresion={f < s(0.9) ? 'sorpresa' : 'neutro'} uid="v2" mirada={[0.9, 0.1]} cabeza={-3} parp={parpadeo(f, 75, 10)} {...brazosApoyado} />
        </g>
        <g transform={`translate(${1230 - 440 * entra},${1590 - paso}) scale(1.05)`}>
          <Personaje quien="carmen" expresion="feliz" pose="muestra" habla={habla('carmen', g)} uid="v2" mirada={[-0.9, -0.1]} espejo />
        </g>
      </Local>
      {f < s(1.3) ? <Pildora top={300} left={430} right={0} e={salta(f, 2, 9, 220)} size={50} rot={4} color="#fff">📳 ¡Bzz! ¡Bzz!</Pildora> : null}
    </AbsoluteFill>
  );
};

/* ---------- 3 · Las ventas de Carmen: avisos y tarjetas REALES de «Pedidos recibidos» (sitio de pruebas; nombres inventados, teléfonos tapados) ---------- */
const TARJETAS = [['venta_bujias.png', [545, 343, 376, 36]], ['venta_distribucion.png', [545, 343, 338, 36]]];
const EscenaVentas = () => {
  const f = useCurrentFrame(), g = f + s(T4.ventas);
  const loc = (x) => s(x - T4.ventas);
  const tPed = dice(2, 'pedidos') - 0.25, tChi = dice(2, 'chile') - 0.35;
  const avis = salta(f, 4, 15, 120) * (1 - tr(f, loc(tPed) - 4, loc(tPed) + 6));
  const AN = 960, K = AN / 1113;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, filter: 'blur(14px)', transform: 'scale(1.08)' }}><Local f={f + 260} cam={[560, 990, 1.06]} desenfoque={0}>
        <g transform="translate(320,1500) scale(1.05)"><Luis piernas={false} expresion="neutro" uid="v3" {...brazosApoyado} /></g>
      </Local></div>
      <AbsoluteFill style={{ background: 'rgba(20,14,30,0.4)' }} />
      {avis > 0.01 ? (
        <div style={{ position: 'absolute', left: 120, top: 270, width: 840, transform: `translateY(${(1 - Math.min(1, avis * 1.1)) * -500}px) rotate(-1deg)`, opacity: Math.min(1, avis * 1.5) }}>
          <Img src={staticFile('v4/notif_ventas.png')} style={{ width: '100%', display: 'block', borderRadius: 34, boxShadow: '0 40px 80px rgba(0,0,0,0.45)' }} />
        </div>
      ) : null}
      {TARJETAS.map(([src, tag], i) => {
        const e = salta(f, loc(tPed) + i * 12, 15, 140);
        if (e <= 0) return null;
        const brillo = tag ? tr(f, loc(tChi) + i * 4, loc(tChi) + i * 4 + 8) : 0;
        return (
          <div key={src} style={{ position: 'absolute', left: (1080 - AN) / 2, top: 300 + i * 450, width: AN, transform: `translateX(${(1 - e) * 1100}px) rotate(${[-1.2, 0.9][i]}deg)` }}>
            <Img src={staticFile(`v4/${src}`)} style={{ width: '100%', display: 'block', borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.45)' }} />
            {brillo > 0 ? <div style={{ position: 'absolute', left: tag[0] * K - 8, top: tag[1] * K - 8, width: tag[2] * K + 16, height: tag[3] * K + 16, border: `6px solid ${AM}`, borderRadius: 999, boxShadow: `0 0 ${24 * brillo}px ${AM}`, opacity: brillo, transform: `scale(${0.85 + 0.15 * brillo})` }} /> : null}
          </div>
        );
      })}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <DefsPro />
        <g className="cel" transform={`translate(${-80 + 230 * salta(f, 3, 15, 120)},1960) scale(0.86)`}><Personaje quien="carmen" expresion="feliz" pose="senala" habla={habla('carmen', g)} uid="v3" mirada={[0.7, -0.6]} /></g>
      </svg>
      <div style={{ position: 'absolute', bottom: 286, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.85)' }}>Historia ilustrativa · pantallas reales de RepuesTop</div>
      <Vineta fuerza={0.3} /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- 4 · Repuestín: la búsqueda por patente (grabación real en producción, patente tapada) ---------- */
const EscenaBusqueda = () => {
  const f = useCurrentFrame(), g = f + s(T4.busqueda);
  const loc = (x) => s(x - T4.busqueda);
  const tPat = dice(3, 'patente'), tMue = dice(3, 'muestra'), tPub = dice(3, 'publicados');
  const sube = f < s(0.35) ? 0 : spring({ frame: f - s(0.35), fps: FPS, config: { damping: 15, stiffness: 110 } });
  const W = 560, H = 1120;
  // tramos de patente_prod.mp4: escribe y busca -> vehículo identificado -> lista de compatibles
  const A = loc(tPat - 0.55), B = loc(tMue - 0.75), C = loc(tPub - 0.6);
  const paso = f < B ? 0 : f < C ? 1 : 2;
  const marca = salta(f, B + s(1.15), 12, 170);
  const aqui = salta(f, C + s(0.55), 11, 170);
  const zoom = 1;
  const PASOS = ['Pones tu patente', 'Reconoce tu auto', 'Solo lo que le sirve'];
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 90% 70% at 55% 38%, #2C6BE0 0%, #1453C8 38%, #0A3486 100%)' }}>
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: 'radial-gradient(#fff 2.5px, transparent 2.5px)', backgroundSize: '56px 56px', transform: `translateY(${-f * 0.6}px)` }} />
      <AbsoluteFill style={{ background: 'linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.10) 48%, rgba(255,255,255,0) 62%)' }} />
      <div style={{ position: 'absolute', left: 20, right: 20, top: 236, display: 'flex', gap: 8, justifyContent: 'center' }}>
        {PASOS.map((p, i) => {
          const e = salta(f, [A, B, C][i], 12, 170), on = i === paso;
          return <div key={p} style={{ transform: `scale(${e})`, background: on ? AM : '#fff', color: NOCHE, border: `6px solid ${L}`, borderRadius: 999, fontFamily: F, fontWeight: 800, fontSize: 27, padding: '8px 14px', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(11,20,54,0.4)' }}><span style={{ display: 'inline-block', width: 34, height: 34, lineHeight: '34px', borderRadius: 17, background: on ? NOCHE : AZ, color: '#fff', textAlign: 'center', marginRight: 8, fontSize: 22 }}>{i + 1}</span>{p}</div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: (1080 - W) / 2, top: 350 + (1 - sube) * 1500, width: W, height: H, borderRadius: 72, background: 'linear-gradient(145deg,#3A4766,#0B1220 35%,#0B1220 70%,#2A3554)', padding: 15, boxSizing: 'border-box', boxShadow: '0 50px 100px rgba(3,10,40,0.6), inset 0 0 0 3px rgba(255,255,255,0.10)', transform: `scale(${zoom})`, transformOrigin: '50% 75%' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 58, overflow: 'hidden', background: '#fff' }}>
          <Sequence from={0} durationInFrames={B}><OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={s(1.0)} playbackRate={1.25} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></Sequence>
          <Sequence from={B}><OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={s(8.15)} playbackRate={0.62} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></Sequence>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(255,255,255,0) 40%,rgba(255,255,255,0.14) 50%,rgba(255,255,255,0) 60%)', pointerEvents: 'none' }} />
          {marca > 0 ? <div style={{ position: 'absolute', left: 8, right: 8, top: 262, height: 48, border: `7px solid ${AM}`, borderRadius: 16, boxShadow: '0 0 0 9999px rgba(11,20,54,0.25)', opacity: Math.min(1, marca * 1.4) * (1 - tr(f, C, C + s(0.3))), transform: `scale(${0.9 + 0.1 * marca})` }} /> : null}
        </div>
      </div>
      {marca > 0 && f < C ? <Pildora top={1262} left={320} right={0} e={marca} size={40} color={VERDE} tinta="#fff" rot={-2}>✓ Solo repuestos para su auto</Pildora> : null}
      {aqui > 0 ? (
        <div style={{ position: 'absolute', left: 440, top: 1100, transform: `scale(${aqui}) rotate(-4deg)`, transformOrigin: 'left center' }}>
          <div style={{ background: AM, border: `7px solid ${L}`, borderRadius: 28, fontFamily: F, fontWeight: 800, fontSize: 40, color: NOCHE, padding: '10px 22px', boxShadow: '0 8px 0 rgba(11,20,54,0.45)', whiteSpace: 'nowrap' }}>👆 Tu tienda aparece aquí</div>
        </div>
      ) : null}
      <RepuestinApp x={30} y={1110} w={300} f={g} habla={habla('rep', g)} medalla e={salta(f, 2, 13, 140)} />
      <Vineta fuerza={0.45} color="3,12,45" /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- 5 · «¿Y cómo me sumo?» — «Suba su inventario con su mismo Excel, y listo.» ---------- */
const VISTAS = [['excel.png', 'Subes tu Excel', 686, 225, AZ, '#fff'], ['publica.png', '✓ Tus repuestos, publicados', 630, 222, VERDE, '#fff']];
const EscenaSumo = () => {
  const f = useCurrentFrame(), g = f + s(T4.sumo);
  const loc = (x) => s(x - T4.sumo);
  const tEx = dice(5, 'suba') - 0.15, tLi = dice(6, 'listo') - 0.35;
  const cards = tr(f, loc(tEx) - 6, loc(tEx));
  const AN = 930;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, filter: `blur(${cards * 12}px)`, transform: `scale(${1 + cards * 0.05})` }}>
        <Local f={f + 300} cam={[560, 990, 1.06]} delante={<Cuaderno x={560} y={1196} />}>
          <g transform="translate(790,1590) scale(1.05)"><Personaje quien="carmen" expresion="feliz" pose="muestra" habla={habla('carmen', g)} uid="v5" mirada={[-0.9, -0.1]} espejo /></g>
          <g transform={`translate(320,${1500 + Math.sin(f / 16) * 3}) scale(1.05)`}>
            <Luis piernas={false} expresion={habla('luis', g) !== null ? 'sorpresa' : 'neutro'} habla={habla('luis', g)} uid="v5" mirada={[0.9, 0.1]} cabeza={-4} parp={parpadeo(f, 75, 10)} {...brazosApoyado} />
          </g>
        </Local>
      </div>
      {cards > 0 ? <AbsoluteFill style={{ background: `rgba(234,241,255,${cards * 0.55})` }} /> : null}
      {VISTAS.map(([src, tit, w, h, color, tinta], i) => {
        const e = salta(f, i === 0 ? loc(tEx) : loc(tLi), 14, 150);
        if (e <= 0) return null;
        return (
          <div key={src} style={{ position: 'absolute', left: (1080 - AN) / 2, top: 300 + i * 360, transform: `translateY(${(1 - e) * 700}px) rotate(${[-1.4, 1.2][i]}deg)` }}>
            <div style={{ background: '#fff', borderRadius: 34, overflow: 'hidden', boxShadow: '0 40px 80px rgba(20,14,30,0.45)' }}>
              <div style={{ background: color, color: tinta, fontFamily: F, fontWeight: 800, fontSize: 52, padding: '16px 34px 18px' }}>{tit}</div>
              <Img src={staticFile(`vistas/${src}`)} style={{ width: AN, height: (AN * h) / w, display: 'block' }} />
            </div>
          </div>
        );
      })}
      <Grano />
    </AbsoluteFill>
  );
};

/* ---------- 6 · Un mes después ---------- */
const EscenaMes = () => {
  const f = useCurrentFrame(), g = f + s(T4.mes);
  const cajas = [0.35, 0.6, 0.85];
  return (
    <AbsoluteFill>
      <Local f={f + 500} luz={1} cam={[540, 960, 1.04]}
        delante={cajas.map((t, i) => <Paquete key={i} x={560 + i * 170} y={1132 - (1 - salta(f, s(t), 10, 160)) * 300} k={0.95} />)}>
        <g transform={`translate(330,${1500 + Math.abs(Math.sin(f / 7)) * -10}) scale(1.08)`}>
          <Luis piernas={false} expresion="feliz" habla={habla('luis', g)} uid="v6" mirada={[0.5, -0.2]} cabeza={-3}
            a={{ codo: [-200, -560], muneca: [-170, -700], mano: 'pulgar', flip: true }} b={{ codo: [190, -400], muneca: [206, -318], mano: 'puno', flip: true }} />
        </g>
      </Local>
      <Pildora top={236} e={salta(f, 1, 12, 150)} size={60} color="#fff">🗓️ Un mes después</Pildora>
      <div style={{ position: 'absolute', left: 470, top: 380, width: 560, height: 560 * 365 / 618, overflow: 'hidden', borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.4)', transform: `translateX(${(1 - salta(f, s(0.9), 13, 140)) * 700}px) rotate(2deg)` }}>
        <Img src={staticFile('v4/notif_ventas.png')} style={{ width: '100%', display: 'block' }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 7 · Web y app en Google Play ---------- */
const EscenaFinal = () => {
  const f = useCurrentFrame(), g = f + s(T4.final);
  const loc = (x) => s(x - T4.final);
  const tApp = dice(8, 'app') - 0.6, tGP = dice(8, 'google') - 0.3, tReg = dice(8, 'registra') - 0.1;
  const tel = salta(f, loc(tApp), 14, 120), gp = salta(f, loc(tGP), 10, 170), bot = salta(f, loc(tReg), 10, 160);
  return (
    <AbsoluteFill style={{ background: AZ }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs><radialGradient id="fondo4" cx="0.6" cy="0.4"><stop offset="0" stopColor="#2F6FE4" /><stop offset="0.45" stopColor="#1453C8" /><stop offset="1" stopColor="#0A3486" /></radialGradient></defs>
        <rect width={1080} height={1920} fill="url(#fondo4)" />
        <g opacity={0.09} transform={`translate(700,800) rotate(${f * 0.3})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500 Z" fill="#fff" transform={`rotate(${i * 30})`} />)}</g>
      </svg>
      <div style={{ position: 'absolute', left: 470, top: 300 + (1 - tel) * 1400, width: 470, height: 1010, borderRadius: 66, background: 'linear-gradient(145deg,#3A4766,#0B1220 35%,#0B1220 70%,#2A3554)', padding: 14, boxSizing: 'border-box', boxShadow: '0 50px 100px rgba(3,10,40,0.6), inset 0 0 0 3px rgba(255,255,255,0.10)', transform: 'rotate(4deg)' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: '#fff' }}><Img src={staticFile('v4/app_patente.png')} style={{ width: '100%', display: 'block' }} /></div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 760, transform: `scale(${gp}) rotate(-3deg)`, transformOrigin: 'left center' }}><Img src={staticFile('v4/google_play_es.png')} style={{ width: 440, display: 'block', filter: 'drop-shadow(0 10px 0 rgba(11,20,54,0.35))' }} /></div>
      <div style={{ position: 'absolute', top: 236, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${bot})` }}>
        <div style={{ background: AM, border: `8px solid ${L}`, color: NOCHE, fontFamily: F, fontWeight: 800, fontSize: 74, padding: '18px 46px 24px', borderRadius: 999, boxShadow: '0 14px 0 rgba(27,36,64,0.5)' }}>repuestop.cl/vender</div>
      </div>
      <RepuestinApp x={60} y={950} w={430} f={g} habla={habla('rep', g)} medalla e={salta(f, 0, 13, 150)} />
      <div style={{ position: 'absolute', bottom: 286, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.8)' }}>Historia ilustrativa</div>
      <Vineta fuerza={0.45} color="3,12,45" /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- subtítulos con quién habla ---------- */
const QUIEN = { luis: ['Don Luis', '#9A5B3A'], carmen: ['Doña Carmen', MORADO], rep: ['Repuestín', AZ] };
const Subtitulos = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = -1;
  D.grupos.forEach((gr, i) => { if (t >= gr.pal[0][1] - 0.06) k = i; });
  if (k < 0) return null;
  const gr = D.grupos[k], pal = gr.pal;
  if (t > pal[pal.length - 1][2] + 0.45) return null;
  const vis = [];
  pal.forEach((p) => { if (p[0].startsWith('.') && vis.length) vis[vis.length - 1] = [vis[vis.length - 1][0] + p[0], vis[vis.length - 1][1], p[2]]; else vis.push(p); });
  let act = 0;
  vis.forEach((p, i) => { if (t >= p[1] - 0.04) act = i; });
  const e = salta(f, Math.max(0, s(pal[0][1] - 0.06)), 14, 230);
  const [nombre, color] = QUIEN[gr.quien];
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, top: 1390, height: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.88 + 0.12 * e})` }}>
      <div style={{ background: color, color: '#fff', border: `5px solid ${NOCHE}`, borderRadius: 999, fontFamily: F, fontWeight: 800, fontSize: 30, padding: '4px 20px 6px', marginBottom: 8 }}>{nombre}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 8px', fontFamily: F, fontWeight: 800, fontSize: 66, lineHeight: 1.1 }}>
        {vis.map(([p, a], i) => {
          const on = i === act, marca = /^repuestop/i.test(p);
          const txt = marca ? (p.toLowerCase().includes('.cl') ? 'repuestop.cl' : 'RepuesTop') : p.replace(/[.,:]$/, '').toUpperCase();
          return <span key={i} style={{ padding: '4px 16px 8px', borderRadius: 18, color: on ? NOCHE : '#fff', background: on ? AM : 'transparent', WebkitTextStroke: on ? '0' : `14px ${NOCHE}`, paintOrder: 'stroke fill', opacity: t >= a - 0.12 ? 1 : 0.35 }}>{txt}</span>;
        })}
      </div>
    </div>
  );
};

const Cambio = ({ en }) => {
  const f = useCurrentFrame() - s(en);
  if (f < -4 || f > 4) return null;
  return <AbsoluteFill style={{ background: '#0B1024', opacity: 1 - Math.abs(f) / 4.5 }} />;
};

const ESC = [[T4.luis, T4.carmen, EscenaLuis], [T4.carmen, T4.ventas, EscenaCarmen], [T4.ventas, T4.busqueda, EscenaVentas], [T4.busqueda, T4.sumo, EscenaBusqueda],
  [T4.sumo, T4.mes, EscenaSumo], [T4.mes, T4.final, EscenaMes], [T4.final, T4.total, EscenaFinal]];
const ReelV4 = () => {
  useFuente();
  return (
    <AbsoluteFill style={{ background: NOCHE }}>
      {ESC.map(([a, b, C], i) => <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}><C /></Sequence>)}
      {ESC.slice(2).map(([a], i) => <Cambio key={i} en={a} />)}
      <Subtitulos />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="ReelV4" component={ReelV4} width={1080} height={1920} fps={FPS} durationInFrames={s(T4.total)} />);
