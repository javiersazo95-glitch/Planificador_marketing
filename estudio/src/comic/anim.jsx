// Movimiento del capitulo 1, escena por escena. Parte de los dibujos aprobados (cap1.jsx / perfil.jsx):
// solo se mueven boca, parpados, cabeza, manos, objetos y camara. La boca sigue la voz (habla.json).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, delayRender, continueRender } from 'remotion';
import { Entrada, AutoCapo, Caja, Globo, Cartel } from './cap1.jsx';
import { CunadoInclinado, SebaRasca } from './perfil.jsx';
import { L } from './personaje.jsx';
import HABLA from './habla.json';

const FUENTE = "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif";
const AZ = '#0F4EC2', AM = '#F8C805';

const useFuente = () => {
  const [espera] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,600;0,700;0,800;1,800&display=swap';
    l.onload = () => Promise.all([document.fonts.load("800 60px 'Plus Jakarta Sans'"), document.fonts.load("italic 800 60px 'Plus Jakarta Sans'")]).then(() => continueRender(espera));
    l.onerror = () => continueRender(espera);
    document.head.appendChild(l);
  }, [espera]);
};

/* parpadeo: se cierra y abre en 5 cuadros a partir de cada cuadro de la lista */
const parpadeo = (f, cuando) => {
  for (const a of cuando) { const d = f - a; if (d >= 0 && d < 5) return [0.55, 1, 1, 0.6, 0.2][d]; }
  return 0;
};
/* apertura de boca segun la voz; null = fuera de la frase (boca de la expresion aprobada) */
const boca = (voz, f, inicio) => {
  const i = f - inicio, v = HABLA[voz];
  return i >= 0 && i < v.length ? v[i] : null;
};

/* ---------- escena 1: «Tres repuestos comprados y el auto sigue igual» ---------- */
export const E1 = { total: 105, voz: 39, cajas: [8, 14, 20], sello: 5, globo: 36 };

export const Cap1E1 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 11, stiffness = 160) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const habla = boca('v1', f, E1.voz);
  const enfasis = habla ?? 0;
  const hablando = interpolate(f, [E1.voz - 4, E1.voz + 3, E1.voz + 34, E1.voz + 42], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // el cunado asiente y apunta al motor mientras habla
  const cabeceo = -5 * hablando + 4 * enfasis;
  const gesto = [10 * hablando + 8 * Math.sin(f * 0.75) * hablando, -14 * hablando + 12 * enfasis];
  // Seba se rasca; deja de hacerlo al escuchar y ladea la cabeza
  const ganas = interpolate(f, [E1.voz - 3, E1.voz + 4, E1.voz + 38, E1.voz + 48], [1, 0.15, 0.15, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rasca = [7 * Math.sin(f * 1.25) * ganas, 9 * Math.sin(f * 1.25 + 0.9) * ganas];
  const duda = interpolate(f, [E1.voz + 34, E1.voz + 44], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const respira = (fase) => 1 + 0.005 * Math.sin(f / 9 + fase);
  const zoom = 1 + 0.035 * spring({ frame: f - E1.globo, fps, config: { damping: 16, stiffness: 110 } }) + 0.01 * interpolate(f, [0, E1.total], [0, 1]);
  const globo = rebote(E1.globo, 17, 220);
  const cartel = rebote(-4, 12, 170);
  const sello = rebote(E1.sello, 12, 220);
  const cajas = [[568, 1734, -2], [722, 1738, 3], [646, 1643, -5]];
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540,720) scale(${zoom}) translate(-540,-720)`}>
          <Entrada />
          <g transform="translate(726,1480)"><AutoCapo /></g>
          <g transform={`translate(868,1500) scale(-1,${respira(0)})`}>
            <CunadoInclinado uid="e1" habla={habla} cierre={parpadeo(f, [22, 84])} cabeceo={cabeceo} gesto={gesto} />
          </g>
          <ellipse cx={642} cy={1738} rx={190} ry={22} fill={L} opacity={0.18 * Math.min(1, rebote(E1.cajas[0]))} />
          {cajas.map(([x, y, rot], i) => {
            const d = f - E1.cajas[i];
            if (d < 0) return null;
            const cae = interpolate(d, [0, 6], [-520, 0], { extrapolateRight: 'clamp', easing: (t) => t * t });
            const aplasta = d >= 6 && d < 14 ? 0.14 * Math.sin(((d - 6) / 8) * Math.PI) : 0;
            return (
              <g key={i} transform={`translate(${x},${y + cae}) scale(${1 + aplasta},${1 - aplasta}) translate(${-x},${-y})`}>
                <Caja x={x} y={y} rot={rot + (d < 6 ? (6 - d) * 3 : 0)} n={i + 1} />
              </g>
            );
          })}
          <g transform={`translate(208,1850) scale(1,${respira(2.4)})`}>
            <SebaRasca uid="e1" cierre={parpadeo(f, [29, 70, 93])} cabeceo={-5 * duda} rasca={rasca} />
          </g>
          {f >= E1.globo ? (
            <g transform={`translate(655,766) scale(${globo}) translate(-655,-766)`}>
              <Globo x={376} y={505} w={640} h={130} letra={52} cola={[655, 606, 766]}>Eso es el alternador.</Globo>
            </g>
          ) : null}
        </g>
      </svg>
      <AbsoluteFill style={{ transform: `scale(${0.9 + 0.1 * cartel})`, transformOrigin: '540px 330px' }}>
        <Cartel>Tres repuestos comprados<br />y <span style={{ color: AZ, fontStyle: 'italic' }}>el auto sigue igual.</span></Cartel>
      </AbsoluteFill>
      {f >= E1.sello ? (
        <div style={{ position: 'absolute', left: 108, top: 170, background: AM, border: `7px solid ${L}`, padding: '6px 24px', fontSize: 38, fontWeight: 800, transform: `rotate(-3deg) scale(${2 - sello})`, opacity: Math.min(1, (f - E1.sello) / 3), boxShadow: `7px 7px 0 ${L}` }}>CAPÍTULO 1</div>
      ) : null}
      <div style={{ position: 'absolute', right: 90, top: 450, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};
