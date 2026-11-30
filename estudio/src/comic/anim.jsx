// Movimiento del capitulo 1, escena por escena. Parte de los dibujos aprobados (cap1.jsx / perfil.jsx):
// solo se mueven boca, parpados, cabeza, manos, objetos y camara. La boca sigue la voz (habla.json).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, delayRender, continueRender, Img, staticFile } from 'remotion';
import { Entrada, AutoCapo, Caja, CajaAbierta, Boleta, Golpe, Globo, Cartel } from './cap1.jsx';
import { CunadoInclinado, SebaRasca, SebaSentado, SebaCelular, CataMuestra, LuchoRevisa, CunadoRetrocede } from './perfil.jsx';
import { L } from './personaje.jsx';
import { Pov, Teclado, GloboPov, P, TECLADO_Y } from './pov.jsx';
import HABLA from './habla.json';

const FUENTE = "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif";
const AZ = '#0F4EC2', AM = '#F8C805';

const useFuente = () => {
  const [espera] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,600;0,700;0,800;1,800&display=swap';
    l.onload = () => Promise.all([document.fonts.load("400 26px 'Plus Jakarta Sans'"), document.fonts.load("800 60px 'Plus Jakarta Sans'"), document.fonts.load("italic 800 60px 'Plus Jakarta Sans'")]).then(() => continueRender(espera));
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

/* ---------- escena 2: «Bateria, bujias, filtro... y nada» / Seba: «Ya cambie... tres» ---------- */
export const E2 = { total: 114, palabras: [4, 14, 24, 35], voz: 44, tres: 28 };

export const Cap1E2 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const tramo = (en, a) => interpolate(f, en, a, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const habla = boca('v2', f, E2.voz);
  const T = E2.voz + E2.tres; // cuadro en que dice «tres»
  const fin = E2.voz + HABLA.v2.length;
  // Seba: cabizbajo al empezar, levanta la mano en «tres» y termina con un suspiro
  const alza = f < T - 5 ? 0 : spring({ frame: f - (T - 5), fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const dedos = [0, 1, 2].map((i) => tramo([T - 3 + i * 2, T + 1 + i * 2], [0.12, 1]));
  const cabeceo = tramo([E2.voz - 6, E2.voz + 4, T - 5, T + 2, fin + 2, fin + 14], [0, 8, 8, -3, -3, 9]) + 3 * (habla ?? 0);
  const hunde = 3 * Math.sin(f / 10) + tramo([fin + 2, fin + 14], [0, 14]);
  const cierre = Math.max(parpadeo(f, [12, 40]), tramo([fin + 6, fin + 10, fin + 20, fin + 24], [0, 1, 1, 0]));
  // cada palabra del cartel hace saltar su caja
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
    const p = tramo([desde, desde + 28], [0, 1]);
    return { x: x + 46 * Math.sin(p * Math.PI * 3 + fase) * (1 - p), y: y - 470 * (1 - p), giro: 34 * Math.sin(p * Math.PI * 4 + fase) * (1 - p) };
  };
  const b1 = boleta(640, 1650, 2, 0), b2 = boleta(575, 1868, 10, 2);
  const zoom = 1 + 0.02 * tramo([0, E2.total], [0, 1]) + 0.025 * spring({ frame: f - T, fps, config: { damping: 15, stiffness: 150 } });
  const golpe = f >= E2.palabras[3] && f < E2.palabras[3] + 8 ? 9 * Math.sin((f - E2.palabras[3]) * 2.4) * (1 - (f - E2.palabras[3]) / 8) : 0;
  const globo = rebote(E2.voz - 3, 17, 220);
  const palabra = (i, texto) => {
    const p = rebote(E2.palabras[i], 13, 220);
    return <span style={{ display: 'inline-block', opacity: f >= E2.palabras[i] ? 1 : 0, transform: `scale(${i === 3 ? 1.9 - 0.9 * p : 0.6 + 0.4 * p})` }}>{texto}</span>;
  };
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${900 + golpe},1350) scale(${zoom}) translate(-900,-1350)`}>
          <Entrada />
          <g transform="translate(784,1420) scale(0.8)"><AutoCapo /></g>
          <g transform="translate(898,1436) scale(-0.8,0.8)">
            <CunadoInclinado uid="e2" cierre={parpadeo(f, [30, 92])} cabeceo={3 * Math.sin(f / 8)} gesto={[9 * Math.sin(f * 0.42), 7 * Math.sin(f * 0.42 + 1.3)]} />
          </g>
          <Salta x={900} y={1622} cuando={E2.palabras[2]}><CajaAbierta x={900} y={1622} n={3} tipo="filtro" s={0.95} rot={3} /></Salta>
          <g transform="translate(330,1832) scale(1.42)"><SebaSentado uid="e2" habla={habla} cierre={cierre} cabeceo={cabeceo} hunde={hunde} alza={alza} dedos={dedos} /></g>
          <Boleta x={b1.x} y={b1.y} rot={-24 + b1.giro} s={0.9} /><Boleta x={b2.x} y={b2.y} rot={72 + b2.giro} />
          <Salta x={750} y={1852} cuando={E2.palabras[0]}><CajaAbierta x={750} y={1852} n={1} tipo="bateria" s={1.04} rot={-3} /></Salta>
          <Salta x={944} y={1874} cuando={E2.palabras[1]}><CajaAbierta x={944} y={1874} n={2} tipo="bujias" s={1.0} rot={4} /></Salta>
          {f >= E2.voz - 3 ? (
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

/* ---------- escena 3: Cata muestra Fallas: «Cuenta la falla en RepuesTop antes de comprar otro repuesto» ---------- */
export const E3 = { total: 128, pantalla: 12, voz: 18, linea2: 26, linea3: 56 };

export const Cap1E3 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const tramo = (en, a) => interpolate(f, en, a, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const habla = boca('v3', f, E3.voz);
  const nombre = E3.voz + E3.linea2; // cuadro en que dice «RepuesTop»
  // Cata levanta el celular y marca con el brazo el nombre y el final de la frase
  const sube = spring({ frame: f - 3, fps, config: { damping: 10, stiffness: 120, mass: 0.8 } });
  const golpe = (en) => (f >= en && f < en + 12 ? -7 * Math.sin(((f - en) / 12) * Math.PI) : 0);
  const brazo = 34 * (1 - sube) + golpe(nombre) + golpe(E3.voz + E3.linea3);
  const cabeceo = -2 * Math.sin(f / 11) + 4 * (habla ?? 0);
  // Seba deja de rascarse y se sorprende al ver la pantalla
  const ve = E3.pantalla + 8;
  const sorprendido = f >= ve;
  const brinco = f >= ve && f < ve + 10 ? -26 * Math.sin(((f - ve) / 10) * Math.PI) : 0;
  const ganas = tramo([ve - 3, ve + 1], [1, 0]);
  const rasca = [7 * Math.sin(f * 1.25) * ganas, 9 * Math.sin(f * 1.25 + 0.9) * ganas];
  const inclina = tramo([ve, ve + 8, nombre + 4, nombre + 14], [0, -4, -4, 5]);
  const respira = (fase) => 1 + 0.005 * Math.sin(f / 9 + fase);
  const zoom = 1 + 0.028 * tramo([0, E3.total], [0, 1]);
  const globo = rebote(E3.voz - 3, 17, 220);
  const panel = spring({ frame: f - E3.pantalla, fps, config: { damping: 19, stiffness: 130, mass: 0.8 } });
  const direccion = rebote(nombre, 11, 200);
  const linea = (en, texto) => <tspan opacity={tramo([en - 1, en + 4], [0, 1])}>{texto}</tspan>;
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540,1300) scale(${zoom}) translate(-540,-1300)`}>
          <Entrada />
          <g transform={`translate(868,${1850 + brinco}) scale(-0.95,${0.95 * respira(1.7)})`}>
            <SebaRasca uid="e3" expresion={sorprendido ? 'sorpresa' : 'preocupado'} cierre={parpadeo(f, [8, 66, 112])} cabeceo={inclina} rasca={rasca} />
          </g>
          <g transform={`translate(262,1850) scale(1.12,${1.12 * respira(0)})`}>
            <CataMuestra uid="e3" habla={habla} cierre={parpadeo(f, [34, 104])} cabeceo={cabeceo} brazo={brazo} />
          </g>
          {f >= E3.voz - 3 ? (
            <g transform={`translate(430,1110) scale(${globo}) translate(-430,-1110)`}>
              <Globo x={396} y={745} w={634} h={240} letra={47} cola={[500, 418, 1128]} lineas={[
                linea(E3.voz, 'Cuenta la falla en'), linea(nombre, 'RepuesTop antes de'), linea(E3.voz + E3.linea3, 'comprar otro repuesto.'),
              ]} />
            </g>
          ) : null}
        </g>
      </svg>
      {/* la pantalla real de Fallas sale del celular de Cata y se agranda */}
      {f >= E3.pantalla ? (
        <AbsoluteFill style={{ transformOrigin: '468px 1301px', transform: `scale(${panel}) rotate(${(1 - panel) * 14}deg)` }}>
          <div style={{ position: 'absolute', left: 70, top: 180, width: 920, border: `10px solid ${L}`, borderRadius: 42, overflow: 'hidden', background: '#fff', boxShadow: `12px 12px 0 ${L}`, lineHeight: 0 }}>
            <Img src={staticFile('comic/fallas_arriba.png')} style={{ width: 920, display: 'block' }} />
          </div>
        </AbsoluteFill>
      ) : null}
      {f >= nombre ? (
        <div style={{ position: 'absolute', left: 110, top: 652, background: AM, border: `7px solid ${L}`, padding: '4px 24px', fontSize: 36, fontWeight: 800, transform: `rotate(-2deg) scale(${direccion})`, boxShadow: `7px 7px 0 ${L}` }}>repuestop.cl/fallas</div>
      ) : null}
      <div style={{ position: 'absolute', right: 70, top: 112, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};

/* ---------- escena 4: Seba abre RepuesTop: «Voy a contar lo que le pasa» y la camara entra al celular ---------- */
export const E4 = { total: 100, voz: 14, toques: [58, 66, 74], entra: 80 };

export const Cap1E4 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const tramo = (en, a) => interpolate(f, en, a, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const habla = boca('v4', f, E4.voz);
  const fin = E4.voz + HABLA.v4.length;
  // saca el celular, mira a quien mira el video mientras habla y despues baja la vista para escribir
  const sube = spring({ frame: f - 2, fps, config: { damping: 12, stiffness: 110, mass: 0.8 } });
  const brazo = 30 * (1 - sube);
  const cabeceo = tramo([0, 8, E4.voz - 2, E4.voz + 4, fin - 2, fin + 8], [-6, -6, 0, -5, -5, 3]) + 3 * (habla ?? 0);
  const toque = E4.toques.reduce((m, a) => (f >= a && f < a + 6 ? Math.sin(((f - a) / 6) * Math.PI) : m), 0);
  const globo = rebote(E4.voz - 3, 17, 220);
  const cartel = rebote(-4, 12, 170);
  // camara: acercamiento suave y al final entra a la pantalla del celular
  const celular = [623, 1197];
  const mete = tramo([E4.entra, E4.total - 2], [0, 1]) ** 2.2;
  const zoom = 1 + 0.04 * tramo([0, E4.entra], [0, 1]) + 8 * mete;
  const cx = celular[0] + (540 - celular[0]) * Math.min(1, mete * 1.6);
  const cy = celular[1] + (960 - celular[1]) * Math.min(1, mete * 1.6);
  const fuera = tramo([E4.entra - 4, E4.entra + 2], [1, 0]);
  const sinGlobo = tramo([E4.entra - 9, E4.entra - 2], [1, 0]);
  const blanco = tramo([E4.total - 7, E4.total - 1], [0, 1]);
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${cx},${cy}) scale(${zoom}) translate(${-celular[0]},${-celular[1]})`}>
          <Entrada />
          <g transform={`translate(400,1850) scale(1.2,${1.2 * (1 + 0.005 * Math.sin(f / 9))})`}>
            <SebaCelular uid="cel" habla={habla} cierre={parpadeo(f, [6, 54])} cabeceo={cabeceo} brazo={brazo} toque={toque} />
          </g>
          {/* aros donde toca la pantalla */}
          {E4.toques.map((a) => (f >= a + 2 && f < a + 14 ? (
            <g key={a} fill="none" opacity={1 - (f - a - 2) / 12}>
              <circle cx={624} cy={1180} r={10 + (f - a - 2) * 4} stroke={L} strokeWidth={11} />
              <circle cx={624} cy={1180} r={10 + (f - a - 2) * 4} stroke={AM} strokeWidth={6} />
            </g>
          ) : null))}
          {f >= E4.voz - 3 ? (
            <g opacity={sinGlobo} transform={`translate(660,1062) scale(${globo}) translate(-660,-1062)`}>
              <Globo x={440} y={520} w={580} h={190} letra={52} cola={[680, 614, 1062]} lineas={['Voy a contar', 'lo que le pasa.']} />
            </g>
          ) : null}
        </g>
      </svg>
      <AbsoluteFill style={{ opacity: fuera, transform: `scale(${0.9 + 0.1 * cartel})`, transformOrigin: '540px 280px' }}>
        <Cartel top={190}>Seba abre RepuesTop<br /><span style={{ color: AZ, fontStyle: 'italic' }}>y cuenta la falla.</span></Cartel>
      </AbsoluteFill>
      <div style={{ opacity: fuera, position: 'absolute', right: 90, top: 400, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
      <AbsoluteFill style={{ background: '#fff', opacity: blanco }} />
    </AbsoluteFill>
  );
};

/* ---------- vista 1 (POV): Seba escribe la falla ---------- */
const TITULO = 'El auto no parte';
const PASO1 = 'Cambié batería, bujías y filtro, y todavía', PASO2 = 'no enciende.';
export const P1 = { total: 112, titulo: [8, 34], paso: [40, 96] };
/* formulario real; lo escrito se vuelve a dibujar para que aparezca letra por letra */
const Formulario = ({ f }) => {
  const cuenta = (en, largo) => Math.round(interpolate(f, en, [0, largo], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const n = cuenta(P1.titulo, TITULO.length);
  const m = cuenta(P1.paso, PASO1.length + 1 + PASO2.length);
  const enPaso = f >= P1.paso[0] - 3;
  const caret = Math.floor(f / 8) % 2 === 0 || (f % 4 < 3 && ((f > P1.titulo[0] && f < P1.titulo[1]) || (f > P1.paso[0] && f < P1.paso[1])));
  const raya = <tspan fill="#0866FF" opacity={caret ? 1 : 0}>|</tspan>;
  const escrito = { fontFamily: FUENTE, fontWeight: 400, fontSize: 26, fill: '#0F1424' };
  const contador = { fontFamily: FUENTE, fontWeight: 400, fontSize: 23, fill: '#5B6478', textAnchor: 'end' };
  return (
    <>
      <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="#F4F6F9" />
      <rect x={P.x} y={P.y} width={P.w} height={62} fill="#fff" />
      <svg x={P.x} y={P.y + 62} width={P.w} height={TECLADO_Y - P.y - 62} viewBox="45 694 660 864" preserveAspectRatio="xMidYMin slice">
        <image href={staticFile('comic/pov_falla.jpg')} x={0} y={0} width={750} height={1624} />
        <g>
          <rect x={114} y={1128} width={522} height={68} fill="#fff" />
          <text x={132} y={1171} {...escrito}>{TITULO.slice(0, n)}{enPaso ? null : raya}</text>
          <rect x={520} y={1214} width={128} height={34} fill="#fff" />
          <text x={644} y={1239} {...contador}>{n}/160</text>
          <rect x={114} y={1330} width={522} height={150} fill="#fff" />
          <text x={132} y={1373} {...escrito}>{PASO1.slice(0, m)}{enPaso && m <= PASO1.length ? raya : null}</text>
          <text x={132} y={1412} {...escrito}>{PASO2.slice(0, Math.max(0, m - PASO1.length - 1))}{m > PASO1.length ? raya : null}</text>
          <rect x={500} y={1532} width={148} height={34} fill="#fff" />
          <text x={644} y={1558} {...contador}>{m}/2000</text>
        </g>
      </svg>
      <Teclado />
    </>
  );
};

/* pulgares que escriben turnandose: cada toque dura 4 cuadros */
const GIROS = [[-3, 4, -1, 5, -4, 2, 0, 3], [3, -4, 5, -2, 1, -5, 4, -1]];
const pulgares = (f, tramos) => {
  const en = tramos.find(([a, b]) => f >= a && f < b);
  if (!en) return { izq: 0, der: 0, toca: null };
  const k = Math.floor((f - en[0]) / 4), fase = (f - en[0]) % 4, cual = k % 2;
  const angulo = (i) => {
    const j = Math.floor(i / 2);
    return i < 0 ? 0 : GIROS[i % 2][j % GIROS[0].length];
  };
  const giro = (lado) => {
    const mio = cual === lado ? k : k - 1;
    const antes = angulo(mio - 2), ahora = angulo(mio);
    const avance = cual === lado ? Math.min(1, (fase + 1) / 2) : 1;
    return antes + (ahora - antes) * avance;
  };
  return { izq: giro(0), der: giro(1), toca: fase >= 1 ? cual : null };
};
/* punta de cada pulgar despues de girar */
const punta = (lado, grados) => {
  const [px, py, x, y] = lado === 0 ? [230, 1640, 478, 1300] : [880, 1740, 646, 1572];
  const a = (grados * Math.PI) / 180, dx = x - px, dy = y - py;
  return [px + dx * Math.cos(a) - dy * Math.sin(a), py + dx * Math.sin(a) + dy * Math.cos(a)];
};

export const Cap1P1 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tramo = (en, a) => interpolate(f, en, a, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const { izq, der, toca } = pulgares(f, [P1.titulo, P1.paso]);
  const llega = spring({ frame: f, fps, config: { damping: 18, stiffness: 120 } });
  const rotulo = spring({ frame: f - 5, fps, config: { damping: 12, stiffness: 200, mass: 0.7 } });
  const zoom = 1.14 - 0.14 * llega + 0.02 * tramo([20, P1.total], [0, 1]);
  const donde = toca === null ? null : punta(toca, toca === 0 ? izq : der);
  return (
    <AbsoluteFill style={{ background: '#BFE0F7' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '540px 960px' }}>
        <Pov id="falla" rotulo="1. Cuento la falla" izq={izq} der={der} rotuloMueve={`scale(${f < 5 ? 0 : rotulo})`}
          mueve={`translate(0,${2.5 * Math.sin(f / 13)})`}
          encima={donde ? <circle cx={donde[0]} cy={donde[1]} r={46} fill="none" stroke={AM} strokeWidth={8} opacity={0.9} /> : null}>
          <Formulario f={f} />
        </Pov>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: tramo([0, 7], [1, 0]) }} />
    </AbsoluteFill>
  );
};

/* ---------- vista 2 (POV): llega el diagnostico: «Ya me llego un diagnostico» ---------- */
export const P2 = { total: 100, vibra: 6, sube: 12, marco: 24, voz: 28 };

export const Cap1P2 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 13, stiffness = 190) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const tramo = (en, a) => interpolate(f, en, a, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const vibra = f >= P2.vibra && f < P2.vibra + 14 ? Math.sin((f - P2.vibra) * 2.6) * (1 - (f - P2.vibra) / 14) : 0;
  const sube = spring({ frame: f - P2.sube, fps, config: { damping: 20, stiffness: 140 } });
  const baja = tramo([P2.sube - 4, P2.sube + 8], [0, 40]);
  const marco = rebote(P2.marco);
  const globo = rebote(P2.voz - 3, 15, 210);
  const rotulo = rebote(P2.sube, 12, 200);
  const habla = boca('v6', f, P2.voz);
  const salto = 10 * (habla ?? 0);
  const zoom = 1 + 0.035 * tramo([P2.marco, P2.total], [0, 1]);
  return (
    <AbsoluteFill style={{ background: '#BFE0F7' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '540px 900px' }}>
        <Pov id="diagnostico" rotulo={f < P2.sube ? '1. Cuento la falla' : '2. Llega el diagnóstico'} bajar={baja}
          rotuloMueve={f < P2.sube ? '' : `scale(${0.7 + 0.3 * rotulo})`}
          mueve={`translate(${16 * vibra},${2.5 * Math.sin(f / 13)}) rotate(${1.1 * vibra} 540 1100)`}
          der={f > P2.voz ? -2.5 * Math.sin((f - P2.voz) / 5) * tramo([P2.voz, P2.voz + 40], [1, 0]) : 0}
          encima={f >= P2.voz - 3 ? <g transform={`translate(574,${1344 - salto}) scale(${globo}) translate(-574,-1344)`}><GloboPov /></g> : null}>
          <Formulario f={P1.total} />
          <g transform={`translate(0,${(1 - sube) * P.h})`} opacity={f < P2.sube ? 0 : 1}>
            <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="#fff" />
            <svg x={P.x} y={P.y + 62} width={P.w} height={P.h - 62} viewBox="0 214 750 1480" preserveAspectRatio="xMidYMin meet">
              <image href={staticFile('comic/pov_diagnostico.jpg')} x={0} y={0} width={750} height={1624} />
            </svg>
            {[P.x, P.x + P.w - 36].map((x) => <rect key={x} x={x} y={P.y + 56} width={36} height={32} fill="#fff" />)}
            {f >= P2.marco ? (
              <g transform={`translate(540,891) scale(${1.18 - 0.18 * marco}) translate(-540,-891)`} opacity={tramo([P2.marco, P2.marco + 4], [0, 1])}>
                <rect x={P.x + 12} y={785} width={P.w - 24} height={212} rx={26} fill="none" stroke={AM} strokeWidth={9 + 3 * Math.max(0, Math.sin((f - P2.marco) / 5))} />
              </g>
            ) : null}
          </g>
        </Pov>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- escena de Don Lucho: «Vamos a revisarlo con calma» / Cunado: «Yo dije que podia ser electrico» ---------- */
export const E7 = { total: 134, lucho: 12, choque: 52, cunado: 62 };
/* cada caja: parte apilada detras del Cunado, vuela hasta la pose aprobada y despues cae al piso */
const VUELO = [
  { n: 3, tipo: 'filtro', s: 0.78, pila: [978, 1464, 0], aire: [968, 1352, 34], piso: [950, 1862, 13] },
  { n: 2, tipo: 'bujias', s: 0.76, pila: [990, 1606, -2], aire: [992, 1540, -38], piso: [770, 1866, -15] },
  { n: 1, tipo: 'bateria', s: 0.86, pila: [968, 1760, 0], aire: [952, 1758, 13], piso: [968, 1722, 7] },
];

export const Cap1E7 = () => {
  useFuente();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebote = (desde, damping = 12, stiffness = 180) => spring({ frame: f - desde, fps, config: { damping, stiffness, mass: 0.7 } });
  const tramo = (en, a) => interpolate(f, en, a, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const B = E7.choque;
  // Don Lucho aprieta con la matraca y levanta la vista para hablar
  const hablaL = boca('v7l', f, E7.lucho);
  const finL = E7.lucho + HABLA.v7l.length;
  const trabaja = tramo([E7.lucho - 2, E7.lucho + 4, finL - 4, finL + 6], [1, 0.25, 0.25, 1]);
  const matraca = 8 * Math.max(0, Math.sin(f * 0.55)) * trabaja;
  const cabezaL = tramo([E7.lucho - 4, E7.lucho + 4, finL, finL + 10, finL + 15, finL + 25], [0, -5, -5, 0, 0, -6]) + 3 * (hablaL ?? 0);
  // el Cunado pasa de canchero a nervioso, retrocede, bota las cajas y se excusa
  const hablaC = boca('v7c', f, E7.cunado);
  const nervioso = f >= E7.lucho + 18;
  const paso = tramo([B - 14, B], [0, 1]);
  const xC = 690 + 58 * paso;
  const saltoC = f >= B - 14 && f < B ? -22 * Math.sin(((f - B + 14) / 14) * Math.PI) : 0;
  const alza = f < B - 4 ? 0.86 + 0.03 * Math.sin(f / 7) : 0.86 + 0.14 * rebote(B - 4, 10, 170);
  const encoge = f >= E7.cunado + 40 ? 3 * Math.sin((f - E7.cunado - 40) / 4) : 0;
  const caja = (c) => {
    const sube = tramo([B, B + 11], [0, 1]), s1 = 1 - (1 - sube) ** 2;
    const cae = tramo([B + 26, B + 44], [0, 1]) ** 2;
    return [0, 1, 2].map((i) => {
      const medio = c.pila[i] + (c.aire[i] - c.pila[i]) * s1;
      const flota = i === 1 && c.n !== 1 ? -14 * tramo([B + 11, B + 20, B + 26], [0, 1, 0.6]) : 0;
      return medio + (c.piso[i] - c.aire[i]) * cae + flota * (1 - cae);
    });
  };
  const delante = f >= B + 34; // ya van cayendo: se dibujan por delante
  const cajas = (adelante) => VUELO.filter((c) => (delante && c.n !== 1) === adelante).map((c) => { const [x, y, giro] = caja(c); return <CajaAbierta key={c.n} x={x} y={y} n={c.n} tipo={c.tipo} s={c.s} rot={giro} />; });
  const zoom = 1 + 0.015 * tramo([0, E7.total], [0, 1]) + 0.025 * spring({ frame: f - E7.cunado, fps, config: { damping: 16, stiffness: 120 } });
  const golpeCam = f >= B && f < B + 9 ? 11 * Math.sin((f - B) * 2.5) * (1 - (f - B) / 9) : 0;
  const estrella = f >= B ? rebote(B, 9, 220) * tramo([B + 18, B + 26], [1, 0]) : 0;
  const globoL = rebote(E7.lucho - 3, 17, 220), globoC = rebote(E7.cunado - 3, 17, 220);
  const cartel = rebote(-4, 12, 170);
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, color: L, background: '#BFE0F7' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${620 + golpeCam},1100) scale(${zoom}) translate(-620,-1100)`}>
          <Entrada />
          <g transform="translate(330,1632) scale(0.9)"><AutoCapo /></g>
          <g transform="translate(452,1652) scale(-0.9,0.9)">
            <LuchoRevisa uid="e4" habla={hablaL} cierre={parpadeo(f, [6, 58, 112])} cabeceo={cabezaL} matraca={matraca} />
          </g>
          {cajas(false)}
          <g transform={`translate(${xC},${1732 + saltoC}) scale(-0.94,0.94)`}>
            <CunadoRetrocede uid="e4" expresion={nervioso ? 'preocupado' : 'canchero'} habla={hablaC} cierre={parpadeo(f, [18, 100, 124])} cabeceo={encoge + 3 * (hablaC ?? 0)} alza={alza} />
          </g>
          {cajas(true)}
          {estrella > 0.02 ? (
            <g opacity={Math.min(1, estrella)}>
              <Golpe x={924} y={1422} s={0.7 * estrella} />
              <path d="M930 1196 q46 -20 94 2 M960 1166 q30 -10 56 2" fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" />
            </g>
          ) : null}
          {f >= E7.lucho - 3 ? (
            <g transform={`translate(240,950) scale(${globoL}) translate(-240,-950)`}>
              <Globo x={60} y={490} w={600} h={190} letra={52} cola={[240, 222, 950]} lineas={['Vamos a revisarlo', 'con calma.']} />
            </g>
          ) : null}
          {f >= E7.cunado - 3 ? (
            <g transform={`translate(780,950) scale(${globoC}) translate(-780,-950)`}>
              <Globo x={430} y={720} w={590} h={180} letra={50} cola={[760, 782, 950]} lineas={['Yo dije que podía', 'ser eléctrico.']} />
            </g>
          ) : null}
        </g>
      </svg>
      <AbsoluteFill style={{ transform: `scale(${0.9 + 0.1 * cartel})`, transformOrigin: '540px 290px' }}>
        <Cartel top={200}>Llega Don Lucho,<br /><span style={{ color: AZ, fontStyle: 'italic' }}>el maestro del taller.</span></Cartel>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
    </AbsoluteFill>
  );
};
