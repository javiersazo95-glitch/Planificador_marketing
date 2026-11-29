// REEL TIENDAS — escenas 3 a 6 y reel completo. Las escenas 1 y 2 (aprobadas el 28-nov) están en reel_tiendas.jsx.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Subtitulo } from './prueba_patente.jsx';
import { Confeti } from './reel_patente.jsx';
import {
  FPS, S, PIEL, PIEL_OSC, tw, ang, Local, MESON_Y, CINTURA_Y, ESCALA, Meson, Garabatos, Cuaderno, Lapiz, CajaFiltro,
  CelularMesa, Repuestero, BrazosRepuestero, POSE, interpBrazo, EscenaMeson,
} from './reel_tiendas.jsx';
import { EscenaInventario, EscenaPatente, EscenaEncargos, EscenaCotizacion, EscenaPerfilTienda, EscenaFundador } from './reel_tiendas_c.jsx';

// Tiempos del reel (segundos). Se ajustan cuando estén las voces.
export const TT = { laptop: 6.7, patente: 10.7, encargos: 14.3, cotiza: 18.5, perfil: 22.1, pedido: 25.7, fundador: 29.1, final: 33.1, total: 36.4 };
// Voz (Cristian Cornejo, ElevenLabs): inicio de cada frase en segundos. Se ajusta al grabar las frases nuevas.
export const VOZ = [0.45, 3.2, 6.9, 10.9, 14.5, 18.7, 22.3, 25.9, 29.3, 33.3];

/* Cuaderno que se cierra: la mitad derecha gira sobre el lomo y queda la tapa roja arriba */
const CuadernoCierra = ({ cx, cy, t }) => {
  const W = 150, H = 60, sk = -14;
  const s = Math.cos(t * Math.PI);
  const hoja = (x0, fill, extra) => (
    <g transform={`translate(${cx},${cy}) skewX(${sk})`}><rect x={x0} y={0} width={W} height={H} rx={4} fill={fill} />{extra}</g>
  );
  if (t >= 1) {
    return (
      <g>
        <g transform={`translate(${cx},${cy + 6}) skewX(${sk})`}><rect x={-W - 6} y={0} width={W + 8} height={H + 4} rx={6} fill="#8E2C22" /></g>
        {hoja(-W - 2, '#B23A2E', <rect x={-W + 38} y={H / 2 - 9} width={70} height={18} rx={4} fill="#FFFDF5" opacity={0.85} />)}
      </g>
    );
  }
  return (
    <g>
      <g transform={`translate(${cx},${cy + 6}) skewX(${sk})`}><rect x={-W - 6} y={0} width={t > 0.5 ? W + 8 : 2 * W + 12} height={H + 4} rx={6} fill="#B23A2E" /></g>
      {hoja(-W, '#FFFDF5', <Garabatos x={-W + 14} y={8} w={W - 30} tachado={[1, 3]} />)}
      {t < 0.5 ? hoja(0, '#FFFDF5', <Garabatos x={14} y={8} w={W - 30} tachado={[0, 2]} />) : null}
      <g transform={`translate(${cx},${cy}) skewX(${sk}) scale(${s},1) translate(0,${-Math.sin(t * Math.PI) * 14})`}>
        <rect x={0} y={0} width={W} height={H} rx={4} fill={s > 0 ? '#FFFDF5' : '#B23A2E'} />
      </g>
    </g>
  );
};

/* Mano con el pulgar arriba (de frente: dedos doblados con pliegues horizontales y el pulgar encima) */
export const ManoPulgar = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(1.25)`}>
    {/* puño: dedos doblados vistos de frente */}
    <rect x={-22} y={-14} width={44} height={44} rx={14} fill={PIEL} />
    {[0, 11, 21].map((yy) => <path key={yy} d={`M-16 ${yy} L10 ${yy}`} stroke={PIEL_OSC} strokeWidth={3} strokeLinecap="round" opacity={0.55} />)}
    {/* pulgar hacia arriba, separado del puño por un pliegue */}
    <rect x={-8} y={-58} width={24} height={52} rx={12} fill={PIEL} />
    <path d="M-10 -10 C-2 -4 12 -4 18 -10" stroke={PIEL_OSC} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

const Sello = ({ e, texto, top, color = '#1FA463', rot = -3 }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `scale(${e}) rotate(${rot}deg)`, opacity: clamp01(e * 1.4) }}>
    <div style={{ background: color, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 52, padding: '16px 36px', borderRadius: 999, boxShadow: '0 8px 0 rgba(0,0,0,0.25)' }}>{texto}</div>
  </div>
);

/* ---------------- Escenas 5 y 6: de vuelta al mesón ---------------- */
const CAJA0 = 70, CAJA1 = 185;
export const EscenaPedido = () => {
  const f = useCurrentFrame(); // 0 = TT.pedido
  const g = f / FPS + TT.pedido;
  const fF = S(TT.final - TT.pedido);
  // 5: suena el celular, lo mira y sonríe; desliza la caja hacia adelante y aparece «Listo para retirar»
  const vibra = f > 4 && f < 28 ? Math.sin(f * 2.2) * 4 : 0;
  const alcanza = tw(f, 28, 42), desliza = tw(f, 44, 64), suelta = tw(f, 80, 94);
  const sobreCaja = { c: [-262, -236], m: [-318, -40], mano: 'plana' };
  const cajaAdelante = { c: [-230, -232], m: [-210, -40], mano: 'plana' };
  // 6: cierra el cuaderno (mano izquierda) y levanta el pulgar (mano derecha)
  const cierra = tw(f, fF + 6, fF + 22);
  const pulgarSube = tw(f, fF + 24, fF + 40);
  const pulgar = { c: [-196, -250], m: [-158, -440], mano: 'pulgar' };
  let brazoDer = interpBrazo(POSE.apoya, sobreCaja, alcanza);
  if (f >= 44) brazoDer = interpBrazo(sobreCaja, cajaAdelante, desliza);
  if (f >= 80) brazoDer = interpBrazo(cajaAdelante, POSE.apoya, suelta);
  if (f >= fF + 24) brazoDer = interpBrazo(POSE.apoya, pulgar, pulgarSube);
  const cuadernoLevanta = { c: [150, -224], m: [96, -40], rot: -20 };
  let brazoIzq = POSE.descansa;
  if (f >= fF && f < fF + 30) brazoIzq = interpBrazo(POSE.cuaderno, cuadernoLevanta, Math.sin(clamp01((f - fF) / 26) * Math.PI));
  const cajaX = lerp(CAJA0, CAJA1, desliza);
  let mira = f < 80 ? [-0.7, 0.8] : f < fF + 6 ? [0, 0] : f < fF + 24 ? [0.4, 0.8] : [0, 0];
  const parp = [50, 120, 170].some((b) => f >= b && f < b + 5) ? 1 : 0;
  const p = { animo: f < 14 ? 0.5 : 1, habla: 0, mirada: mira, cabeza: f < 80 ? -4 : 0, brazoDer, brazoIzq, parpadeo: parp };
  const aviso = f >= 6 ? spring({ frame: f - 6, fps: FPS, config: { damping: 11, stiffness: 160 } }) * (1 - tw(f, 56, 62)) : 0;
  const listo = f >= 62 ? spring({ frame: f - 62, fps: FPS, config: { damping: 10, stiffness: 160 } }) * (1 - tw(f, fF - 6, fF)) : 0;
  const web = f >= fF + 30 ? spring({ frame: f - fF - 30, fps: FPS, config: { damping: 12, stiffness: 150 } }) : 0;
  const esPulgar = brazoDer.mano === 'pulgar';
  return (
    <AbsoluteFill>
      <Local />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><Repuestero frame={f + 400} p={p} /></g>
        <Meson>
          <CajaFiltro x={cajaX} y={MESON_Y + 2} />
          {f < fF ? <Cuaderno cx={690} cy={MESON_Y + 6} vuelta={0} /> : <CuadernoCierra cx={690} cy={MESON_Y + 6} t={cierra} />}
          <Lapiz x={860} y={MESON_Y + 50} />
          <g transform={`translate(${vibra},0)`}><CelularMesa x={395} y={MESON_Y + 30} /></g>
          {f > 4 && f < 28 ? (
            <g stroke={C.amarillo} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5 + 0.5 * Math.sin(f / 2)}>
              <path d={`M318 ${MESON_Y + 10} q-14 -14 0 -30`} /><path d={`M472 ${MESON_Y + 10} q14 -14 0 -30`} />
            </g>
          ) : null}
        </Meson>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}>
          <BrazosRepuestero frame={f + 400} p={esPulgar ? { ...p, brazoDer: { ...brazoDer, mano: 'nada' } } : p} />
          {esPulgar ? <ManoPulgar x={brazoDer.m[0]} y={brazoDer.m[1] + 6} rot={ang(brazoDer.c, brazoDer.m) + 90} /> : null}
        </g>
      </svg>
      {f >= fF ? <Confeti frame={Math.max(0, f - fF - 20)} /> : null}
      {aviso > 0 ? <Sello e={aviso} texto="🔔 ¡Nuevo pedido pagado!" top={300} color={C.azul} rot={-2} /> : null}
      {listo > 0 ? <Sello e={listo} texto="✓ Listo para retirar" top={300} /> : null}
      {web > 0 ? (
        <div style={{ position: 'absolute', top: 280, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${web})` }}>
          <div style={{ background: '#fff', border: `6px solid ${C.azul}`, color: C.azul, fontFamily: FUENTE, fontWeight: 800, fontSize: 64, padding: '16px 40px', borderRadius: 999, boxShadow: '0 10px 0 rgba(15,78,194,0.25)' }}>repuestop.cl/vender</div>
        </div>
      ) : null}
      {g < TT.final ? <Subtitulo palabras={[['Te', 0], ['llega', 0], ['el', 0], ['pedido', 1], ['pagado,', 1], ['lo', 0], ['preparas', 0], ['y', 0], ['lo', 0], ['entregas', 0]]} desde={4} /> : (
        <Sequence from={fF}><Subtitulo palabras={[['Registrar', 0], ['tu', 0], ['tienda', 0], ['es', 0], ['gratis:', 1], ['solo', 0], ['pagas', 0], ['cuando', 1], ['vendes', 1]]} /></Sequence>
      )}
    </AbsoluteFill>
  );
};

export const ReelTiendas = () => (
  <AbsoluteFill style={{ background: C.marino }}>
    <Sequence from={0} durationInFrames={S(TT.laptop) + 4}><EscenaMeson /></Sequence>
    <Sequence from={S(TT.laptop)} durationInFrames={S(TT.patente) - S(TT.laptop)}><EscenaInventario dur={S(TT.patente) - S(TT.laptop)} /></Sequence>
    <Sequence from={S(TT.patente)} durationInFrames={S(TT.encargos) - S(TT.patente)}><EscenaPatente /></Sequence>
    <Sequence from={S(TT.encargos)} durationInFrames={S(TT.cotiza) - S(TT.encargos)}><EscenaEncargos /></Sequence>
    <Sequence from={S(TT.cotiza)} durationInFrames={S(TT.perfil) - S(TT.cotiza)}><EscenaCotizacion /></Sequence>
    <Sequence from={S(TT.perfil)} durationInFrames={S(TT.pedido) - S(TT.perfil)}><EscenaPerfilTienda /></Sequence>
    <Sequence from={S(TT.pedido)} durationInFrames={S(TT.total) - S(TT.pedido)}><EscenaPedido /></Sequence>
    <Sequence from={S(TT.fundador)} durationInFrames={S(TT.final) - S(TT.fundador)}><EscenaFundador /></Sequence>
  </AbsoluteFill>
);
export const REEL_TIENDAS_FRAMES = S(TT.total);
