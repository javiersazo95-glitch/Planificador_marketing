// REEL TIENDAS — escenas 3 a 6 y reel completo. Las escenas 1 y 2 (aprobadas el 28-nov) están en reel_tiendas.jsx.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Subtitulo } from './prueba_patente.jsx';
import { Confeti } from './reel_patente.jsx';
import {
  FPS, S, PIEL, PIEL_OSC, tw, ang, Local, MESON_Y, CINTURA_Y, ESCALA, Meson, Garabatos, Cuaderno, Lapiz, CajaFiltro,
  CelularMesa, Repuestero, BrazosRepuestero, POSE, interpBrazo, EscenaMeson,
} from './reel_tiendas.jsx';

// Tiempos del reel (segundos). Se ajustan cuando estén las voces.
export const TT = { laptop: 6.7, excelB: 8.5, publica: 10.4, telefono: 11.85, pedido: 14.1, final: 17.5, total: 21.7 };
// Voz (Cristian Cornejo, ElevenLabs): inicio de cada frase en segundos. Se usa en mezclar_tiendas.py.
export const VOZ = [0.45, 3.2, 6.9, 10.5, 14.4, 17.7];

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

/* Notebook con la grabación real del panel; muestra una zona ampliada (x0, y0 en píxeles del video de 1576x808) */
const VW = 1576, VH = 808;
const Portatil = ({ left, top, w, h, children }) => (
  <div style={{ position: 'absolute', left, top, width: w + 36 }}>
    <div style={{ background: '#0B1220', borderRadius: 26, padding: 18, boxShadow: '0 40px 90px rgba(0,0,0,0.45)' }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 10, overflow: 'hidden', background: '#fff' }}>{children}</div>
    </div>
    <div style={{ margin: '0 -40px', height: 34, background: 'linear-gradient(#C9D3E2,#9AA7BB)', borderRadius: '0 0 30px 30px' }} />
    <div style={{ margin: '0 auto', width: 180, height: 10, background: '#7D8BA1', borderRadius: '0 0 12px 12px' }} />
  </div>
);
const Zona = ({ src, from, z, x0, y0 }) => (
  <div style={{ position: 'absolute', left: -x0 * z, top: -y0 * z, width: VW * z, height: VH * z }}>
    <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * FPS)} muted style={{ width: '100%', height: '100%' }} />
  </div>
);
const Sello = ({ e, texto, top, color = '#1FA463', rot = -3 }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `scale(${e}) rotate(${rot}deg)`, opacity: clamp01(e * 1.4) }}>
    <div style={{ background: color, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 52, padding: '16px 36px', borderRadius: 999, boxShadow: '0 8px 0 rgba(0,0,0,0.25)' }}>{texto}</div>
  </div>
);

/* ---------------- Escenas 3 y 4: el panel en el notebook ---------------- */
export const EscenaPanel = () => {
  const f = useCurrentFrame(); // 0 = TT.laptop
  const g = f / FPS + TT.laptop;
  const sube = spring({ frame: f, fps: FPS, config: { damping: 15, stiffness: 110 } });
  const W = 960, H = 600, z = 1.32;
  const fB = S(TT.excelB - TT.laptop), fC = S(TT.publica - TT.laptop), fT = S(TT.telefono - TT.laptop);
  const pB = tw(f, fB + 8, fB + 52);
  const pC = tw(f, fC + 10, fC + 60);
  const tel = f >= fT ? spring({ frame: f - fT, fps: FPS, config: { damping: 15, stiffness: 120 } }) : 0;
  const sello = f >= fC + 12 ? spring({ frame: f - fC - 12, fps: FPS, config: { damping: 10, stiffness: 160 } }) * (1 - tw(f, fT - 4, fT + 6)) : 0;
  const selloTel = f >= fT + 18 ? spring({ frame: f - fT - 18, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  return (
    <AbsoluteFill>
      <Local desenfoque={16} />
      <AbsoluteFill style={{ background: 'rgba(27,36,64,0.62)' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sube) * 1400}px)` }}>
        <Portatil left={(1080 - W - 36) / 2} top={430} w={W} h={H}>
          <Sequence from={0} durationInFrames={fB}><Zona src="tiendas_excel.mp4" from={0} z={z} x0={lerp(290, 302, tw(f, 0, fB))} y0={262} /></Sequence>
          <Sequence from={fB} durationInFrames={fC - fB}><Zona src="tiendas_relaciona.mp4" from={1.2} z={z} x0={lerp(300, 830, pB)} y0={300} /></Sequence>
          <Sequence from={fC}><Zona src="tiendas_publica.mp4" from={0.4} z={z} x0={lerp(296, 560, pC)} y0={300} /></Sequence>
        </Portatil>
      </div>
      {sello > 0 ? <Sello e={sello} texto="✓ Publicado en tu tienda" top={1130} /> : null}
      {f >= fT ? (
        <div style={{ position: 'absolute', left: 600, top: 560 + (1 - tel) * 1500, width: 400, height: 866, borderRadius: 58, background: '#0B1220', padding: 12, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,0.5)', transform: 'rotate(4deg)' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: '#fff' }}>
            <Img src={staticFile('patente_prod_fin.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        </div>
      ) : null}
      {selloTel > 0 ? <Sello e={selloTel} texto="Te buscan por la patente" top={1290} color={C.azul} rot={-2} /> : null}
      {g < TT.excelB ? <Subtitulo palabras={[['Subes', 0], ['tu', 1], ['mismo', 1], ['Excel,', 1], ['una', 0], ['sola', 0], ['vez', 0]]} desde={6} /> : null}
      {g >= TT.excelB && g < TT.publica ? <Sequence from={fB}><Subtitulo palabras={[['y', 0], ['el', 0], ['sistema', 0], ['ordena', 1], ['las', 1], ['columnas', 1]]} /></Sequence> : null}
      {g >= TT.publica && g < TT.telefono ? <Sequence from={fC}><Subtitulo palabras={[['Tus', 0], ['repuestos', 0], ['quedan', 0], ['publicados', 1]]} /></Sequence> : null}
      {g >= TT.telefono ? <Sequence from={fT}><Subtitulo palabras={[['y', 0], ['te', 0], ['encuentran', 0], ['por', 0], ['la', 0], ['patente', 1], ['del', 0], ['auto', 0]]} /></Sequence> : null}
    </AbsoluteFill>
  );
};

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
    <Sequence from={S(TT.laptop)} durationInFrames={S(TT.pedido) - S(TT.laptop) + 2}><EscenaPanel /></Sequence>
    <Sequence from={S(TT.pedido)} durationInFrames={S(TT.total) - S(TT.pedido)}><EscenaPedido /></Sequence>
  </AbsoluteFill>
);
export const REEL_TIENDAS_FRAMES = S(TT.total);
