// Movimiento del capitulo 1, enfoque nuevo (Don Cobra y Repuestin). Parte de los dibujos aprobados (cap1n.jsx):
// solo se mueven boca, parpados, cabeza, manos, objetos y camara. La boca sigue la voz (habla.json).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, delayRender, continueRender } from 'remotion';
import { Entrada, Globo, Cartel } from './cap1.jsx';
import { CunadoInclinado, SebaRasca } from './perfil.jsx';
import { L } from './personaje.jsx';
import { AutoAndando, Lista, Nube, Plata } from './cap1n.jsx';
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
