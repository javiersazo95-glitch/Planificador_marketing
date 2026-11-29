// Portadas (miniaturas) de los reels de la serie «Tu negocio en RepuesTop», estilo de la portada A aprobada.
// 1080x1920; lo importante queda en la franja central (perfil de Instagram 3:4 y 4:5).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Img, staticFile, delayRender, continueRender } from 'remotion';
import { C } from './prueba_patente.jsx';
import { Local, Meson, MESON_Y, CINTURA_Y, ESCALA, Cuaderno, Lapiz, CajaFiltro, CelularMesa, Repuestero, BrazosRepuestero, POSE, Flecha } from './reel_tiendas.jsx';
import { Mecanico, BrazosMecanico } from './reel_talleres.jsx';
import { Fachada, Piernas, Conductor, Ruedas } from './reel_talleres_gancho.jsx';
import { AutoLado } from './tomas_r1.jsx';

const LETRA = "'Plus Jakarta Sans','Segoe UI',sans-serif";
// tipografías de la marca (las mismas de las portadas de publicaciones)
const useFuentes = () => {
  const [espera] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Plus+Jakarta+Sans:wght@700;800&display=swap';
    l.onload = () => Promise.all([document.fonts.load("800 100px 'Plus Jakarta Sans'"), document.fonts.load('700 80px Montserrat')]).then(() => continueRender(espera));
    l.onerror = () => continueRender(espera);
    document.head.appendChild(l);
  }, [espera]);
};

// muestra una zona (vx, vy, vw) de una escena de 1080x1920 dentro del recuadro
const PX = 60, PY = 800, PW = 960, PH = 880;
const Ventana = ({ vx, vy, vw, children }) => {
  const k = PW / vw;
  return (
    <div style={{ position: 'absolute', left: PX - 10, top: PY - 10, width: PW, height: PH, border: '10px solid #fff', borderRadius: 60, overflow: 'hidden', boxShadow: '0 30px 70px rgba(27,36,64,0.28)', background: '#DCE5F2' }}>
      <div style={{ position: 'absolute', left: -vx * k, top: -vy * k, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
  );
};

const Portada = ({ quien, linea1, destacado, cierre = '', children }) => {
  useFuentes();
  return (
    <AbsoluteFill style={{ background: '#fff', fontFamily: LETRA, color: C.marino }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('portadas/patron_azul.svg')})`, backgroundSize: '420px' }} />
      <div style={{ position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
        <Img src={staticFile('logo_icono.svg')} style={{ height: 76 }} />
        <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 58, letterSpacing: -1, color: C.gris }}>Repues<span style={{ color: C.azul }}>Top</span></span>
      </div>
      <div style={{ position: 'absolute', top: 420, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: C.azul, color: '#fff', fontWeight: 800, fontSize: 38, letterSpacing: 3, padding: '12px 34px', borderRadius: 999 }}>{quien}</div>
      </div>
      <div style={{ position: 'absolute', top: 510, left: 30, right: 30, textAlign: 'center', fontWeight: 800, fontSize: 112, lineHeight: 1.08, letterSpacing: -3 }}>
        <div>{linea1}</div>
        <div><span style={{ background: 'linear-gradient(transparent 60%,#F8C805 60%,#F8C805 94%,transparent 94%)', padding: '0 2px' }}>{destacado}</span>{cierre}</div>
      </div>
      {children}
    </AbsoluteFill>
  );
};

export const PortadaTiendas = () => {
  const p = { animo: 1, habla: 0, mirada: [0, 0], cabeza: 0, brazoDer: POSE.apoya, brazoIzq: { c: [212, -262], m: [226, -432], mano: 'indice' }, parpadeo: 0 };
  const lienzo = { position: 'absolute', inset: 0 };
  return (
    <Portada quien="TIENDAS DE REPUESTOS" linea1="¿Quieres" destacado="vender más" cierre="?">
      <Ventana vx={0} vy={338} vw={1080}>
        <Local />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <rect width={1080} height={1920} fill="#EEF4FD" opacity={0.8} />
          <Flecha t={1} />
          <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><Repuestero frame={0} p={p} /></g>
          <Meson>
            <CajaFiltro x={70} y={MESON_Y + 2} />
            <Cuaderno cx={690} cy={MESON_Y + 6} vuelta={0} />
            <Lapiz x={860} y={MESON_Y + 50} />
            <CelularMesa x={395} y={MESON_Y + 30} />
          </Meson>
          <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><BrazosRepuestero frame={0} p={p} /></g>
        </svg>
      </Ventana>
    </Portada>
  );
};

const MEC = { x: 590, y: 876, s: 0.53 }, AUTO = { x: 530, y: 1405, s: 1.5 };
export const PortadaTalleres = () => {
  const p = { animo: 0.12, habla: 0, mirada: [0.7, 0.5], cabeza: 5, brazoDer: { c: [-250, -390], m: [-300, -480], mano: 'llave' }, brazoIzq: { c: [150, -224], m: [138, -52], rot: 0 }, parpadeo: 0 };
  return (
    <Portada quien="TALLERES MECÁNICOS" linea1="¿Autos que" destacado="pasan de largo" cierre="?">
      <Ventana vx={-30} vy={405} vw={1140}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <rect x={-60} y={0} width={1200} height={1100} fill="#BFE3FF" />
          <rect x={-60} y={1040} width={1200} height={110} fill="#C3CBD8" />
          <rect x={-60} y={1150} width={1200} height={26} fill="#8793A8" />
          <rect x={-60} y={1176} width={1200} height={744} fill="#4A5568" />
          <Fachada sinCielo />
          <g transform={`translate(${MEC.x},${MEC.y}) scale(${MEC.s})`}>
            <Piernas />
            <Mecanico frame={0} p={p} />
            <BrazosMecanico frame={0} p={p} />
          </g>
          {/* humo que sale del capó y queda detrás */}
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 925 + i * 16 + Math.sin(i * 1.9) * 18, y = 1095 - i * 56, r = 22 + i * 6;
            return (
              <g key={i} fill={i % 2 ? '#7C8597' : '#98A1B2'} opacity={0.85 - i * 0.075}>
                <circle cx={x} cy={y} r={r} /><circle cx={x - r * 0.75} cy={y + r * 0.3} r={r * 0.68} /><circle cx={x + r * 0.7} cy={y + r * 0.25} r={r * 0.6} />
              </g>
            );
          })}
          <g transform={`translate(${AUTO.x},${AUTO.y}) scale(${AUTO.s})`}><AutoLado /><Conductor /><Ruedas giro={20} /></g>
          <g transform="translate(852,878) rotate(-9)">
            <text textAnchor="middle" fontFamily={LETRA} fontWeight={800} fontSize={92} fill="#fff" stroke={C.marino} strokeWidth={14} paintOrder="stroke">¡PUF!</text>
          </g>
        </svg>
      </Ventana>
    </Portada>
  );
};
