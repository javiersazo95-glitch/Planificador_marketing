// Movimiento del capitulo 1, enfoque nuevo (Don Cobra y Repuestin). Parte de los dibujos aprobados (cap1n.jsx):
// solo se mueven boca, parpados, cabeza, manos, objetos y camara. La boca sigue la voz (habla.json).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, delayRender, continueRender, Img, staticFile } from 'remotion';
import { Entrada, Globo, Cartel, CajaAbierta, Boleta, Golpe } from './cap1.jsx';
import { CunadoInclinado, SebaRasca, SebaSentado, LuchoRevisa, CunadoRetrocede } from './perfil.jsx';
import { L } from './personaje.jsx';
import { AutoAndando, Lista, Nube, Plata } from './cap1n.jsx';
import { Repuestin } from './nuevos.jsx';
import HABLA from './habla.json';

const FUENTE = "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif";
const AZ = '#0F4EC2', AM = '#F8C805', ROJO = '#D7263D';

const useFuente = () => {
  const [espera] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,600;0,700;0,800;1,800&family=Patrick+Hand&family=Montserrat:wght@700&display=swap';
    l.onload = () => Promise.all([
      document.fonts.load("400 26px 'Plus Jakarta Sans'"), document.fonts.load("800 60px 'Plus Jakarta Sans'"),
      document.fonts.load("italic 800 60px 'Plus Jakarta Sans'"), document.fonts.load("400 40px 'Patrick Hand'"),
      document.fonts.load("700 40px 'Montserrat'"),
    ]).then(() => continueRender(espera));
    l.onerror = () => continueRender(espera);
    document.head.appendChild(l);
  }, [espera]);
};

const parpadeo = (f, cuando) => {
  for (const a of cuando) { const d = f - a; if (d >= 0 && d < 5) return [0.55, 1, 1, 0.6, 0.2][d]; }
  return 0;
};
const boca = (voz, f, inicio) => {
  const i = f - inicio, v = HABLA[voz];
  return i >= 0 && i < v.length ? v[i] : null;
};
const tramo = (f, x, y) => interpolate(f, x, y, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/* ---------- escena 1 nueva: Don Cobra marca su lista y dice «Esto le va a salir caro.» ---------- */
export const N1 = { total: 118, sello: 5, lista: 6, marcas: [16, 22, 28], total$: 33, nube: 36, globo: 38, voz: 40 };

export const Cap1N1 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 11, stiffness = 160) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const habla = boca('n1_cobra', f, N1.voz);
  const enfasis = habla ?? 0;
  const finVoz = N1.voz + 62;
  const hablando = tramo(f, [N1.voz - 4, N1.voz + 3, finVoz, finVoz + 8], [0, 1, 1, 0]);
  // Don Cobra marca la lista con la mano y despues se gira a hablar, apuntando al motor
  const marcando = tramo(f, [N1.marcas[0] - 4, N1.marcas[0], N1.total$, N1.total$ + 5], [0, 1, 1, 0]);
  const cabeceo = -5 * hablando + 4 * enfasis + 3 * marcando;
  const gesto = [10 * hablando + 8 * Math.sin(f * 0.75) * hablando - 6 * marcando, -14 * hablando + 12 * enfasis + 6 * Math.sin(f * 1.1) * marcando];
  // Seba se rasca; al oir «caro» se congela y baja la cabeza
  const susto = tramo(f, [finVoz - 14, finVoz - 4], [0, 1]);
  const ganas = 1 - 0.85 * susto;
  const rasca = [7 * Math.sin(f * 1.25) * ganas, 9 * Math.sin(f * 1.25 + 0.9) * ganas];
  const respira = (fase) => 1 + 0.005 * Math.sin(f / 9 + fase);
  const zoom = 1 + 0.035 * spring({ frame: f - N1.globo, fps, config: { damping: 16, stiffness: 110 } }) + 0.01 * tramo(f, [0, N1.total], [0, 1]);
  const cartel = rebote(-4, 12, 170);
  const sello = rebote(N1.sello, 12, 220);
  const lista = rebote(N1.lista, 13, 150);
  const marcas = N1.marcas.filter((m) => f >= m).length;
  const total = tramo(f, [N1.total$, N1.total$ + 6], [0, 1]);
  const nube = rebote(N1.nube, 12, 200);
  const globo = rebote(N1.globo, 17, 220);
  // la plata de la nube tiembla un poco (le brillan los ojos)
  const brillo = 1 + 0.04 * Math.sin(f * 0.9) * (f >= N1.nube ? 1 : 0);
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540,720) scale(${zoom}) translate(-540,-720)`}>
          <Entrada />
          <g transform="translate(726,1480)"><AutoAndando capo quieto uid="c1" /></g>
          <g transform={`translate(868,1500) scale(-1,${respira(0)})`}>
            <CunadoInclinado uid="n1" estafa expresion="picaro" habla={habla} cierre={parpadeo(f, [24, 92])} cabeceo={cabeceo} gesto={gesto} />
          </g>
          <g transform={`translate(208,1850) scale(1,${respira(2.4)})`}>
            <SebaRasca uid="n1" cierre={parpadeo(f, [30, 72])} cabeceo={-5 * susto} rasca={rasca} />
          </g>
          {f >= N1.lista ? (
            <g transform={`translate(600,${1400 + 560 * (1 - lista)}) rotate(${4 * (1 - lista)} 220 520)`}><Lista marcas={marcas} total={total} /></g>
          ) : null}
          {f >= N1.nube ? (
            <g transform={`translate(250,615) scale(${nube}) translate(-250,-615)`}>
              <Nube x={60} y={520} w={380} h={190} hacia={[470, 820]}>
                <g transform={`translate(230,640) scale(${brillo}) translate(-230,-640)`}><Plata x={230} y={640} s={0.95} /></g>
                <text x={360} y={600} fontFamily={FUENTE} fontWeight={800} fontSize={64} fill={ROJO} transform="rotate(12 360 600)">!!</text>
              </Nube>
            </g>
          ) : null}
          {f >= N1.globo ? (
            <g transform={`translate(700,770) scale(${globo}) translate(-700,-770)`}>
              <Globo x={480} y={510} w={560} h={130} cola={[700, 640, 770]} letra={50}>Esto le va a salir caro.</Globo>
            </g>
          ) : null}
        </g>
      </svg>
      <AbsoluteFill style={{ transform: `scale(${0.9 + 0.1 * cartel})`, transformOrigin: '540px 330px' }}>
        <Cartel>Tercera visita al mecánico<br />y <span style={{ color: AZ, fontStyle: 'italic' }}>el auto sigue igual.</span></Cartel>
      </AbsoluteFill>
      {f >= N1.sello ? (
        <div style={{ position: 'absolute', left: 108, top: 170, background: AM, border: `7px solid ${L}`, padding: '6px 24px', fontSize: 38, fontWeight: 800, transform: `rotate(-3deg) scale(${2 - sello})`, opacity: Math.min(1, (f - N1.sello) / 3), boxShadow: `7px 7px 0 ${L}` }}>CAPÍTULO 1</div>
      ) : null}
      <div style={{ position: 'absolute', right: 90, top: 450, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};

/* ---------- escena 2 nueva: «Bateria, bujias, filtro... y nada» / Seba: (suspiro) «Ya cambie... tres» ---------- */
// igual a la escena 2 aprobada; Don Cobra (delantal, cara de picaro) sigue en el motor al fondo
export const N2 = { total: 126, palabras: [4, 14, 24, 35], voz: 30, tres: 71 };

export const Cap1N2 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const t = (en, a) => tramo(f, en, a);
  const habla = boca('n2_seba', f, N2.voz);
  const T = N2.voz + N2.tres; // cuadro en que dice «tres»
  const fin = N2.voz + HABLA.n2_seba.length;
  // Seba: suspira cabizbajo, levanta la mano en «tres» y termina hundido
  const alza = f < T - 5 ? 0 : spring({ frame: f - (T - 5), fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const dedos = [0, 1, 2].map((i) => t([T - 3 + i * 2, T + 1 + i * 2], [0.12, 1]));
  const suspiro = t([N2.voz + 2, N2.voz + 9, N2.voz + 17, N2.voz + 24], [0, 1, 1, 0]);
  const cabeceo = t([N2.voz - 6, N2.voz + 4, T - 5, T + 2, fin + 2, fin + 14], [0, 8, 8, -3, -3, 9]) + 3 * (habla ?? 0) + 4 * suspiro;
  const hunde = 3 * Math.sin(f / 10) + t([fin + 2, fin + 14], [0, 14]) - 8 * suspiro;
  const cierre = Math.max(parpadeo(f, [12, 50]), 0.7 * suspiro, t([fin + 2, fin + 6, fin + 16, fin + 20], [0, 1, 1, 0]));
  const salto = (desde) => {
    const d = f - desde;
    if (d >= 0 && d < 8) return { y: -64 * Math.sin((d / 8) * Math.PI), a: 0 };
    if (d >= 8 && d < 15) return { y: 0, a: 0.13 * Math.sin(((d - 8) / 7) * Math.PI) };
    return { y: 0, a: 0 };
  };
  const Salta = ({ x, y, cuando, children }) => {
    const s = salto(cuando);
    return <g transform={`translate(${x},${y + s.y}) scale(${1 + s.a},${1 - s.a}) translate(${-x},${-y})`}>{children}</g>;
  };
  const boleta = (x, y, desde, fase) => {
    const p = t([desde, desde + 28], [0, 1]);
    return { x: x + 46 * Math.sin(p * Math.PI * 3 + fase) * (1 - p), y: y - 470 * (1 - p), giro: 34 * Math.sin(p * Math.PI * 4 + fase) * (1 - p) };
  };
  const b1 = boleta(640, 1650, 2, 0), b2 = boleta(575, 1868, 10, 2);
  const zoom = 1 + 0.02 * t([0, N2.total], [0, 1]) + 0.025 * spring({ frame: f - T, fps, config: { damping: 15, stiffness: 150 } });
  const golpe = f >= N2.palabras[3] && f < N2.palabras[3] + 8 ? 9 * Math.sin((f - N2.palabras[3]) * 2.4) * (1 - (f - N2.palabras[3]) / 8) : 0;
  const globoEn = N2.voz + 18;
  const globo = rebote(globoEn, 17, 220);
  const palabra = (i, texto) => {
    const p = rebote(N2.palabras[i], 13, 220);
    return <span style={{ display: 'inline-block', opacity: f >= N2.palabras[i] ? 1 : 0, transform: `scale(${i === 3 ? 1.9 - 0.9 * p : 0.6 + 0.4 * p})` }}>{texto}</span>;
  };
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${900 + golpe},1350) scale(${zoom}) translate(-900,-1350)`}>
          <Entrada />
          <g transform="translate(784,1420) scale(0.8)"><AutoAndando capo quieto uid="c2" /></g>
          <g transform="translate(898,1436) scale(-0.8,0.8)">
            <CunadoInclinado uid="n2" estafa expresion="picaro" cierre={parpadeo(f, [40, 104])} cabeceo={3 * Math.sin(f / 8)} gesto={[9 * Math.sin(f * 0.42), 7 * Math.sin(f * 0.42 + 1.3)]} />
          </g>
          <Salta x={900} y={1622} cuando={N2.palabras[2]}><CajaAbierta x={900} y={1622} n={3} tipo="filtro" s={0.95} rot={3} /></Salta>
          <g transform="translate(330,1832) scale(1.42)"><SebaSentado uid="n2" habla={suspiro > 0.05 ? null : habla} cierre={cierre} cabeceo={cabeceo} hunde={hunde} alza={alza} dedos={dedos} /></g>
          <Boleta x={b1.x} y={b1.y} rot={-24 + b1.giro} s={0.9} /><Boleta x={b2.x} y={b2.y} rot={72 + b2.giro} />
          <Salta x={750} y={1852} cuando={N2.palabras[0]}><CajaAbierta x={750} y={1852} n={1} tipo="bateria" s={1.04} rot={-3} /></Salta>
          <Salta x={944} y={1874} cuando={N2.palabras[1]}><CajaAbierta x={944} y={1874} n={2} tipo="bujias" s={1.0} rot={4} /></Salta>
          {f >= globoEn ? (
            <g transform={`translate(340,720) scale(${globo}) translate(-340,-720)`}>
              <Globo x={90} y={490} w={600} h={140} cola={[300, 340, 720]}><tspan>Ya cambié… </tspan><tspan opacity={f >= T ? 1 : 0}>tres.</tspan></Globo>
            </g>
          ) : null}
        </g>
      </svg>
      <Cartel top={200}>{palabra(0, 'Batería,')} {palabra(1, 'bujías,')} {palabra(2, 'filtro…')}<br /><span style={{ color: AZ, fontStyle: 'italic' }}>{palabra(3, 'y nada.')}</span></Cartel>
      <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};

/* ---------- escena 3 nueva: Repuestin llega volando y le muestra Fallas a Seba ---------- */
// voz a: «No tienes por que aguantar a un mecanico que te cobra de mas.» / voz b: «Cuenta tu falla en RepuesTop.»
export const N3 = { total: 186, llega: 0, pantalla: 16, vozA: 20, lineasA: [0, 34, 64], vozB: 118, marca: 26, chips: [150, 156, 162] };

const ChipN = ({ children, p }) => (
  <div style={{ background: '#fff', border: `6px solid ${L}`, borderRadius: 999, padding: '3px 14px', fontSize: 27, fontWeight: 800, boxShadow: `5px 5px 0 ${L}`, whiteSpace: 'nowrap', opacity: p > 0 ? 1 : 0, transform: `scale(${0.4 + 0.6 * p})` }}>
    <span style={{ color: '#1E9E5A' }}>✓</span> {children}
  </div>
);

export const Cap1N3 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const t = (en, a) => tramo(f, en, a);
  const hablaA = boca('n3_repuestin_a', f, N3.vozA);
  const hablaB = boca('n3_repuestin_b', f, N3.vozB);
  const habla = hablaA ?? hablaB;
  // Repuestin entra volando desde la izquierda, frena y queda flotando; la capa flamea
  const entra = spring({ frame: f - N3.llega, fps, config: { damping: 15, stiffness: 90, mass: 0.9 } });
  const x = 280 - 760 * (1 - entra);
  const flota = 12 * Math.sin(f / 9);
  const inclina = -6 - 10 * (1 - entra) + 2 * (habla ?? 0);
  const vuelo = 1 + 0.35 * Math.sin(f / 4) + 0.6 * (1 - entra);
  const lineasVel = t([0, 6, 18, 26], [0, 1, 1, 0]);
  // Seba: se rasca preocupado, ve llegar a Repuestin y se sorprende (brinco)
  const ve = 10;
  const sorprendido = f >= ve;
  const brinco = f >= ve && f < ve + 10 ? -26 * Math.sin(((f - ve) / 10) * Math.PI) : 0;
  const ganas = t([ve - 3, ve + 1], [1, 0]);
  const rasca = [7 * Math.sin(f * 1.25) * ganas, 9 * Math.sin(f * 1.25 + 0.9) * ganas];
  const asiente = N3.vozB + N3.marca;
  const cabezaSeba = t([ve, ve + 8, asiente, asiente + 8, asiente + 16], [0, -4, -4, 5, 2]);
  const respira = (fase) => 1 + 0.005 * Math.sin(f / 9 + fase);
  const zoom = 1 + 0.028 * t([0, N3.total], [0, 1]);
  const globoA = rebote(N3.vozA - 3, 17, 220);
  const cambio = rebote(N3.vozB - 2, 14, 240);
  const panel = spring({ frame: f - N3.pantalla, fps, config: { damping: 19, stiffness: 130, mass: 0.8 } });
  const direccion = rebote(asiente, 11, 200);
  const linea = (en, texto) => <tspan opacity={t([en - 1, en + 4], [0, 1])}>{texto}</tspan>;
  const [la, lb, lc] = N3.lineasA.map((d) => N3.vozA + d);
  const enA = f < N3.vozB - 2;
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540,1300) scale(${zoom}) translate(-540,-1300)`}>
          <Entrada />
          <g opacity={lineasVel}>
            {[[10, 1250, 120], [0, 1360, 150], [20, 1470, 110]].map(([lx, ly, w], i) => <path key={i} d={`M${lx + x - 280} ${ly} L${lx + x - 280 + w} ${ly}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" />)}
          </g>
          <ellipse cx={x + 20} cy={1862} rx={150 - 0.6 * flota} ry={18} fill={L} opacity={0.14 * entra} />
          <g transform={`translate(${x},${1730 + flota}) rotate(${inclina}) scale(0.84)`}>
            <Repuestin uid="n3" pose="celular" capa="izq" vuelo={vuelo} sombra={false} habla={habla} />
          </g>
          <g transform={`translate(868,${1850 + brinco}) scale(-0.95,${0.95 * respira(1.7)})`}>
            <SebaRasca expresion={sorprendido ? 'sorpresa' : 'preocupado'} uid="n3" cierre={parpadeo(f, [6, 80, 150])} cabeceo={cabezaSeba} rasca={rasca} />
          </g>
          {f >= N3.vozA - 3 ? (
            enA ? (
              <g transform={`translate(520,1112) scale(${globoA}) translate(-520,-1112)`}>
                <Globo x={420} y={790} w={620} h={210} letra={44} cola={[520, 344, 1112]} lineas={[
                  linea(la, 'No tienes por qué aguantar'), linea(lb, 'a un mecánico que'), linea(lc, 'te cobra de más.'),
                ]} />
              </g>
            ) : (
              <g transform={`translate(520,1112) scale(${0.85 + 0.15 * cambio}) translate(-520,-1112)`}>
                <Globo x={420} y={790} w={620} h={210} letra={50} cola={[520, 344, 1112]} lineas={['Cuenta tu falla', 'en RepuesTop.']} />
              </g>
            )
          ) : null}
        </g>
      </svg>
      {/* la pantalla real de Fallas sale del celular de Repuestin y se agranda */}
      {f >= N3.pantalla ? (
        <AbsoluteFill style={{ transformOrigin: '500px 1290px', transform: `scale(${panel}) rotate(${(1 - panel) * 14}deg)` }}>
          <div style={{ position: 'absolute', left: 70, top: 160, width: 920, border: `10px solid ${L}`, borderRadius: 42, overflow: 'hidden', background: '#fff', boxShadow: `12px 12px 0 ${L}`, lineHeight: 0 }}>
            <Img src={staticFile('comic/fallas_arriba.png')} style={{ width: 920, display: 'block' }} />
          </div>
        </AbsoluteFill>
      ) : null}
      {f >= asiente ? (
        <div style={{ position: 'absolute', left: 110, top: 628, background: AM, border: `7px solid ${L}`, padding: '4px 24px', fontSize: 36, fontWeight: 800, transform: `rotate(-2deg) scale(${direccion})`, boxShadow: `7px 7px 0 ${L}` }}>repuestop.cl/fallas</div>
      ) : null}
      <div style={{ position: 'absolute', left: 60, top: 712, width: 960, display: 'flex', justifyContent: 'center', gap: 10 }}>
        <ChipN p={f >= N3.chips[0] ? rebote(N3.chips[0], 11, 220) : 0}>Talleres acreditados</ChipN>
        <ChipN p={f >= N3.chips[1] ? rebote(N3.chips[1], 11, 220) : 0}>Con opiniones</ChipN>
        <ChipN p={f >= N3.chips[2] ? rebote(N3.chips[2], 11, 220) : 0}>Agendas tu hora</ChipN>
      </div>
      <div style={{ position: 'absolute', right: 70, top: 96, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};

/* ---------- escena 7 nueva: llega Don Lucho (taller acreditado); Don Cobra retrocede y bota las cajas, sin hablar ---------- */
export const N7 = { total: 112, lucho: 12, choque: 52 };
const VUELO_N = [
  { n: 3, tipo: 'filtro', s: 0.78, pila: [978, 1464, 0], aire: [968, 1352, 34], piso: [950, 1862, 13] },
  { n: 2, tipo: 'bujias', s: 0.76, pila: [990, 1606, -2], aire: [992, 1540, -38], piso: [770, 1866, -15] },
  { n: 1, tipo: 'bateria', s: 0.86, pila: [968, 1760, 0], aire: [952, 1758, 13], piso: [968, 1722, 7] },
];

export const Cap1N7 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const t = (en, a) => tramo(f, en, a);
  const B = N7.choque;
  const hablaL = boca('v7l', f, N7.lucho);
  const finL = N7.lucho + HABLA.v7l.length;
  const trabaja = t([N7.lucho - 2, N7.lucho + 4, finL - 4, finL + 6], [1, 0.25, 0.25, 1]);
  const matraca = 8 * Math.max(0, Math.sin(f * 0.55)) * trabaja;
  const cabezaL = t([N7.lucho - 4, N7.lucho + 4, finL, finL + 10, finL + 15, finL + 25], [0, -5, -5, 0, 0, -6]) + 3 * (hablaL ?? 0);
  // Don Cobra: picaro hasta que habla Don Lucho; se pone nervioso, retrocede, bota las cajas y se encoge
  const nervioso = f >= N7.lucho + 18;
  const paso = t([B - 14, B], [0, 1]);
  const xC = 690 + 58 * paso;
  const saltoC = f >= B - 14 && f < B ? -22 * Math.sin(((f - B + 14) / 14) * Math.PI) : 0;
  const alza = f < B - 4 ? 0.86 + 0.03 * Math.sin(f / 7) : 0.86 + 0.14 * rebote(B - 4, 10, 170);
  const encoge = f >= B + 20 ? 3 * Math.sin((f - B - 20) / 4) : 0;
  const caja = (c) => {
    const sube = t([B, B + 11], [0, 1]), s1 = 1 - (1 - sube) ** 2;
    const cae = t([B + 26, B + 44], [0, 1]) ** 2;
    return [0, 1, 2].map((i) => {
      const medio = c.pila[i] + (c.aire[i] - c.pila[i]) * s1;
      const flota = i === 1 && c.n !== 1 ? -14 * t([B + 11, B + 20, B + 26], [0, 1, 0.6]) : 0;
      return medio + (c.piso[i] - c.aire[i]) * cae + flota * (1 - cae);
    });
  };
  const delante = f >= B + 34;
  const cajas = (adelante) => VUELO_N.filter((c) => (delante && c.n !== 1) === adelante).map((c) => { const [x, y, giro] = caja(c); return <CajaAbierta key={c.n} x={x} y={y} n={c.n} tipo={c.tipo} s={c.s} rot={giro} />; });
  const zoom = 1 + 0.015 * t([0, N7.total], [0, 1]) + 0.025 * spring({ frame: f - B, fps, config: { damping: 16, stiffness: 120 } });
  const golpeCam = f >= B && f < B + 9 ? 11 * Math.sin((f - B) * 2.5) * (1 - (f - B) / 9) : 0;
  const estrella = f >= B ? rebote(B, 9, 220) * t([B + 18, B + 26], [1, 0]) : 0;
  const globoL = rebote(N7.lucho - 3, 17, 220);
  const cartel = rebote(-4, 12, 170);
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${620 + golpeCam},1100) scale(${zoom}) translate(-620,-1100)`}>
          <Entrada />
          <g transform="translate(330,1632) scale(0.9)"><AutoAndando capo quieto uid="c7" /></g>
          <g transform="translate(452,1652) scale(-0.9,0.9)">
            <LuchoRevisa uid="n7" habla={hablaL} cierre={parpadeo(f, [6, 58, 100])} cabeceo={cabezaL} matraca={matraca} />
          </g>
          {cajas(false)}
          <g transform={`translate(${xC},${1732 + saltoC}) scale(-0.94,0.94)`}>
            <CunadoRetrocede uid="n7" estafa expresion={nervioso ? 'preocupado' : 'picaro'} cierre={parpadeo(f, [18, 96])} cabeceo={encoge} alza={alza} />
          </g>
          {cajas(true)}
          {estrella > 0.02 ? (
            <g opacity={Math.min(1, estrella)}>
              <Golpe x={924} y={1422} s={0.7 * estrella} />
              <path d="M930 1196 q46 -20 94 2 M960 1166 q30 -10 56 2" fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" />
            </g>
          ) : null}
          {f >= N7.lucho - 3 ? (
            <g transform={`translate(240,950) scale(${globoL}) translate(-240,-950)`}>
              <Globo x={60} y={520} w={600} h={190} letra={52} cola={[240, 222, 950]} lineas={['Vamos a revisarlo', 'con calma.']} />
            </g>
          ) : null}
        </g>
      </svg>
      <AbsoluteFill style={{ transform: `scale(${0.9 + 0.1 * cartel})`, transformOrigin: '540px 290px' }}>
        <Cartel top={200}>Llega Don Lucho,<br /><span style={{ color: AZ, fontStyle: 'italic' }}>de un taller acreditado.</span></Cartel>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};

/* ---------- escena 8 nueva: Seba enciende el auto y se va; Repuestin cierra: «Con RepuesTop, encuentra talleres acreditados.»
   y (11-dic) «Compara, elige con confianza y no pagues de mas.» ---------- */
export const N8 = { total: 222, repuestin: 6, globo: 18, voz: 20, sale: 106, voz2: 118 };

export const Cap1N8 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const t = (en, a) => tramo(f, en, a);
  const habla = boca('n8_repuestin', f, N8.voz) ?? boca('n8_repuestin_b', f, N8.voz2);
  // el auto arranca (tiembla), anda en su lugar con las ruedas girando y al final sale por la derecha
  const arranque = f < 10 ? 5 * Math.sin(f * 3.1) * (1 - f / 10) : 0;
  const traqueteo = 4 * Math.abs(Math.sin(f * 0.9));
  const sale = t([N8.sale, N8.sale + 22], [0, 1]) ** 2;
  const xAuto = 1062 + 1400 * sale;
  const giro = f * 26;
  // Repuestin aparece con el pulgar arriba; la capa flamea y asiente al hablar
  const aparece = rebote(N8.repuestin, 11, 170);
  const vuelo = 0.25 * Math.sin(f / 5) + 0.15;
  const brinca = (en) => (f >= en && f < en + 12 ? -30 * Math.sin(((f - en) / 12) * Math.PI) : 0);
  const salto = brinca(N8.repuestin) + brinca(N8.voz2 - 2);
  const globo = rebote(N8.globo, 17, 220);
  const cambio = rebote(N8.voz2 - 2, 14, 240);
  const cartel = rebote(-4, 12, 170);
  const zoom = 1 + 0.02 * t([0, N8.total], [0, 1]);
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540,1500) scale(${zoom}) translate(-540,-1500)`}>
          <Entrada />
          <g transform={`translate(${xAuto + arranque},${1450 - traqueteo}) scale(0.64)`}><AutoAndando uid="n8" giro={giro} /></g>
          {f >= N8.repuestin ? (
            <g transform={`translate(170,${1890 + salto}) scale(${0.6 * (0.7 + 0.3 * aparece)})`}>
              <Repuestin uid="n8" habla={habla} vuelo={vuelo} />
            </g>
          ) : null}
          {f >= N8.globo && f < N8.voz2 - 2 ? (
            <g transform={`translate(200,1318) scale(${globo}) translate(-200,-1318)`}>
              <Globo x={26} y={880} w={680} h={190} letra={44} cola={[200, 196, 1318]} lineas={['Con RepuesTop, encuentra', 'talleres acreditados.']} />
            </g>
          ) : null}
          {f >= N8.voz2 - 2 ? (
            <g transform={`translate(200,1318) scale(${0.85 + 0.15 * cambio}) translate(-200,-1318)`}>
              <Globo x={26} y={880} w={680} h={190} letra={41} cola={[200, 196, 1318]} lineas={['Compara, elige con confianza', 'y no pagues de más.']} />
            </g>
          ) : null}
        </g>
      </svg>
      <AbsoluteFill style={{ transform: `scale(${0.9 + 0.1 * cartel})`, transformOrigin: '540px 290px' }}>
        <Cartel top={200}>Seba ya anda<br /><span style={{ color: AZ, fontStyle: 'italic' }}>tranquilo.</span></Cartel>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};
