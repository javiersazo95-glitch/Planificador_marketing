// PRUEBA corta (17-dic) para aprobar: lápiz de Carmen, Repuestín original, voz chilena, vistas reales y clientes de todo Chile.
import React from 'react';
import { AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, Easing, registerRoot, Composition } from 'remotion';
import { L, G } from './comic/personaje.jsx';
import { Carmen, Calle, Pildora, Puerta2, Subtitulos, useFuente, salta, tr } from './reel_puerta.jsx';
import { RepuestinApp } from './repuestin_app.jsx';
import DATOS from './prueba_datos.json';
import CHILE from './chile.json';

const FPS = 30, s = (x) => Math.round(x * FPS);
const AZ = '#0F4EC2', NOCHE = '#1B2440', AM = '#F8C805', VERDE = '#1FA463';
const F = "'Plus Jakarta Sans',Arial,sans-serif";
const S = { stroke: L, strokeWidth: G, strokeLinejoin: 'round', strokeLinecap: 'round' };
export const TR = { vistas: 4.05, chile: 6.5, total: 10.6 };
const boca = (g) => DATOS.habla[g] ?? null;

const Noche = () => {
  const f = useCurrentFrame();
  const z = tr(f, s(3.45), s(4.05), 0, 1, Easing.in(Easing.cubic));   // la cámara entra por la puerta
  const cam = [1120 + 110 * z, 985 + 60 * z, 1.75 + 3.4 * z];
  return (
    <AbsoluteFill>
      <Calle f={f} cam={cam} noche={1} cortL={1} cortC={1} puerta={{ abre: 1, luz: 0.9 + 0.1 * Math.sin(f / 6) }}
        encima={<g transform="translate(965,1300) scale(0.5)"><Carmen expresion="feliz" pose="senala" uid="pr" mirada={[0.6, 0]} /></g>} />
      <Pildora top={262} e={salta(f, 2) * (1 - z)} size={62} color="#fff">🕙 22:00</Pildora>
      <RepuestinApp x={745} y={1108} w={285} f={f} habla={boca(f)} medalla e={salta(f, 6, 12, 140) * (1 - z)} />
      <AbsoluteFill style={{ background: '#fff', opacity: tr(f, s(3.85), s(4.05)) }} />
    </AbsoluteFill>
  );
};

const VISTAS = [['busqueda.png', 'Te encuentran', 560, 330, 900], ['panel.png', 'Tu inventario', 616, 274, 900], ['cotizacion.png', 'Tus cotizaciones', 584, 208, 900]];
const Vistas = () => {
  const f = useCurrentFrame(), g = f + s(TR.vistas);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#EAF1FF 0%,#EAF1FF 46%,#0F4EC2 46.2%,#0B3C98 100%)' }}>
      {VISTAS.map(([src, tit, w, h, an], i) => {
        const e = salta(f, 3 + i * 17, 13, 150), atras = [0, 1, 2].slice(i + 1).reduce((a, j) => a + salta(f, 3 + j * 17, 14, 130), 0);
        if (e <= 0) return null;
        const alto = (an * h) / w;
        return (
          <div key={src} style={{ position: 'absolute', left: (1080 - an) / 2 - 8, top: 250 + i * 118, transform: `translateY(${(1 - e) * 500}px) scale(${1 - atras * 0.045}) rotate(${[-1.2, 1, -0.6][i]}deg)`, transformOrigin: '50% 0' }}>
            <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 34, overflow: 'hidden', boxShadow: '0 18px 40px rgba(11,20,54,0.35)' }}>
              <div style={{ background: i === 1 ? AM : AZ, color: i === 1 ? NOCHE : '#fff', borderBottom: `8px solid ${L}`, fontFamily: F, fontWeight: 800, fontSize: 52, padding: '12px 32px 16px' }}>{tit}</div>
              <Img src={staticFile(`vistas/${src}`)} style={{ width: an, height: alto, display: 'block' }} />
            </div>
          </div>
        );
      })}
      <RepuestinApp x={300} y={930} w={460} f={g} habla={boca(g)} e={salta(f, 2, 13, 140)} medalla />
    </AbsoluteFill>
  );
};

const MX = 420, MY = 225, MK = 1.12;
const C = Object.fromEntries(Object.entries(CHILE.ciudades).map(([k, [x, y]]) => [k, [MX + x * MK, MY + y * MK]]));
const ORDEN = [['Santiago', 6.75], ['Antofagasta', 6.95], ['Temuco', 7.15], ['La Serena', 7.35], ['Puerto Montt', 7.55], ['Coyhaique', 7.8], ['Arica', 8.6], ['Punta Arenas', 9.2]];
const Cliente = ({ x, y, e, color }) => (
  <g transform={`translate(${x},${y}) scale(${e})`}>
    <path d="M0 0 C-14 -22 -34 -34 -34 -62 A34 34 0 1 1 34 -62 C34 -34 14 -22 0 0 Z" fill={color} {...S} strokeWidth={6} />
    <circle cx={0} cy={-70} r={10} fill="#fff" /><path d="M-18 -44 Q0 -66 18 -44 Z" fill="#fff" />
  </g>
);
const Chile = () => {
  const f = useCurrentFrame(), g = f + s(TR.chile), t = (x) => s(x - TR.chile);
  const D = [905, 1010];                                    // umbral de la puerta de Carmen
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C5BD6" /><stop offset="1" stopColor="#0B3C98" /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#mar)" />
        {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${((i * 211 + f) % 1200) - 60} ${140 + i * 78} q14 -12 28 0 q14 12 28 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.14} strokeLinecap="round" />)}
        <g transform={`translate(${MX},${MY}) scale(${MK})`}><path d={CHILE.d} fill="#0A2E78" stroke="#0A2E78" strokeWidth={16} strokeLinejoin="round" transform="translate(7,10)" opacity={0.6} /><path d={CHILE.d} fill="#fff" stroke={L} strokeWidth={10} strokeLinejoin="round" /><path d={CHILE.d} fill="#FFF6CF" stroke="#FFF6CF" strokeWidth={1.5} strokeLinejoin="round" /></g>
        {/* viajes de los clientes hasta la puerta */}
        {ORDEN.map(([c, seg], i) => {
          const [x, y] = C[c], p = tr(f, t(seg + 0.1), t(seg + 0.65));
          const q = [Math.max(x, D[0]) - 40, Math.min(y, D[1]) - 90 + (y > D[1] ? 260 : 0)];
          const pt = (u) => [(1 - u) ** 2 * x + 2 * (1 - u) * u * q[0] + u * u * D[0], (1 - u) ** 2 * y + 2 * (1 - u) * u * q[1] + u * u * (D[1] - 150)];
          const va = ((f - t(seg + 0.65)) / 26) % 1, b = va > 0 ? pt(va) : null;
          return p > 0 ? <g key={c}><path d={`M${x} ${y} Q${q[0]} ${q[1]} ${D[0]} ${D[1] - 150}`} fill="none" stroke={AM} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={0.9} />{b ? <circle cx={b[0]} cy={b[1]} r={11} fill="#fff" stroke={L} strokeWidth={4} /> : null}</g> : null;
        })}
        <g transform={`translate(${D[0]},${D[1] + 80}) scale(${0.78 * salta(f, 2, 12, 150)})`}><Puerta2 abre={1} luz={0.8} uid="chi" cartel="Carmen" /></g>
        {ORDEN.map(([c, seg], i) => <Cliente key={c} x={C[c][0]} y={C[c][1]} e={0.92 * salta(f, t(seg), 9, 220)} color={[AZ, VERDE, '#E5483A', '#7B4FA3'][i % 4]} />)}
        {ORDEN.map(([c, seg]) => {
          const e = salta(f, t(seg), 12, 200), fin = c === 'Arica' || c === 'Punta Arenas';
          const w = c.length * (fin ? 23 : 17) + 36, der = c === 'Punta Arenas';
          return <g key={c} transform={`translate(${C[c][0] + (der ? 54 + w : -54)},${C[c][1] - 46}) scale(${e})`}><rect x={-w} y={-28} width={w} height={54} rx={27} fill={fin ? AM : '#fff'} {...S} strokeWidth={5} /><text x={-w / 2} y={fin ? 11 : 10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={fin ? 38 : 29} fill={NOCHE}>{c}</text></g>;
        })}
      </svg>
      <Pildora top={250} left={650} right={10} e={salta(f, t(6.9))} size={44} rot={2}>Clientes nuevos</Pildora>
      <RepuestinApp x={36} y={1030} w={330} f={g} habla={boca(g)} medalla e={salta(f, 1, 13, 150)} />
      <div style={{ position: 'absolute', top: 1612, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,0.85)' }}>Envío a regiones: se paga al recibir</div>
    </AbsoluteFill>
  );
};

const Prueba = () => {
  useFuente();
  return (
    <AbsoluteFill style={{ background: NOCHE }}>
      <Sequence durationInFrames={s(TR.vistas)}><Noche /></Sequence>
      <Sequence from={s(TR.vistas)} durationInFrames={s(TR.chile) - s(TR.vistas)}><Vistas /></Sequence>
      <Sequence from={s(TR.chile)}><Chile /></Sequence>
      <Subtitulos grupos={DATOS.grupos} />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="PruebaPuerta" component={Prueba} width={1080} height={1920} fps={FPS} durationInFrames={s(TR.total)} />);
