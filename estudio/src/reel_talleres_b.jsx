// REEL TALLERES — escenas 3 a 10 (3 registro y especialidades, 4 perfil para compartir, 5 fallas, 6 cita, 7 repuestos, 8 precio y primer mes gratis, 9 otro mes gratis, 10 cierre) y reel completo. Las escenas 1 y 2 (gancho v2 aprobado el 29-nov) están en reel_talleres.jsx.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Subtitulo, Persona } from './prueba_patente.jsx';
import { Confeti } from './reel_patente.jsx';
import { FPS, S, tw, ang, MESON_Y, CINTURA_Y, ESCALA, CelularMesa, interpBrazo } from './reel_tiendas.jsx';
import { ManoPulgar } from './reel_tiendas_b.jsx';
import { Taller, Banco, Tornillo, LlaveMesa, Mecanico, BrazosMecanico, POSE, EscenaTaller } from './reel_talleres.jsx';

// Tiempos del reel (segundos). Se ajustan cuando estén las voces.
export const TK = { registro: 7.6, perfil: 11.8, falla: 15.8, cita: 20.8, compra: 24.8, precio: 28.6, promo: 35.4, final: 40.8, total: 45.2 };
// Inicio de cada frase de voz (Cristian Cornejo). Se usa en mezclar_talleres.py.
export const VOZ_TALLER = [0.3, 4.1, 7.9, 12.1, 16.1, 21.0, 25.0, 28.8, 35.6, 41.0];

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


// Captura real dentro del celular (todas las capturas móviles tienen la proporción de la pantalla)
const Pantalla = ({ src, op = 1, y = 0 }) => (
  <Img src={staticFile(src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', opacity: op, transform: `translateY(${y}px)` }} />
);
const Ejemplo = ({ top, left }) => (
  <div style={{ position: 'absolute', top, left, background: 'rgba(255,255,255,0.92)', color: C.gris, fontFamily: FUENTE, fontWeight: 700, fontSize: 24, padding: '6px 16px', borderRadius: 999 }}>Taller de ejemplo</div>
);

/* ---------------- Escena 3: la página real de registro de talleres ---------------- */
export const EscenaRegistro = () => {
  const f = useCurrentFrame();
  const sube = spring({ frame: f, fps: FPS, config: { damping: 15, stiffness: 110 } });
  const gratis = tw(f, 14, 26) * (1 - tw(f, 40, 46));
  const cambio = tw(f, 46, 56);
  const precios = tw(f, 66, 80);
  const sello = f >= 18 ? spring({ frame: f - 18, fps: FPS, config: { damping: 10, stiffness: 160 } }) * (1 - tw(f, 50, 56)) : 0;
  const sello2 = f >= 70 ? spring({ frame: f - 70, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sube) * 1500}px)` }}>
        <Telefono left={290} top={330} rot={-2}>
          <Pantalla src="taller_registro.png" />
          <Resalta x={36} y={700} w={404} h={40} t={gratis} />
          <Pantalla src="talleres/perfil_servicios.jpg" op={cambio} />
          {precios > 0 ? <Resalta x={268} y={92} w={150} h={548} t={precios} /> : null}
        </Telefono>
      </div>
      {sello > 0 ? <Sello e={sello} texto="✓ Registro gratis" top={200} rot={-2} /> : null}
      {sello2 > 0 ? <Sello e={sello2} texto="Tus servicios con precio" top={200} color={C.azul} rot={-2} /> : null}
      <Subtitulo palabras={[['Registras', 0], ['tu', 0], ['taller', 0], ['gratis', 1], ['y', 0], ['publicas', 0], ['tus', 0], ['servicios', 1], ['con', 0], ['sus', 0], ['precios', 1]]} desde={6} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 4: tu perfil de taller, para compartir como vitrina ---------------- */
const REDES = [['WhatsApp', '#25D366', '💬'], ['Instagram', '#D6297B', '📷'], ['Facebook', '#1877F2', '👍']];
export const EscenaPerfil = () => {
  const f = useCurrentFrame();
  const tarjeta = spring({ frame: f, fps: FPS, config: { damping: 13, stiffness: 140 } }) * (1 - tw(f, 34, 42));
  const sube = f >= 34 ? spring({ frame: f - 34, fps: FPS, config: { damping: 15, stiffness: 110 } }) : 0;
  const anillo = f >= 58 && f < 78 ? (f - 58) / 20 : 0;
  const sello = f >= 6 ? spring({ frame: f - 6, fps: FPS, config: { damping: 10, stiffness: 160 } }) * (1 - tw(f, 36, 42)) : 0;
  const sello2 = f >= 90 ? spring({ frame: f - 90, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  return (
    <AbsoluteFill>
      <Fondo />
      {tarjeta > 0.01 ? (
        <div style={{ position: 'absolute', left: 120, top: 640, width: 840, transform: `scale(${tarjeta})`, borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', border: `6px solid ${C.amarillo}` }}>
          <Img src={staticFile('talleres/dir_card.png')} style={{ width: '100%', display: 'block' }} />
        </div>
      ) : null}
      {sello > 0 ? <Sello e={sello} texto="Te encuentran en el buscador" top={430} color={C.azul} rot={-2} /> : null}
      {f >= 34 ? (
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sube) * 1500}px)` }}>
          <Telefono left={110} top={330} rot={-2}>
            <Pantalla src="talleres/perfil_top.jpg" />
            {anillo > 0 ? <div style={{ position: 'absolute', left: 384 - 40 * (1 + anillo), top: 108 - 40 * (1 + anillo), width: 80 * (1 + anillo), height: 80 * (1 + anillo), borderRadius: 999, border: `6px solid ${C.amarillo}`, opacity: 1 - anillo }} /> : null}
          </Telefono>
          <Ejemplo top={1372} left={250} />
        </div>
      ) : null}
      {REDES.map(([nombre, color, icono], i) => {
        const e = f >= 66 + i * 6 ? spring({ frame: f - 66 - i * 6, fps: FPS, config: { damping: 11, stiffness: 170 } }) : 0;
        if (e <= 0) return null;
        return (
          <div key={nombre} style={{ position: 'absolute', left: 690, top: 560 + i * 230, width: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateX(${(1 - e) * 200}px) scale(${e})` }}>
            <div style={{ width: 130, height: 130, borderRadius: 36, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, boxShadow: '0 14px 30px rgba(0,0,0,0.35)' }}>{icono}</div>
            <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 30, color: '#fff', marginTop: 10 }}>{nombre}</div>
          </div>
        );
      })}
      {sello2 > 0 ? <Sello e={sello2} texto="Tu vitrina en internet" top={190} color={C.azul} rot={-2} /> : null}
      <Subtitulo palabras={[['Tienes', 0], ['tu', 0], ['propio', 0], ['perfil', 1], ['para', 0], ['compartir', 1], ['en', 0], ['WhatsApp', 0], ['y', 0], ['redes,', 0], ['como', 0], ['tu', 0], ['vitrina', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 5: un conductor publica una falla, el mecánico da su diagnóstico ---------------- */
const DIAG = 'Revisa pastillas y discos de freno. Te puedo atender esta semana.';
export const EscenaFalla = () => {
  const f = useCurrentFrame();
  // 1) la falla del conductor  2) el taller escribe su diagnóstico  3) diagnóstico enviado
  const sube = spring({ frame: f, fps: FPS, config: { damping: 15, stiffness: 110 } });
  const desc = tw(f, 14, 28);
  const form = f >= 52 ? spring({ frame: f - 52, fps: FPS, config: { damping: 14, stiffness: 120 } }) : 0;
  const pulsa = f >= 92 && f < 100 ? 0.97 : 1;
  const ver = tw(f, 100, 110);
  const sello = f >= 6 ? spring({ frame: f - 6, fps: FPS, config: { damping: 10, stiffness: 160 } }) * (1 - tw(f, 50, 56)) : 0;
  const sello2 = f >= 56 ? spring({ frame: f - 56, fps: FPS, config: { damping: 10, stiffness: 160 } }) * (1 - tw(f, 100, 106)) : 0;
  const sello3 = f >= 106 ? spring({ frame: f - 106, fps: FPS, config: { damping: 10, stiffness: 160 } }) : 0;
  const exclusivo = f >= 20 ? spring({ frame: f - 20, fps: FPS, config: { damping: 10, stiffness: 150 } }) : 0;
  const tarjeta = { position: 'absolute', left: 50, width: 980, borderRadius: 30, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 90px rgba(0,0,0,0.55)', border: '5px solid #fff' };
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sube) * 1500}px)`, opacity: 1 - tw(f, 56, 66) * 0.6 }}>
        <Telefono left={290} top={330} rot={-2}>
          <Pantalla src="talleres/falla12.jpg" />
          <Resalta x={18} y={594} w={440} h={200} t={desc} />
        </Telefono>
      </div>
      {form > 0 && ver < 1 ? (
        <div style={{ ...tarjeta, top: 400, transform: `translateY(${(1 - form) * 1200}px)`, opacity: 1 - ver }}>
          <Img src={staticFile('talleres/diag_form.png')} style={{ width: '100%', display: 'block', transform: `scale(${pulsa})` }} />
        </div>
      ) : null}
      {ver > 0 ? (
        <div style={{ ...tarjeta, top: 420, opacity: ver, transform: `scale(${lerp(0.94, 1, ver)})`, border: '6px solid #1FA463' }}>
          <Img src={staticFile('talleres/diag_ver.png')} style={{ width: '100%', display: 'block' }} />
        </div>
      ) : null}
      {sello > 0 ? <Sello e={sello} texto="🚗 Un conductor publicó su falla" top={190} color="#E5483A" rot={-2} /> : null}
      {sello2 > 0 ? <Sello e={sello2} texto="🔧 Tú escribes tu diagnóstico" top={190} color={C.azul} rot={-2} /> : null}
      {sello3 > 0 ? <Sello e={sello3} texto="✓ Le llega al conductor" top={190} rot={-2} /> : null}
      {exclusivo > 0 ? <Sello e={exclusivo} texto="🔒 Exclusivo para talleres" top={1290} color={C.marino} rot={-2} /> : null}
      <Subtitulo palabras={[['Solo', 1], ['los', 0], ['talleres', 1], ['acreditados', 1], ['pueden', 0], ['diagnosticar', 0], ['las', 0], ['fallas', 1], ['que', 0], ['publican', 0], ['los', 0], ['conductores', 0]]} desde={4} />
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

/* ---------------- Escena 8: precio del servicio y primer mes gratis (términos legales de repuestop.cl, letra D) ---------------- */
const INCLUYE = [['🔎', 'Apareces en el buscador'], ['📅', 'Recibes citas en línea'], ['🔧', 'Diagnosticas las fallas']];
export const EscenaPrecio = () => {
  const f = useCurrentFrame();
  const sube = spring({ frame: f, fps: FPS, config: { damping: 13, stiffness: 120 } });
  const gratis = f >= 96 ? spring({ frame: f - 96, fps: FPS, config: { damping: 10, stiffness: 150 } }) : 0;
  const regalo = 1 + Math.sin(f / 4) * 0.06;
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', left: 110, top: 230, width: 860, transform: `translateY(${(1 - sube) * 1500}px)`, background: '#fff', borderRadius: 44, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.5)' }}>
        <div style={{ background: C.azul, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 42, textAlign: 'center', padding: '22px 20px' }}>Servicio Diagnóstico para talleres</div>
        <div style={{ textAlign: 'center', fontFamily: FUENTE, color: C.marino, paddingTop: 18 }}>
          <span style={{ fontWeight: 800, fontSize: 140, letterSpacing: -4 }}>$20.000</span>
          <span style={{ fontWeight: 700, fontSize: 48, color: C.gris }}> al mes</span>
          <div style={{ fontWeight: 600, fontSize: 28, color: C.gris, marginTop: -8 }}>IVA incluido · por 30 días</div>
        </div>
        <div style={{ padding: '26px 60px 38px' }}>
          {INCLUYE.map(([icono, texto], i) => {
            const e = f >= 20 + i * 14 ? spring({ frame: f - 20 - i * 14, fps: FPS, config: { damping: 12, stiffness: 160 } }) : 0;
            return (
              <div key={texto} style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 18, opacity: clamp01(e * 1.4), transform: `translateX(${(1 - e) * 120}px)` }}>
                <div style={{ fontSize: 48 }}>{icono}</div>
                <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 40, color: C.marino }}>{texto}</div>
              </div>
            );
          })}
        </div>
      </div>
      {gratis > 0 ? (
        <div style={{ position: 'absolute', left: 90, top: 1010, width: 900, transform: `scale(${gratis}) rotate(-2deg)`, background: C.amarillo, borderRadius: 36, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 22, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(0,0,0,0.45)' }}>
          <div style={{ fontSize: 100, transform: `scale(${regalo}) rotate(${Math.sin(f / 5) * 6}deg)` }}>🎁</div>
          <div>
            <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 62, color: C.marino, lineHeight: 1.05 }}>PRIMER MES GRATIS</div>
            <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: C.marino, marginTop: 8 }}>para los primeros 100 talleres acreditados</div>
          </div>
        </div>
      ) : null}
      <Subtitulo palabras={[['Cuesta', 0], ['$20.000', 1], ['al', 0], ['mes,', 0], ['y', 0], ['los', 0], ['primeros', 1], ['100', 1], ['talleres', 0], ['tienen', 0], ['el', 0], ['primer', 1], ['mes', 1], ['gratis', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 9: otro mes gratis (términos legales de repuestop.cl, letras D y H) ---------------- */
export const EscenaPromo = () => {
  const f = useCurrentFrame();
  const baja = spring({ frame: f, fps: FPS, config: { damping: 13, stiffness: 120 } });
  const qr = f >= 10 ? spring({ frame: f - 10, fps: FPS, config: { damping: 14, stiffness: 120 } }) : 0;
  const filas = f >= 24 ? spring({ frame: f - 24, fps: FPS, config: { damping: 14, stiffness: 120 } }) : 0;
  const regalo = 1 + Math.sin(f / 4) * 0.06;
  const n25 = Math.round(25 * tw(f, 36, 84));
  const n10 = Math.round(10 * tw(f, 92, 124));
  const fila = (icono, texto, n, total, listo) => (
    <div style={{ background: '#fff', borderRadius: 24, padding: '16px 22px', boxShadow: '0 12px 30px rgba(0,0,0,0.25)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ fontSize: 40 }}>{icono}</div>
        <div style={{ flex: 1, fontFamily: FUENTE, fontWeight: 800, fontSize: 32, color: C.marino }}>{texto}</div>
        <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 34, color: listo ? '#1FA463' : C.azul }}>{listo ? '✓' : `${n}/${total}`}</div>
      </div>
      <div style={{ height: 14, borderRadius: 7, background: '#DCE3EE', marginTop: 12, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(n / total) * 100}%`, background: listo ? '#1FA463' : C.azul }} />
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Fondo />
      <div style={{ position: 'absolute', left: 110, top: 190, width: 860, transform: `translateY(${(1 - baja) * -500}px)`, background: C.amarillo, borderRadius: 34, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 22, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.35)' }}>
        <div style={{ fontSize: 96, transform: `scale(${regalo}) rotate(${Math.sin(f / 5) * 6}deg)` }}>🎁</div>
        <div>
          <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 64, color: C.marino, lineHeight: 1 }}>+1 MES GRATIS</div>
          <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: C.marino, marginTop: 6 }}>súmalo a tu servicio Diagnóstico</div>
        </div>
      </div>
      {qr > 0 ? (
        <div style={{ position: 'absolute', left: 250, top: 430, width: 580, transform: `scale(${qr}) rotate(-2deg)`, background: '#fff', borderRadius: 30, padding: 10, boxShadow: '0 30px 80px rgba(0,0,0,0.45)' }}>
          <Img src={staticFile('talleres/invitar_qr_blur.png')} style={{ width: '100%', display: 'block', borderRadius: 22 }} />
        </div>
      ) : null}
      {filas > 0 ? (
        <div style={{ position: 'absolute', left: 110, top: 930, width: 860, opacity: clamp01(filas * 1.4), transform: `translateY(${(1 - filas) * 60}px)` }}>
          {fila('👥', 'Invita 25 clientes con tu código', n25, 25, f >= 86)}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}><div style={{ background: C.marino, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 34, padding: '4px 26px', borderRadius: 999 }}>o</div></div>
          {fila('📦', 'Haz 10 encargos de repuestos', n10, 10, f >= 126)}
          <div style={{ fontFamily: FUENTE, fontWeight: 600, fontSize: 22, color: '#E3E8F0', marginTop: 14, textAlign: 'center' }}>Clientes con correo verificado y encargos no cancelados. Condiciones en repuestop.cl</div>
        </div>
      ) : null}
      {f >= 128 ? <Confeti frame={f - 128} /> : null}
      <Subtitulo palabras={[['Y', 0], ['si', 0], ['invitas', 0], ['a', 0], ['25', 1], ['clientes', 0], ['o', 0], ['haces', 0], ['10', 1], ['encargos,', 0], ['sumas', 0], ['otro', 1], ['mes', 1], ['gratis', 1]]} desde={4} />
    </AbsoluteFill>
  );
};

/* ---------------- Escena 10: entra un cliente, pulgar arriba y la dirección ---------------- */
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
    <Sequence from={S(TK.compra)} durationInFrames={S(TK.precio) - S(TK.compra)}><EscenaCompra /></Sequence>
    <Sequence from={S(TK.precio)} durationInFrames={S(TK.promo) - S(TK.precio)}><EscenaPrecio /></Sequence>
    <Sequence from={S(TK.promo)} durationInFrames={S(TK.final) - S(TK.promo)}><EscenaPromo /></Sequence>
    <Sequence from={S(TK.final)} durationInFrames={S(TK.total) - S(TK.final)}><EscenaFinal /></Sequence>
  </AbsoluteFill>
);
export const REEL_TALLERES_FRAMES = S(TK.total);
