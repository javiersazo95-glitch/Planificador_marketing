// REEL TALLERES — escenas 3 a 9 (3 registro y especialidades, 4 perfil para compartir, 5 fallas, 6 cita, 7 repuestos, 8 promo 1 mes gratis, 9 cierre) y reel completo. Las escenas 1 y 2 (gancho v2 aprobado el 29-nov) están en reel_talleres.jsx.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Subtitulo, Persona } from './prueba_patente.jsx';
import { Confeti } from './reel_patente.jsx';
import { FPS, S, tw, ang, MESON_Y, CINTURA_Y, ESCALA, CelularMesa, interpBrazo } from './reel_tiendas.jsx';
import { ManoPulgar } from './reel_tiendas_b.jsx';
import { Taller, Banco, Tornillo, LlaveMesa, Mecanico, BrazosMecanico, POSE, EscenaTaller } from './reel_talleres.jsx';

// Tiempos del reel (segundos). Se ajustan cuando estén las voces.
export const TK = { registro: 7.6, perfil: 11.8, falla: 15.8, cita: 20.2, compra: 24.2, promo: 28.0, final: 33.4, total: 37.8 };
// Inicio de cada frase de voz (Cristian Cornejo). Se usa en mezclar_talleres.py.
export const VOZ_TALLER = [0.3, 4.1, 7.9, 12.1, 16.1, 20.4, 24.4, 28.2, 33.6];

const CITAS = { MAR: '10:00 Frenos', LUN: '9:30 Aceite', JUE: '11:00 Luces', VIE: '16:00 Correa', 'MIÉ': '12:00 Motor' };
const ORDEN = ['MAR', 'LUN', 'JUE', 'VIE', 'MIÉ'];
const todasLasCitas = () => Object.fromEntries(ORDEN.map((d) => [d, [CITAS[d], 1]]));

const Sello = ({ e, texto, top, color = '#1FA463', rot = -3 }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `scale(${e}) rotate(${rot}deg)`, opacity: clamp01(e * 1.4) }}>
    <div style={{ background: color, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 52, padding: '16px 36px', borderRadius: 999, boxShadow: '0 8px 0 rgba(0,0,0,0.25)' }}>{texto}</div>
  </div>
);

// Celular grande en pantalla (pantalla 476 x 1030, proporción de las capturas 1170 x 2532)
const PW = 476, PH = 1030;
const Telefono = ({ left, top, rot = 0, children }) => (
  <div style={{ position: 'absolute', left, top, width: PW + 24, height: PH + 24, borderRadius: 64, background: '#0B1220', padding: 12, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.5)', transform: `rotate(${rot}deg)` }}>
    <div style={{ position: 'relative', width: PW, height: PH, borderRadius: 52, overflow: 'hidden', background: '#fff' }}>{children}</div>
  </div>
);
const Fondo = () => (
  <>
    <Taller desenfoque={16} />
    <AbsoluteFill style={{ background: 'rgba(27,36,64,0.62)' }} />
  </>
);
const Resalta = ({ x, y, w, h, t }) => (
  <div style={{ position: 'absolute', left: x - 6, top: y - 6, width: (w + 12) * clamp01(t), height: h + 12, border: `5px solid ${C.amarillo}`, borderRadius: 14, background: 'rgba(248,200,5,0.18)', opacity: t > 0 ? 1 : 0 }} />
);

/* ---------------- Escena 3: la página real de registro de talleres ---------------- */
export const EscenaRegistro = () => {
  const f = useCurrentFrame();
  const sube = spring({ frame: f, fps: FPS, config: { damping: 15, stiffness: 110 } });
  const gratis = tw(f, 14, 26) * (1 - tw(f, 58, 64));
  const comuna = tw(f, 60, 72);
  const tarjeta = f >= 62 ? spring({ frame: f - 62, fps: FPS, config: { damping: 14, stiffness: 120 } }) : 0;
  const sello = f >= 18 ? spring({ frame: f - 18, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  const ESP = ['Frenos', 'Suspensión', 'Motor', 'Electricidad', 'Mantención', 'Aire acond.'];
  const elegidas = [0, 1, 3, 4];
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sube) * 1500}px)` }}>
        <Telefono left={130} top={330} rot={-3}>
          <Img src={staticFile('taller_registro.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          <Resalta x={36} y={700} w={404} h={40} t={gratis} />
          <Resalta x={36} y={462} w={404} h={50} t={comuna} />
        </Telefono>
      </div>
      {tarjeta > 0 ? (
        <div style={{ position: 'absolute', left: 430, top: 800, width: 610, transform: `translateX(${(1 - tarjeta) * 700}px) rotate(2deg)`, background: '#fff', borderRadius: 34, padding: '26px 30px', boxShadow: '0 30px 70px rgba(0,0,0,0.4)', border: `5px solid ${C.azul}`, boxSizing: 'border-box' }}>
          <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 34, color: C.azul }}>Tus especialidades</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
            {ESP.map((e, i) => {
              const k = elegidas.indexOf(i);
              const on = k >= 0 && f >= 72 + k * 7;
              return <div key={e} style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 27, padding: '10px 18px', borderRadius: 999, background: on ? C.azul : '#EEF2F8', color: on ? '#fff' : C.gris, transform: `scale(${on && f < 72 + k * 7 + 5 ? 1.12 : 1})` }}>{on ? '✓ ' : ''}{e}</div>;
            })}
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 18, opacity: tw(f, 100, 110) }}>
            <div style={{ fontSize: 34 }}>🕘</div>
            <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 27, color: C.marino }}>Horario: lunes a sábado, 9:00 a 18:00</div>
          </div>
        </div>
      ) : null}
      {sello > 0 ? <Sello e={sello} texto="✓ Registro gratis" top={200} rot={-2} /> : null}
      <Subtitulo palabras={[['Registras', 0], ['tu', 0], ['taller', 0], ['gratis', 1], ['y', 0], ['eliges', 0], ['tus', 0], ['especialidades,', 1], ['servicios', 1], ['y', 0], ['horario', 1]]} desde={6} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 4: tu perfil de taller, para compartir como vitrina ---------------- */
const REDES = [['WhatsApp', '#25D366', '💬'], ['Instagram', '#D6297B', '📷'], ['Facebook', '#1877F2', '👍']];
export const EscenaPerfil = () => {
  const f = useCurrentFrame();
  const sube = spring({ frame: f, fps: FPS, config: { damping: 15, stiffness: 110 } });
  const pulsa = f >= 44 && f < 52 ? 0.93 : 1;
  const sello = f >= 86 ? spring({ frame: f - 86, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  const chip = (t) => <div key={t} style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 26, padding: '8px 16px', borderRadius: 999, background: '#E8F0FF', color: C.azul }}>{t}</div>;
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', left: 130, top: 300, width: 820, transform: `translateY(${(1 - sube) * 1500}px)`, background: '#fff', borderRadius: 40, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.45)' }}>
        <div style={{ height: 150, background: `linear-gradient(120deg, ${C.azul}, ${C.marino})` }} />
        <div style={{ padding: '0 40px 36px' }}>
          <div style={{ width: 150, height: 150, borderRadius: 999, background: C.amarillo, border: '8px solid #fff', marginTop: -80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72 }}>🔧</div>
          <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 52, color: C.marino, marginTop: 10 }}>Tu Taller</div>
          <div style={{ fontFamily: FUENTE, fontWeight: 600, fontSize: 30, color: C.gris }}>📍 Tu comuna · Lun a Sáb 9:00 a 18:00</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>{['Frenos', 'Suspensión', 'Electricidad', 'Mantención'].map(chip)}</div>
          <div style={{ display: 'flex', gap: 16, marginTop: 28 }}>
            <div style={{ flex: 1, textAlign: 'center', background: C.azul, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 32, padding: '20px 0', borderRadius: 20 }}>📅 Agendar hora</div>
            <div style={{ flex: 1, textAlign: 'center', border: `4px solid ${C.azul}`, color: C.azul, fontFamily: FUENTE, fontWeight: 800, fontSize: 30, padding: '16px 0', borderRadius: 20, transform: `scale(${pulsa})`, background: f >= 44 ? '#E8F0FF' : '#fff' }}>↗ Compartir perfil</div>
          </div>
        </div>
      </div>
      {REDES.map(([nombre, color, icono], i) => {
        const e = f >= 52 + i * 6 ? spring({ frame: f - 52 - i * 6, fps: FPS, config: { damping: 11, stiffness: 170 } }) : 0;
        if (e <= 0) return null;
        return (
          <div key={nombre} style={{ position: 'absolute', left: 150 + i * 270, top: 1150, width: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - e) * 120}px) scale(${e})` }}>
            <div style={{ width: 120, height: 120, borderRadius: 34, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, boxShadow: '0 14px 30px rgba(0,0,0,0.35)' }}>{icono}</div>
            <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 30, color: '#fff', marginTop: 10 }}>{nombre}</div>
          </div>
        );
      })}
      {sello > 0 ? <Sello e={sello} texto="Tu vitrina en internet" top={190} color={C.azul} rot={-2} /> : null}
      <Subtitulo palabras={[['Tienes', 0], ['tu', 0], ['propio', 0], ['perfil', 1], ['para', 0], ['compartir', 1], ['en', 0], ['WhatsApp', 0], ['y', 0], ['redes,', 0], ['como', 0], ['tu', 0], ['vitrina', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 5: un conductor publica una falla, el mecánico da su diagnóstico ---------------- */
const DIAG = 'Revisa pastillas y discos de freno. Te puedo atender esta semana.';
export const EscenaFalla = () => {
  const f = useCurrentFrame();
  const vibra = f > 2 && f < 20 ? Math.sin(f * 2.2) * 4 : 0;
  const sobreTel = { c: [-200, -196], m: [-50, -14], mano: 'plana' };
  const telArriba = { c: [-196, -214], m: [-50, -44], mano: 'plana' };
  // lee la falla, piensa, y escribe la respuesta tocando el celular (tres toques) y la envía
  let brazoDer = interpBrazo(POSE.plana, sobreTel, tw(f, 30, 42));
  [46, 58, 70, 88].forEach((g0) => { if (f >= g0 && f < g0 + 10) brazoDer = interpBrazo(sobreTel, telArriba, Math.sin(((f - g0) / 10) * Math.PI)); });
  if (f >= 104) brazoDer = interpBrazo(sobreTel, POSE.plana, tw(f, 104, 116));
  const mira = f < 6 ? [0, 0] : f < 30 ? [0.15, -0.9] : f < 96 ? [-0.2, 0.9] : [0, 0];
  const cabeza = f < 30 ? lerp(0, 3, tw(f, 6, 14)) : f < 96 ? lerp(3, -3, tw(f, 30, 40)) : lerp(-3, 0, tw(f, 96, 106));
  const animo = f < 26 ? 0.45 : f < 92 ? 0.6 : lerp(0.6, 1, tw(f, 92, 102));
  const parp = [22, 80].some((b) => f >= b && f < b + 5) ? 1 : 0;
  const p = { animo, habla: 0, mirada: mira, cabeza, brazoDer, brazoIzq: POSE.descansa, parpadeo: parp };
  const tarjeta = f >= 4 ? spring({ frame: f - 4, fps: FPS, config: { damping: 12, stiffness: 150 } }) : 0;
  const resp = f >= 40 ? spring({ frame: f - 40, fps: FPS, config: { damping: 13, stiffness: 140 } }) : 0;
  const letras = Math.round(DIAG.length * clamp01((f - 46) / 38));
  const enviado = f >= 92;
  const pulsa = f >= 88 && f < 96 ? 0.92 : 1;
  const tarjetaBase = { width: 840, background: '#fff', borderRadius: 30, padding: '20px 28px', boxShadow: '0 20px 50px rgba(0,0,0,0.28)', boxSizing: 'border-box' };
  return (
    <AbsoluteFill>
      <Taller frame={f + 200} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><Mecanico frame={f + 200} p={p} /></g>
        <Banco>
          <Tornillo x={760} y={MESON_Y + 14} />
          <LlaveMesa x={330} y={MESON_Y + 40} />
          <g transform={`translate(${vibra},0)`}><CelularMesa x={TEL_X} y={MESON_Y + 32} /></g>
          {f > 2 && f < 20 ? (
            <g stroke={C.amarillo} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5 + 0.5 * Math.sin(f / 2)}>
              <path d={`M${TEL_X - 78} ${MESON_Y + 12} q-14 -14 0 -30`} /><path d={`M${TEL_X + 78} ${MESON_Y + 12} q14 -14 0 -30`} />
            </g>
          ) : null}
        </Banco>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><BrazosMecanico frame={f + 200} p={p} /></g>
      </svg>
      {tarjeta > 0 ? (
        <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${tarjeta})`, opacity: clamp01(tarjeta * 1.4) }}>
          <div style={{ ...tarjetaBase, display: 'flex', gap: 22, alignItems: 'center' }}>
            <div style={{ width: 84, height: 84, borderRadius: 22, background: '#E5483A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46 }}>🚗</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 24, color: '#E5483A', letterSpacing: 1 }}>FALLA PUBLICADA EN TU COMUNA</div>
              <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: C.marino }}>«Me suena un chirrido al frenar»</div>
            </div>
          </div>
        </div>
      ) : null}
      {resp > 0 ? (
        <div style={{ position: 'absolute', top: 318, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - resp) * -40}px)`, opacity: clamp01(resp * 1.4) }}>
          <div style={{ ...tarjetaBase, border: `5px solid ${C.azul}`, display: 'flex', gap: 18, alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 24, color: C.azul, letterSpacing: 1 }}>TU DIAGNÓSTICO</div>
              <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 28, color: C.marino, minHeight: 72 }}>{DIAG.slice(0, Math.max(0, letras))}</div>
            </div>
            <div style={{ transform: `scale(${pulsa})`, background: enviado ? '#1FA463' : C.azul, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 28, padding: '14px 20px', borderRadius: 16 }}>{enviado ? '✓ Enviado' : 'Enviar'}</div>
          </div>
        </div>
      ) : null}
      <Subtitulo palabras={[['Ves', 0], ['las', 0], ['fallas', 1], ['que', 0], ['publican', 0], ['los', 0], ['conductores,', 0], ['das', 0], ['tu', 0], ['diagnóstico', 1], ['y', 0], ['ganas', 0], ['clientes', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 6: llega una cita, la confirma y la agenda de la pared se llena ---------------- */
const TEL_X = 480; // celular sobre el banco (pantalla)
export const EscenaCita = () => {
  const f = useCurrentFrame();
  const vibra = f > 2 && f < 22 ? Math.sin(f * 2.2) * 4 : 0;
  const sobreTel = { c: [-200, -196], m: [-50, -14], mano: 'plana' };
  const telArriba = { c: [-196, -214], m: [-50, -50], mano: 'plana' };
  let brazoDer = interpBrazo(POSE.plana, sobreTel, tw(f, 16, 30));
  if (f >= 32 && f < 46) brazoDer = interpBrazo(sobreTel, telArriba, Math.sin(clamp01((f - 32) / 12) * Math.PI));
  if (f >= 54) brazoDer = interpBrazo(sobreTel, POSE.plana, tw(f, 54, 68));
  const confirmada = f >= 40;
  const citas = {};
  ORDEN.forEach((d, i) => {
    const a = i === 0 ? 46 : 64 + (i - 1) * 9;
    if (f >= a) citas[d] = [CITAS[d], tw(f, a, a + (i === 0 ? 14 : 8))];
  });
  const brillo = tw(f, 44, 50) * (1 - tw(f, 104, 112)) * (0.6 + 0.4 * Math.sin(f / 3));
  const mira = f < 44 ? [-0.75, 0.85] : f < 102 ? [-0.95, -0.1] : [0, 0];
  const cabeza = f < 44 ? -4 : f < 102 ? -6 : lerp(-6, 0, tw(f, 102, 112));
  const animo = f < 40 ? 0.6 : lerp(0.6, 1, tw(f, 40, 52));
  const parp = [26, 90].some((b) => f >= b && f < b + 5) ? 1 : 0;
  const p = { animo, habla: 0, mirada: mira, cabeza, brazoDer, brazoIzq: POSE.descansa, parpadeo: parp };
  const aviso = f >= 4 ? spring({ frame: f - 4, fps: FPS, config: { damping: 11, stiffness: 160 } }) * (1 - tw(f, 60, 68)) : 0;
  const pulsa = f >= 36 && f < 44 ? 0.92 : 1;
  return (
    <AbsoluteFill>
      <Taller frame={f + 300} citas={citas} brillo={brillo} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><Mecanico frame={f + 300} p={p} /></g>
        <Banco>
          <Tornillo x={760} y={MESON_Y + 14} />
          <LlaveMesa x={330} y={MESON_Y + 40} />
          <g transform={`translate(${vibra},0)`}><CelularMesa x={TEL_X} y={MESON_Y + 32} /></g>
          {f > 2 && f < 22 ? (
            <g stroke={C.amarillo} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5 + 0.5 * Math.sin(f / 2)}>
              <path d={`M${TEL_X - 78} ${MESON_Y + 12} q-14 -14 0 -30`} /><path d={`M${TEL_X + 78} ${MESON_Y + 12} q14 -14 0 -30`} />
            </g>
          ) : null}
        </Banco>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><BrazosMecanico frame={f + 300} p={p} /></g>
      </svg>
      {aviso > 0 ? (
        <div style={{ position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${aviso})`, opacity: clamp01(aviso * 1.4) }}>
          <div style={{ width: 760, background: '#fff', borderRadius: 34, padding: '26px 32px', boxShadow: '0 24px 60px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: 24, boxSizing: 'border-box' }}>
            <div style={{ width: 92, height: 92, borderRadius: 24, background: C.azul, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52 }}>📅</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: C.marino }}>Nueva hora</div>
              <div style={{ fontFamily: FUENTE, fontWeight: 600, fontSize: 30, color: C.gris }}>Martes 10:00 · Frenos</div>
            </div>
            <div style={{ transform: `scale(${pulsa})`, background: confirmada ? '#1FA463' : C.azul, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 30, padding: '16px 22px', borderRadius: 18 }}>{confirmada ? '✓ Lista' : 'Confirmar'}</div>
          </div>
        </div>
      ) : null}
      <Subtitulo palabras={[['Tus', 0], ['clientes', 0], ['de', 0], ['siempre', 0], ['también', 0], ['te', 0], ['agendan', 1], ['por', 0], ['Repuestop,', 1], ['y', 0], ['tú', 0], ['solo', 0], ['confirmas', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 7: compra los repuestos por patente (grabación real) ---------------- */
export const EscenaCompra = () => {
  const f = useCurrentFrame();
  const sube = spring({ frame: f, fps: FPS, config: { damping: 15, stiffness: 110 } });
  const sello = f >= 66 ? spring({ frame: f - 66, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  const estilo = { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' };
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sube) * 1500}px)` }}>
        <Telefono left={290} top={300} rot={3}>
          <Sequence from={0} durationInFrames={60}><OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={S(3.0)} muted style={estilo} /></Sequence>
          <Sequence from={60}><OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={S(8.2)} muted style={estilo} /></Sequence>
        </Telefono>
      </div>
      {sello > 0 ? <Sello e={sello} texto="✓ Repuestos para tus trabajos" top={190} color={C.azul} rot={-2} /> : null}
      <Subtitulo palabras={[['Y', 0], ['compras', 0], ['los', 0], ['repuestos', 1], ['para', 0], ['tus', 0], ['trabajos', 1], ['en', 0], ['el', 0], ['mismo', 0], ['lugar', 0]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 8: promoción de 1 mes gratis (términos legales de repuestop.cl, letras D y H) ---------------- */
export const EscenaPromo = () => {
  const f = useCurrentFrame();
  const sube = spring({ frame: f, fps: FPS, config: { damping: 13, stiffness: 120 } });
  const regalo = 1 + Math.sin(f / 4) * 0.06;
  const n25 = Math.round(25 * tw(f, 34, 78));
  const n10 = Math.round(10 * tw(f, 88, 118));
  const fila = (icono, texto, n, total, listo) => (
    <div style={{ background: '#F3F6FB', borderRadius: 24, padding: '20px 24px', marginTop: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 46 }}>{icono}</div>
        <div style={{ flex: 1, fontFamily: FUENTE, fontWeight: 800, fontSize: 34, color: C.marino }}>{texto}</div>
        <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: listo ? '#1FA463' : C.azul }}>{listo ? '✓' : `${n}/${total}`}</div>
      </div>
      <div style={{ height: 16, borderRadius: 8, background: '#DCE3EE', marginTop: 14, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(n / total) * 100}%`, background: listo ? '#1FA463' : C.azul, borderRadius: 8 }} />
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', left: 110, top: 260, width: 860, transform: `translateY(${(1 - sube) * 1500}px)`, background: '#fff', borderRadius: 44, padding: '36px 40px', boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.45)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ fontSize: 110, transform: `scale(${regalo}) rotate(${Math.sin(f / 5) * 6}deg)` }}>🎁</div>
          <div>
            <div style={{ display: 'inline-block', background: C.amarillo, color: C.marino, fontFamily: FUENTE, fontWeight: 800, fontSize: 64, padding: '6px 26px', borderRadius: 18 }}>1 MES GRATIS</div>
            <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: C.gris, marginTop: 8 }}>del servicio para tu taller</div>
          </div>
        </div>
        {fila('👥', 'Invita 25 clientes con tu link', n25, 25, f >= 80)}
        <div style={{ textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 34, color: C.gris, marginTop: 14 }}>o</div>
        {fila('📦', 'Haz 10 encargos de repuestos', n10, 10, f >= 120)}
        <div style={{ fontFamily: FUENTE, fontWeight: 600, fontSize: 22, color: '#7A869A', marginTop: 20, textAlign: 'center' }}>Clientes registrados con correo verificado. Condiciones en repuestop.cl</div>
      </div>
      {f >= 122 ? <Confeti frame={f - 122} /> : null}
      <Subtitulo palabras={[['Y', 0], ['si', 0], ['invitas', 0], ['a', 0], ['25', 1], ['clientes', 0], ['con', 0], ['tu', 0], ['link,', 0], ['o', 0], ['haces', 0], ['10', 1], ['encargos,', 0], ['ganas', 0], ['un', 0], ['mes', 1], ['gratis', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 9: entra un cliente, pulgar arriba y la dirección ---------------- */
export const EscenaFinal = () => {
  const f = useCurrentFrame();
  const camina = tw(f, 0, 40);
  const px = lerp(1300, 895, camina);
  const pulgar = { c: [-205, -228], m: [-92, -392], mano: 'pulgar' };
  const brazoDer = f >= 50 ? interpBrazo(POSE.plana, pulgar, tw(f, 50, 66)) : POSE.plana;
  const mira = f < 8 ? [0, 0] : f < 48 ? [0.95, 0.15] : [0, 0];
  const cabeza = f < 8 ? 0 : f < 48 ? lerp(0, 6, tw(f, 8, 18)) : lerp(6, 0, tw(f, 48, 58));
  const parp = [70, 118].some((b) => f >= b && f < b + 5) ? 1 : 0;
  const p = { animo: 1, habla: 0, mirada: mira, cabeza, brazoDer, brazoIzq: POSE.descansa, parpadeo: parp };
  const esPulgar = brazoDer.mano === 'pulgar';
  const web = f >= 66 ? spring({ frame: f - 66, fps: FPS, config: { damping: 12, stiffness: 150 } }) : 0;
  return (
    <AbsoluteFill>
      <Taller frame={f + 420} citas={todasLasCitas()} brillo={0} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(${px},1310) scale(1.18)`}><Persona frame={f} animo={camina < 1 ? 0.7 : 1} camina={camina < 1} /></g>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><Mecanico frame={f + 420} p={p} /></g>
        <Banco>
          <Tornillo x={760} y={MESON_Y + 14} />
          <LlaveMesa x={330} y={MESON_Y + 40} />
          <CelularMesa x={TEL_X} y={MESON_Y + 32} />
        </Banco>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}>
          <BrazosMecanico frame={f + 420} p={esPulgar ? { ...p, brazoDer: { ...brazoDer, mano: 'nada' } } : p} />
          {esPulgar ? <ManoPulgar x={brazoDer.m[0]} y={brazoDer.m[1] + 6} rot={ang(brazoDer.c, brazoDer.m) + 90} /> : null}
        </g>
      </svg>
      {f >= 56 ? <Confeti frame={f - 56} /> : null}
      {web > 0 ? (
        <div style={{ position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${web})` }}>
          <div style={{ background: '#fff', border: `6px solid ${C.azul}`, color: C.azul, fontFamily: FUENTE, fontWeight: 800, fontSize: 54, padding: '16px 36px', borderRadius: 999, boxShadow: '0 10px 0 rgba(15,78,194,0.25)' }}>repuestop.cl/taller/registro</div>
        </div>
      ) : null}
      <Subtitulo palabras={[['Registrar', 0], ['tu', 0], ['taller', 0], ['es', 0], ['gratis.', 1], ['Sé', 0], ['de', 0], ['los', 0], ['primeros', 1], ['de', 0], ['tu', 0], ['comuna', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

export const ReelTalleres = () => (
  <AbsoluteFill style={{ background: C.marino }}>
    <Sequence from={0} durationInFrames={S(TK.registro) + 2}><EscenaTaller /></Sequence>
    <Sequence from={S(TK.registro)} durationInFrames={S(TK.perfil) - S(TK.registro)}><EscenaRegistro /></Sequence>
    <Sequence from={S(TK.perfil)} durationInFrames={S(TK.falla) - S(TK.perfil)}><EscenaPerfil /></Sequence>
    <Sequence from={S(TK.falla)} durationInFrames={S(TK.cita) - S(TK.falla)}><EscenaFalla /></Sequence>
    <Sequence from={S(TK.cita)} durationInFrames={S(TK.compra) - S(TK.cita)}><EscenaCita /></Sequence>
    <Sequence from={S(TK.compra)} durationInFrames={S(TK.promo) - S(TK.compra)}><EscenaCompra /></Sequence>
    <Sequence from={S(TK.promo)} durationInFrames={S(TK.final) - S(TK.promo)}><EscenaPromo /></Sequence>
    <Sequence from={S(TK.final)} durationInFrames={S(TK.total) - S(TK.final)}><EscenaFinal /></Sequence>
  </AbsoluteFill>
);
export const REEL_TALLERES_FRAMES = S(TK.total);
