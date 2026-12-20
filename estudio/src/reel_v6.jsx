// REEL TIENDAS v6 (18-dic-2026) — Borrador híbrido con voz local provisoria (edge-tts chilena, sin créditos ElevenLabs).
// Combina el diseño de las dos tiendas y la calle de reel_puerta.jsx con el acabado de estudio (pro.jsx),
// pantallas reales de pedidos y grabación real de búsqueda por patente de reel_v4.jsx.
// Cambios pedidos:
//  1) Mostrar las dos tiendas (Don Luis y Doña Carmen) en la calle.
//  2) Carmen vende más con RepuesTop; Luis no vende suficiente y tiene que bajar la cortina y cerrar.
//  3) Carga asistida («llave en mano»): el dueño NO sube su inventario; se lo pasa a RepuesTop y nosotros hacemos todo.
//  4) Arco positivo: gracias a las ventas de RepuesTop, Don Luis reabre y sigue vendiendo en su local.
//  5) CERO precios ni mención a «gratis» en el video.
import React from 'react';
import {
  AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile,
  useCurrentFrame, spring, interpolate, Easing, registerRoot, Composition,
} from 'remotion';
import { L, G } from './comic/personaje.jsx';
import { Personaje } from './comic/elenco.jsx';
import { LogoOficial } from './comic/nuevos.jsx';
import {
  Calle, Puerta2, Luis, Paquete, Disco, AutoLado, Pildora,
  useFuente, salta, tr, parpadeo,
} from './reel_puerta.jsx';
import { RepuestinApp } from './repuestin_app.jsx';
import { DefsPro, Grano, Vineta } from './pro.jsx';
import D from './v6_datos.json';

const FPS = 30;
const s = (x) => Math.round(x * FPS);
const AZ = '#0F4EC2', NOCHE = '#1B2440', GR = '#3B4A5E', AM = '#F8C805', VERDE = '#1FA463', ROJO = '#E5483A', MORADO = '#7B4FA3';
const F = "'Plus Jakarta Sans',Arial,sans-serif";
const S = { stroke: L, strokeWidth: G, strokeLinejoin: 'round', strokeLinecap: 'round' };
const PISO = 1230;

// Tiempos de escena calculados automáticamente desde v6_datos.json
export const T6 = {
  ...D.escenas,
  total: D.total + 0.05,
};
const habla = (q, g) => {
  const v = D.habla[q]?.[g];
  return v ? v : null;
};
const norm = (w) => w.toLowerCase().replace(/[¿¡,.:?!…«»"']/g, '');
const dice = (idFrase, palabra, k = 0) => {
  const fr = D.frases.find((x) => x.id === idFrase);
  if (!fr) return 0;
  const matches = fr.pal.filter((p) => norm(p[0]) === norm(palabra));
  return matches[k] ? matches[k][1] : fr.ini;
};
const camara = ([cx, cy, z], k = 1) =>
  `translate(540,960) scale(${1 + (z - 1) * k}) translate(${-(540 + (cx - 540) * k)},${-(960 + (cy - 960) * k)})`;

/* ---------- Fondo local interior de Don Luis (acabado pro.jsx) ---------- */
const CAJAS = ['#C9A66B', '#B5776A', '#E9E1CF', '#8FA6C4', '#9DB59F', '#D9B44A'];
const FondoLocal = ({ f, luz, ang }) => {
  const pasa = (off) => ((f * 4.2 + off) % 900) - 150;
  return (
    <g>
      <defs>
        <linearGradient id="muro6" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={luz ? '#E8D9BC' : '#D9CBB0'} />
          <stop offset="1" stopColor={luz ? '#F7ECD6' : '#EADFC8'} />
        </linearGradient>
        <linearGradient id="calle6" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE8F8" />
          <stop offset="1" stopColor="#EAF5FC" />
        </linearGradient>
      </defs>
      <rect x={-300} y={-200} width={1700} height={1600} fill="url(#muro6)" />
      <rect x={-300} y={860} width={1700} height={300} fill="#C8B28C" opacity={0.55} />
      <path d="M-300 860 H1400" stroke="#A88F68" strokeWidth={10} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={14} y={452 + r * 210 + 20} width={486} height={10} fill="#5A4026" opacity={0.25} />
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 70 + ((i * 5 + r * 3) % 4) * 18, x = 40 + i * 88, y = 452 + r * 210;
            return (
              <g key={i}>
                <rect x={x} y={y - h} width={70} height={h} rx={6} fill={CAJAS[(i + r) % 6]} stroke="#3B2A22" strokeWidth={4} />
                <rect x={x} y={y - h} width={20} height={h} rx={6} fill="#000" opacity={0.12} />
                <rect x={x + 12} y={y - h * 0.6} width={46} height={8} rx={4} fill="#3B2A22" opacity={0.35} />
              </g>
            );
          })}
          <rect x={10} y={452 + r * 210} width={490} height={20} rx={5} fill="#8A6B3D" stroke="#3B2A22" strokeWidth={5} />
        </g>
      ))}
      <rect x={580} y={330} width={440} height={800} rx={10} fill="#7A5C34" stroke="#3B2A22" strokeWidth={6} />
      <clipPath id="vidrio6"><rect x={606} y={356} width={388} height={774} /></clipPath>
      <rect x={606} y={356} width={388} height={774} fill="url(#calle6)" />
      <g clipPath="url(#vidrio6)">
        <rect x={606} y={1010} width={388} height={130} fill="#C3CAD6" />
        <rect x={640} y={420} width={140} height={600} fill="#BFD0E2" />
        <rect x={810} y={500} width={160} height={520} fill="#B2C5DA" />
        {[[0, '#8C9BB5', 1], [430, '#A3AFC4', 0.92]].map(([o, c, k], i) => (
          <g key={i} transform={`translate(${570 + pasa(o)},${1050 + Math.abs(Math.sin((f + o) / 5)) * -8}) scale(${k})`} fill={c} opacity={0.85}>
            <circle cx={0} cy={-470} r={52} />
            <path d="M-62 -390 Q0 -430 62 -390 L54 -190 L-54 -190 Z" />
            <path d={`M-22 -200 L${-22 + Math.sin(f / 4 + i) * 44} 0 M22 -200 L${22 - Math.sin(f / 4 + i) * 44} 0`} stroke={c} strokeWidth={40} strokeLinecap="round" />
          </g>
        ))}
      </g>
      <path d="M800 356 V1130" stroke="#3B2A22" strokeWidth={10} />
      <path d="M640 420 L700 420 L650 540 Z M880 600 L920 600 L890 680 Z" fill="#fff" opacity={0.5} />
      <g transform="translate(540,236)">
        <circle r={72} fill="#3B2A22" opacity={0.18} cx={8} cy={8} />
        <circle r={70} fill="#FDFBF5" stroke="#3B2A22" strokeWidth={7} />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-3} y={-60} width={6} height={12} rx={3} fill="#3B2A22" transform={`rotate(${i * 30})`} />)}
        <path d="M0 0 L0 -44" stroke="#3B2A22" strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang})`} />
        <path d="M0 0 L0 -28" stroke={ROJO} strokeWidth={9} strokeLinecap="round" transform={`rotate(${ang / 12 + 120})`} />
        <circle r={7} fill="#3B2A22" />
      </g>
    </g>
  );
};

const Meson = ({ children }) => (
  <g>
    <defs>
      <linearGradient id="tapa6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C4955A" /><stop offset="1" stopColor="#9C7140" /></linearGradient>
      <linearGradient id="frente6" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5E4122" /><stop offset="0.6" stopColor="#7F5A2C" /><stop offset="1" stopColor="#8E6633" /></linearGradient>
    </defs>
    <rect x={-300} y={1172} width={1700} height={30} fill="#2A1A10" opacity={0.25} />
    <rect x={-300} y={1180} width={1700} height={60} rx={8} fill="url(#tapa6)" stroke={L} strokeWidth={G} />
    <path d="M-300 1190 H1400" stroke="#E2BC82" strokeWidth={5} opacity={0.8} />
    <rect x={-300} y={1240} width={1700} height={800} fill="url(#frente6)" stroke={L} strokeWidth={G} />
    <rect x={-300} y={1240} width={1700} height={26} fill="#000" opacity={0.22} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={-220 + i * 330} y={1290} width={280} height={420} rx={14} fill="#8F6836" stroke={L} strokeWidth={5} />
        <rect x={-208 + i * 330} y={1302} width={256} height={14} rx={6} fill="#fff" opacity={0.12} />
      </g>
    ))}
    {children}
  </g>
);

const Local = ({ f, luz = 0, children, delante = null, cam = [540, 960, 1], desenfoque = 2.2 }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, filter: `blur(${desenfoque}px) saturate(0.92)` }}>
      <g transform={camara(cam, 0.8)}>
        <FondoLocal f={f} luz={luz} ang={f * (luz ? 1.2 : 5)} />
        <path d="M1020 330 L1400 330 L760 1180 L380 1180 Z" fill="url(#haz)" opacity={0.55} style={{ mixBlendMode: 'screen' }} />
      </g>
      <DefsPro />
    </svg>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <DefsPro />
      <g transform={camara(cam)}>
        <ellipse cx={420} cy={1190} rx={330} ry={40} fill="url(#sombraPiso)" />
        <g className="cel">{children}</g>
        <Meson>{delante}</Meson>
      </g>
    </svg>
    <Vineta fuerza={0.34} />
    <Grano />
  </AbsoluteFill>
);

const Cuaderno = ({ x, y }) => (
  <g transform={`translate(${x},${y}) rotate(-3)`}>
    <ellipse cx={8} cy={26} rx={190} ry={22} fill="#2A1A10" opacity={0.25} />
    <path d="M-170 20 L-150 -58 Q-70 -84 0 -56 Q70 -84 150 -58 L170 20 Q80 -6 0 22 Q-80 -6 -170 20 Z" fill="#B23A2E" {...S} transform="translate(0,12)" />
    <path d="M-166 12 L-146 -62 Q-70 -86 0 -58 L0 16 Q-80 -14 -166 12 Z" fill="#FFFDF5" {...S} />
    <path d="M166 12 L146 -62 Q70 -86 0 -58 L0 16 Q80 -14 166 12 Z" fill="#FFFDF5" {...S} />
    {[0, 1, 2].map((i) => (
      <g key={i} fill="none" strokeLinecap="round">
        <path d={`M${-128 - i * 5} ${-52 + i * 20} q44 -12 ${88 - i * 8} 0`} stroke="#6B7A90" strokeWidth={6} />
        <path d={`M28 ${-58 + i * 20} q44 -12 ${88 - i * 12} 4`} stroke="#6B7A90" strokeWidth={6} />
      </g>
    ))}
    <path d="M-136 -40 L-60 -58 M34 -30 L118 -44 M40 -56 L96 -62" stroke={ROJO} strokeWidth={8} strokeLinecap="round" />
  </g>
);
const brazosApoyado = {
  a: { codo: [-190, -400], muneca: [-120, -318], mano: 'puno' },
  b: { codo: [190, -400], muneca: [206, -318], mano: 'puno', flip: true },
};

/* ---------- Envoltorio de Calle con acabado de estudio (pro.jsx) ---------- */
const CallePro = ({ children, ...props }) => (
  <AbsoluteFill>
    <Calle {...props}>{children}</Calle>
    <Vineta fuerza={0.28} color="14,22,48" />
    <Grano fuerza={0.055} />
  </AbsoluteFill>
);

/* ---------- 1 · Dos tiendas iguales en la misma calle ---------- */
const EscenaCalle = () => {
  const f = useCurrentFrame();
  const tit = salta(f, 0, 12, 145);
  const tLuis = dice('01_calle', 'luis'), tCar = dice('01_calle', 'carmen'), tIg = dice('01_calle', 'mismo');
  const salL = -Math.sin(Math.min(1, tr(f, s(tLuis - 0.1), s(tLuis + 0.35))) * Math.PI) * 38;
  const salC = -Math.sin(Math.min(1, tr(f, s(tCar - 0.1), s(tCar + 0.35))) * Math.PI) * 38;
  const ig = salta(f, s(tIg - 0.2), 10, 180);
  const cam = [540, 960 - 18 * tr(f, 0, s(5.8), 0, 1, Easing.linear), 1 + 0.04 * tr(f, 0, s(5.8), 0, 1, Easing.linear)];
  return (
    <AbsoluteFill>
      <CallePro f={f} cam={cam} puerta={{ ve: 1, abre: 0, luz: 0 }}>
        <g transform={`translate(195,${PISO + 70 + salL}) scale(0.47)`}>
          <Luis expresion="neutro" uid="v6c1" mirada={[0.45, 0.05]} parp={parpadeo(f, 80, 15)} />
        </g>
        <g transform={`translate(900,${PISO + 70 + salC}) scale(0.47)`}>
          <Personaje quien="carmen" expresion="feliz" pose="quieto" uid="v6c1" />
        </g>
      </CallePro>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <g transform={`translate(${-520 + f * 12},1770) scale(0.88)`}><AutoLado /></g>
        {ig > 0 ? (
          <g transform={`translate(540,565) scale(${ig})`}>
            <circle r={54} fill={AZ} {...S} />
            <path d="M-24 -12 H24 M-24 14 H24" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
          </g>
        ) : null}
        {ig > 0 ? (
          [[275, ig], [805, ig]].map(([x, e], i) => (
            <g key={i} transform={`translate(${x},${565 - 8 * Math.sin(f / 9 + i)}) scale(${e * 0.72})`}>
              <circle r={96} fill="#fff" {...S} />
              <Disco x={0} y={0} r={66} />
            </g>
          ))
        ) : null}
      </svg>
      <RepuestinApp x={356} y={965} w={368} f={f} habla={habla('rep', f)} medalla e={salta(f, 2, 13, 140)} />
      <div style={{ position: 'absolute', top: 230, left: 50, right: 50, textAlign: 'center', transform: `scale(${tit})`, opacity: Math.min(1, tit * 1.5) }}>
        <div style={{ display: 'inline-block', background: '#fff', border: `8px solid ${L}`, borderRadius: 40, padding: '22px 44px 28px', boxShadow: '0 12px 0 rgba(27,36,64,0.35)', fontFamily: F, fontWeight: 800, fontSize: 78, lineHeight: 1.06, color: NOCHE }}>
          ¿Dos tiendas <span style={{ color: AZ }}>iguales?</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2 · Carmen vende más: su segunda puerta RepuesTop ---------- */
const EscenaCarmen = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.carmen);
  const loc = (x) => s(x - T6.carmen);
  const z = tr(f, 0, s(1.15));
  const cam = [540 + z * 340, 960 + z * 15, 1.0 + z * 0.14];
  const tPue = dice('02_carmen', 'segunda');
  const abre = f < loc(tPue - 0.85) ? 0 : spring({ frame: f - loc(tPue - 0.85), fps: FPS, config: { damping: 12, stiffness: 80 } });
  const luz = tr(f, loc(tPue - 1.0), loc(tPue - 0.2)) * (0.85 + 0.15 * Math.sin(f / 5));
  return (
    <AbsoluteFill>
      <CallePro f={f + 160} cam={cam} puerta={{ ve: 1, abre, luz, cartel: abre > 0.2 ? '2ª puerta' : null }}>
        <g transform={`translate(900,${PISO + 70}) scale(0.47)`}>
          <Personaje quien="carmen" expresion="feliz" pose={abre > 0.1 ? 'senala' : 'muestra'} uid="v6c2" mirada={[0.8, 0]} />
        </g>
        <g transform={`translate(195,${PISO + 70}) scale(0.47)`}>
          <Luis expresion="neutro" uid="v6c2" mirada={[0.9, 0]} parp={parpadeo(f, 70, 5)} />
        </g>
      </CallePro>
      {abre > 0.1 ? <Pildora top={250} e={salta(f, loc(tPue - 0.8), 11, 170)} size={54} rot={-2}>Su segunda puerta: RepuesTop</Pildora> : null}
      <RepuestinApp x={36} y={1020} w={320} f={g} habla={habla('rep', g)} medalla e={salta(f, 3, 13, 145)} />
    </AbsoluteFill>
  );
};

/* ---------- 3 · Pedidos reales de doña Carmen (v5: pantallas reales) ---------- */
const TARJETAS = [['venta_bujias.png', [545, 343, 376, 36]], ['venta_distribucion.png', [545, 343, 338, 36]]];
const EscenaVentas = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.ventas);
  const loc = (x) => s(x - T6.ventas);
  const tPed = dice('03_ventas', 'pedidos') - 0.2;
  const tChi = dice('03_ventas', 'chile') - 0.35;
  const avis = salta(f, 2, 15, 130) * (1 - tr(f, loc(tPed) - 3, loc(tPed) + 6));
  const AN = 960, K = AN / 1113;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, filter: 'blur(14px)', transform: 'scale(1.08)' }}>
        <Local f={f + 260} cam={[560, 990, 1.06]} desenfoque={0}>
          <g transform="translate(320,1500) scale(1.05)"><Luis piernas={false} expresion="neutro" uid="v6v3" {...brazosApoyado} /></g>
        </Local>
      </div>
      <AbsoluteFill style={{ background: 'rgba(18,22,44,0.42)' }} />
      {avis > 0.01 ? (
        <div style={{ position: 'absolute', left: 120, top: 270, width: 840, transform: `translateY(${(1 - Math.min(1, avis * 1.1)) * -480}px) rotate(-1deg)`, opacity: Math.min(1, avis * 1.5) }}>
          <Img src={staticFile('v4/notif_ventas.png')} style={{ width: '100%', display: 'block', borderRadius: 34, boxShadow: '0 40px 80px rgba(0,0,0,0.45)' }} />
        </div>
      ) : null}
      {TARJETAS.map(([src, tag], i) => {
        const e = salta(f, loc(tPed) + i * 10, 15, 145);
        if (e <= 0) return null;
        const brillo = tr(f, loc(tChi) + i * 3, loc(tChi) + i * 3 + 7);
        return (
          <div key={src} style={{ position: 'absolute', left: (1080 - AN) / 2, top: 280 + i * 440, width: AN, transform: `translateX(${(1 - e) * 1100}px) rotate(${[-1.1, 0.9][i]}deg)` }}>
            <Img src={staticFile(`v4/${src}`)} style={{ width: '100%', display: 'block', borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.45)' }} />
            {brillo > 0 ? (
              <div style={{
                position: 'absolute', left: tag[0] * K - 8, top: tag[1] * K - 8,
                width: tag[2] * K + 16, height: tag[3] * K + 16,
                border: `6px solid ${AM}`, borderRadius: 999,
                boxShadow: `0 0 ${24 * brillo}px ${AM}`, opacity: brillo,
                transform: `scale(${0.85 + 0.15 * brillo})`,
              }} />
            ) : null}
          </div>
        );
      })}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <DefsPro />
        <g className="cel" transform={`translate(${-80 + 230 * salta(f, 2, 15, 125)},1960) scale(0.84)`}>
          <Personaje quien="carmen" expresion="feliz" pose="senala" habla={habla('carmen', g)} uid="v6v3" mirada={[0.7, -0.6]} />
        </g>
      </svg>
      <div style={{ position: 'absolute', bottom: 266, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.88)' }}>
        Historia ilustrativa · pantallas reales de RepuesTop
      </div>
      <Vineta fuerza={0.3} /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- 4 · Don Luis no vende suficiente y tiene que cerrar ---------- */
const EscenaCierra = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.cierra);
  const loc = (x) => s(x - T6.cierra);
  const tCorte = loc(dice('04_cierra', 'sin') - 0.18);
  const esExterior = f >= tCorte;

  if (!esExterior) {
    // Beat 1: interior triste de Don Luis con cuaderno y tachones
    return (
      <AbsoluteFill>
        <Local f={f} cam={[540, 975, 1.03 + 0.08 * tr(f, 0, Math.max(1, tCorte), 0, 1, Easing.linear)]} delante={<Cuaderno x={690} y={1196} />}>
          <g transform={`translate(400,${1500 + Math.sin(f / 16) * 3}) scale(1.08)`}>
            <Luis piernas={false} expresion="preocupado" uid="v6ci1" mirada={[0.45, 0.7]} cabeza={6} parp={parpadeo(f, 65, 20)} {...brazosApoyado} />
          </g>
        </Local>
        <Pildora top={248} e={salta(f, 2, 12, 150)} size={54} color="#fff" rot={-1.5}>Solo esperaba en el local…</Pildora>
        <RepuestinApp x={720} y={985} w={300} f={g} habla={habla('rep', g)} medalla e={salta(f, 3, 13, 145)} />
      </AbsoluteFill>
    );
  }

  // Beat 2: exterior — baja la cortina metálica de DON LUIS con cartel CERRADO
  const fe = f - tCorte;
  const baja = tr(fe, s(0.35), s(1.35), 0, 1, Easing.in(Easing.cubic));
  const golpe = fe >= s(1.35) && fe < s(1.65) ? Math.sin((fe - s(1.35)) * 2.5) * (s(1.65) - fe) * 1.1 : 0;
  const cam = [320, 985, 1.38 + 0.05 * tr(fe, 0, s(2.5))];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateY(${golpe}px)` }}>
        <CallePro f={f + 320} cam={cam} noche={0.32 * baja} cortL={baja} cortC={0} puerta={{ ve: 1, abre: 1, luz: 0.75 }}>
          <g transform={`translate(${108 - tr(fe, s(1.45), s(2.4)) * 38},${PISO + 78}) scale(0.46)`}>
            <Luis
              expresion="preocupado"
              uid="v6ci2"
              mirada={[0.25, 0.5]}
              cabeza={7}
              a={fe < s(1.35) ? { codo: [-190, -640 + baja * 130], muneca: [-202, -790 + baja * 330], mano: 'puno', rot: 180 - baja * 150 } : undefined}
            />
          </g>
        </CallePro>
      </AbsoluteFill>
      <Pildora top={248} e={salta(fe, 2, 11, 170)} size={54} color={ROJO} tinta="#fff" rot={-2}>Sin suficientes ventas</Pildora>
      <RepuestinApp x={720} y={1020} w={300} f={g} habla={habla('rep', g)} medalla e={salta(fe, 2, 13, 145)} />
    </AbsoluteFill>
  );
};

/* ---------- 5 · Búsqueda por patente real (v5: MAXUS T60) ---------- */
const EscenaBusqueda = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.busqueda);
  const loc = (x) => s(x - T6.busqueda);
  const tPat = dice('05_busqueda', 'patente');
  const tMue = dice('05_busqueda', 've');
  const tPub = dice('05_busqueda', 'apareces');
  const sube = f < s(0.28) ? 0 : spring({ frame: f - s(0.28), fps: FPS, config: { damping: 15, stiffness: 110 } });
  const W = 560, H = 1100;
  const A = Math.max(0, loc(tPat - 0.55)), B = Math.max(A + 10, loc(tMue - 0.35)), C = Math.max(B + 10, loc(tPub - 0.55));
  const paso = f < B ? 0 : f < C ? 1 : 2;
  const marca = salta(f, B + s(0.55), 12, 170);
  const aqui = salta(f, C + s(0.25), 11, 170);
  const PASOS = ['Pones tu patente', 'Reconoce tu auto', 'Solo lo que le sirve'];
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 90% 70% at 55% 38%, #2C6BE0 0%, #1453C8 38%, #0A3486 100%)' }}>
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: 'radial-gradient(#fff 2.5px, transparent 2.5px)', backgroundSize: '56px 56px', transform: `translateY(${-f * 0.6}px)` }} />
      <div style={{ position: 'absolute', left: 20, right: 20, top: 230, display: 'flex', gap: 8, justifyContent: 'center' }}>
        {PASOS.map((p, i) => {
          const e = salta(f, [A, B, C][i], 12, 170), on = i === paso;
          return (
            <div key={p} style={{ transform: `scale(${e})`, background: on ? AM : '#fff', color: NOCHE, border: `6px solid ${L}`, borderRadius: 999, fontFamily: F, fontWeight: 800, fontSize: 27, padding: '8px 14px', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(11,20,54,0.4)' }}>
              <span style={{ display: 'inline-block', width: 34, height: 34, lineHeight: '34px', borderRadius: 17, background: on ? NOCHE : AZ, color: '#fff', textAlign: 'center', marginRight: 8, fontSize: 22 }}>{i + 1}</span>
              {p}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: (1080 - W) / 2, top: 340 + (1 - sube) * 1500, width: W, height: H, borderRadius: 72, background: 'linear-gradient(145deg,#3A4766,#0B1220 35%,#0B1220 70%,#2A3554)', padding: 15, boxSizing: 'border-box', boxShadow: '0 50px 100px rgba(3,10,40,0.6), inset 0 0 0 3px rgba(255,255,255,0.10)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 58, overflow: 'hidden', background: '#fff' }}>
          <Sequence from={0} durationInFrames={B}>
            <OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={s(1.0)} playbackRate={1.25} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </Sequence>
          <Sequence from={B}>
            <OffthreadVideo src={staticFile('patente_prod.mp4')} startFrom={s(8.15)} playbackRate={0.62} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </Sequence>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(255,255,255,0) 40%,rgba(255,255,255,0.14) 50%,rgba(255,255,255,0) 60%)', pointerEvents: 'none' }} />
          {marca > 0 ? (
            <div style={{
              position: 'absolute', left: 8, right: 8, top: 262, height: 48, border: `7px solid ${AM}`,
              borderRadius: 16, boxShadow: '0 0 0 9999px rgba(11,20,54,0.25)',
              opacity: Math.min(1, marca * 1.4) * (1 - tr(f, C, C + s(0.3))), transform: `scale(${0.9 + 0.1 * marca})`,
            }} />
          ) : null}
        </div>
      </div>
      {marca > 0 && f < C ? <Pildora top={1248} left={320} right={0} e={marca} size={38} color={VERDE} tinta="#fff" rot={-2}>✓ Solo repuestos para su auto</Pildora> : null}
      {aqui > 0 ? (
        <div style={{ position: 'absolute', left: 430, top: 1090, transform: `scale(${aqui}) rotate(-4deg)`, transformOrigin: 'left center' }}>
          <div style={{ background: AM, border: `7px solid ${L}`, borderRadius: 28, fontFamily: F, fontWeight: 800, fontSize: 40, color: NOCHE, padding: '10px 22px', boxShadow: '0 8px 0 rgba(11,20,54,0.45)', whiteSpace: 'nowrap' }}>
            👆 Tu tienda aparece aquí
          </div>
        </div>
      ) : null}
      <RepuestinApp x={16} y={1115} w={270} f={g} habla={habla('rep', g)} medalla e={salta(f, 2, 13, 140)} />
      <Vineta fuerza={0.42} color="3,12,45" /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- 6 · La duda de don Luis: «no tengo tiempo para subir todo mi inventario» ---------- */
const EscenaDuda = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.duda);
  const entra = spring({ frame: f, fps: FPS, config: { damping: 16, stiffness: 85 } });
  return (
    <AbsoluteFill>
      <CallePro f={f + 460} cam={[540, 985, 1.0]} cortL={1} cortC={0} puerta={{ ve: 1, abre: 1, luz: 0.7 }}>
        <g transform={`translate(${355},${PISO + 95}) scale(0.66)`}>
          <Luis expresion="preocupado" habla={habla('luis', g)} uid="v6d6" mirada={[0.85, -0.05]} cabeza={3} parp={parpadeo(f, 70, 8)} />
        </g>
        <g transform={`translate(${850 - 105 * entra},${PISO + 95}) scale(0.66)`}>
          <Personaje quien="carmen" expresion="feliz" pose="muestra" uid="v6d6" mirada={[-0.9, -0.05]} espejo />
        </g>
      </CallePro>
      <Pildora top={248} e={salta(f, 4, 12, 155)} size={50} color="#fff" rot={-1.5}>¿Subir todo el inventario? 😰</Pildora>
    </AbsoluteFill>
  );
};

/* ---------- 7 · NUEVA · Carga asistida «Nosotros subimos tu inventario por ti» (sin precios) ---------- */
const EscenaCarga = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.carga);
  const loc = (x) => s(x - T6.carga);
  const tPasa = loc(dice('07_carga', 'pasa') - 0.25);
  const tHacen = loc(dice('07_carga', 'hacen') - 0.25);
  const tVende = loc(dice('07_carga', 'dedica') - 0.45);
  const e1 = salta(f, Math.max(2, tPasa - 25), 14, 150);
  const e2 = salta(f, tHacen, 14, 150);
  const e3 = salta(f, tVende, 12, 165);
  const barra = tr(f, tHacen + 4, Math.max(tHacen + 32, tVende - 8), 0, 100);
  const flecha = tr(f, tPasa, tPasa + 18);

  return (
    <AbsoluteFill>
      {/* Fondo azul de estudio con leve trama */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 90% 70% at 50% 35%, #2B6CE2 0%, #1453C8 42%, #0A3486 100%)' }} />
      <AbsoluteFill style={{ opacity: 0.08, backgroundImage: 'radial-gradient(#fff 2.5px, transparent 2.5px)', backgroundSize: '52px 52px', transform: `translateY(${-f * 0.45}px)` }} />

      {/* Encabezado fuerte */}
      <div style={{ position: 'absolute', top: 222, left: 48, right: 48, textAlign: 'center', transform: `scale(${salta(f, 0, 13, 155)})` }}>
        <div style={{ display: 'inline-block', background: AM, color: NOCHE, border: `8px solid ${L}`, borderRadius: 34, padding: '14px 36px 18px', fontFamily: F, fontWeight: 800, fontSize: 52, lineHeight: 1.08, boxShadow: '0 10px 0 rgba(11,20,54,0.4)' }}>
          Tú NO subes tu inventario
        </div>
      </div>

      {/* Paso 1: Nos pasas tu inventario */}
      <div style={{ position: 'absolute', left: 68, right: 68, top: 356, transform: `translateY(${(1 - e1) * 180}px) scale(${0.86 + 0.14 * e1})`, opacity: Math.min(1, e1 * 1.5) }}>
        <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 34, padding: '24px 32px', boxShadow: '0 14px 0 rgba(11,20,54,0.38)', fontFamily: F }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: AZ, color: '#fff', border: `6px solid ${L}`, fontWeight: 800, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>1</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 44, color: NOCHE, lineHeight: 1.1 }}>Nos pasas tu inventario</div>
              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                {['Excel', 'Planilla', 'Lista'].map((et) => (
                  <span key={et} style={{ background: '#EAF1FF', color: AZ, border: `4px solid ${AZ}`, borderRadius: 999, padding: '5px 20px', fontWeight: 800, fontSize: 28 }}>{et}</span>
                ))}
              </div>
            </div>
            <svg width={88} height={88} viewBox="0 0 90 90" style={{ flexShrink: 0 }}>
              <rect x={14} y={10} width={62} height={70} rx={10} fill="#E6F4EC" stroke={L} strokeWidth={5} />
              <path d="M26 30 H64 M26 44 H64 M26 58 H50" stroke={VERDE} strokeWidth={6} strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Flecha animada 1 -> 2 */}
      {flecha > 0 ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 552, display: 'flex', justifyContent: 'center', opacity: flecha, transform: `translateY(${(1 - flecha) * -18}px)` }}>
          <svg width={84} height={74} viewBox="0 0 84 74">
            <path d="M42 6 V52 M20 36 L42 60 L64 36" fill="none" stroke={AM} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : null}

      {/* Paso 2: Nosotros hacemos todo por ti */}
      {e2 > 0 ? (
        <div style={{ position: 'absolute', left: 68, right: 68, top: 634, transform: `translateY(${(1 - e2) * 180}px) scale(${0.86 + 0.14 * e2})`, opacity: Math.min(1, e2 * 1.5) }}>
          <div style={{ background: '#fff', border: `8px solid ${L}`, borderRadius: 34, padding: '24px 32px', boxShadow: '0 14px 0 rgba(11,20,54,0.38)', fontFamily: F }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ width: 64, height: 64, borderRadius: 32, background: AZ, color: '#fff', border: `6px solid ${L}`, fontWeight: 800, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>2</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 42, color: NOCHE, lineHeight: 1.1 }}>Nosotros lo subimos por ti</div>
                <div style={{ fontWeight: 700, fontSize: 28, color: GR, marginTop: 6 }}>El equipo de RepuesTop hace todo</div>
              </div>
              <svg width={104} height={104} viewBox="-64 -64 128 128" style={{ flexShrink: 0 }}>
                <LogoOficial x={0} y={0} w={92} />
              </svg>
            </div>
            {/* Barra de progreso animada */}
            <div style={{ marginTop: 18, height: 28, background: '#E5ECF9', borderRadius: 999, border: `5px solid ${L}`, overflow: 'hidden' }}>
              <div style={{ width: `${barra}%`, height: '100%', background: barra > 95 ? VERDE : AZ, transition: 'none' }} />
            </div>
            <div style={{ marginTop: 8, textAlign: 'right', fontWeight: 800, fontSize: 26, color: barra > 95 ? VERDE : AZ }}>
              {barra > 95 ? '✓ Tienda lista para vender' : `Cargando inventario… ${Math.round(barra)}%`}
            </div>
          </div>
        </div>
      ) : null}

      {/* Paso 3: Tú solo te dedicas a vender */}
      {e3 > 0 ? (
        <div style={{ position: 'absolute', left: 68, right: 68, top: 960, transform: `scale(${e3}) rotate(-1.2deg)`, opacity: Math.min(1, e3 * 1.6) }}>
          <div style={{ background: VERDE, color: '#fff', border: `8px solid ${L}`, borderRadius: 36, padding: '26px 34px 30px', boxShadow: '0 14px 0 rgba(11,20,54,0.42)', fontFamily: F, textAlign: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: 52, lineHeight: 1.08 }}>✓ ¡Tú solo dedícate a vender!</div>
          </div>
        </div>
      ) : null}

      {/* Doña Carmen guiando (a la izquierda, despejada del subtítulo) */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <DefsPro />
        <g className="cel" transform="translate(150,1800) scale(0.62)">
          <Personaje quien="carmen" expresion="feliz" pose="senala" habla={habla('carmen', g)} uid="v6ca7" mirada={[0.7, -0.6]} />
        </g>
      </svg>
      <div style={{ position: 'absolute', bottom: 262, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 26, color: 'rgba(255,255,255,0.78)' }}>
        Servicio de carga asistida RepuesTop
      </div>
      <Vineta fuerza={0.38} color="3,12,45" /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- 8 · REDENCIÓN: Don Luis reabre y sigue vendiendo con RepuesTop ---------- */
const EscenaReabre = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.reabre);
  const sube = 1 - tr(f, s(0.2), s(1.35), 0, 1, Easing.out(Easing.cubic));
  const sol = tr(f, 0, s(1.6));
  const abreL = f < s(0.75) ? 0 : spring({ frame: f - s(0.75), fps: FPS, config: { damping: 12, stiffness: 80 } });
  const zOut = tr(f, s(1.1), s(2.2));
  const cam = [545, 960 - 20 * zOut, 0.72 - 0.06 * zOut];
  const cajas = [0.95, 1.2, 1.45];
  const notif = salta(f, s(1.65), 12, 145);

  return (
    <AbsoluteFill>
      <CallePro
        f={f + 560}
        cam={cam}
        amanece={0.25 + 0.75 * sol}
        cortL={sube}
        cortC={0}
        puerta={{ ve: 1, abre: 1, luz: 0.75, cartel: 'Carmen' }}
      >
        {/* Segunda puerta propia de Don Luis en su muro izquierdo */}
        <Puerta2 x={-105} y={PISO} k={0.96} uid="v6luisP" ve={1} abre={abreL} luz={0.4 + 0.6 * abreL} cartel={abreL > 0.25 ? 'Don Luis' : null} />
        {/* Don Luis feliz con pulgar arriba */}
        <g transform={`translate(215,${PISO + 72 - Math.abs(Math.sin(f / 6.5)) * 12}) scale(0.49)`}>
          <Luis
            expresion="feliz"
            habla={habla('luis', g)}
            uid="v6re8"
            mirada={[0.45, -0.15]}
            a={{ codo: [-190, -560], muneca: [-168, -700], mano: 'pulgar', flip: true }}
          />
        </g>
        {/* Cajas listas para despachar frente al local */}
        {cajas.map((t, i) => (
          <Paquete key={i} x={390 + i * 74} y={PISO + 62 - (1 - salta(f, s(t), 11, 160)) * 220} k={0.48 * salta(f, s(t), 11, 160)} />
        ))}
        {/* Carmen saludando al lado */}
        <g transform={`translate(900,${PISO + 72}) scale(0.47)`}>
          <Personaje quien="carmen" expresion="feliz" pose="senala" uid="v6re8" mirada={[-0.7, -0.1]} espejo />
        </g>
      </CallePro>

      <Pildora top={228} e={salta(f, 2, 12, 155)} size={54} color={VERDE} tinta="#fff" rot={-1.5}>✓ Sigue abierto y vendiendo</Pildora>
      {notif > 0 ? (
        <div style={{ position: 'absolute', left: 270, top: 342, width: 540, height: 540 * 365 / 618, overflow: 'hidden', borderRadius: 28, boxShadow: '0 26px 60px rgba(0,0,0,0.38)', transform: `scale(${notif}) rotate(1.2deg)` }}>
          <Img src={staticFile('v4/notif_ventas.png')} style={{ width: '100%', display: 'block' }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- 9 · Web y app en Google Play (v5) ---------- */
const EscenaFinal = () => {
  const f = useCurrentFrame();
  const g = f + s(T6.final);
  const loc = (x) => s(x - T6.final);
  const tApp = dice('09_final', 'app') - 0.55;
  const tGP = dice('09_final', 'google') - 0.25;
  const tReg = dice('09_final', 'registra') - 0.1;
  const tel = salta(f, Math.max(0, loc(tApp)), 14, 120);
  const gp = salta(f, Math.max(0, loc(tGP)), 10, 170);
  const bot = salta(f, Math.max(0, loc(tReg)), 10, 160);
  return (
    <AbsoluteFill style={{ background: AZ }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="fondo6" cx="0.6" cy="0.4">
            <stop offset="0" stopColor="#2F6FE4" />
            <stop offset="0.45" stopColor="#1453C8" />
            <stop offset="1" stopColor="#0A3486" />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#fondo6)" />
        <g opacity={0.09} transform={`translate(700,800) rotate(${f * 0.3})`}>
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500 Z" fill="#fff" transform={`rotate(${i * 30})`} />)}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 470, top: 310 + (1 - tel) * 1400, width: 470, height: 1000, borderRadius: 66, background: 'linear-gradient(145deg,#3A4766,#0B1220 35%,#0B1220 70%,#2A3554)', padding: 14, boxSizing: 'border-box', boxShadow: '0 50px 100px rgba(3,10,40,0.6), inset 0 0 0 3px rgba(255,255,255,0.10)', transform: 'rotate(4deg)' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: '#fff' }}>
          <Img src={staticFile('v4/app_patente.png')} style={{ width: '100%', display: 'block' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 100, top: 760, transform: `scale(${gp}) rotate(-3deg)`, transformOrigin: 'left center' }}>
        <Img src={staticFile('v4/google_play_es.png')} style={{ width: 440, display: 'block', filter: 'drop-shadow(0 10px 0 rgba(11,20,54,0.35))' }} />
      </div>
      <div style={{ position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${bot})` }}>
        <div style={{ background: AM, border: `8px solid ${L}`, color: NOCHE, fontFamily: F, fontWeight: 800, fontSize: 74, padding: '18px 46px 24px', borderRadius: 999, boxShadow: '0 14px 0 rgba(27,36,64,0.5)' }}>
          repuestop.cl/vender
        </div>
      </div>
      <RepuestinApp x={60} y={950} w={420} f={g} habla={habla('rep', g)} medalla e={salta(f, 0, 13, 150)} />
      <div style={{ position: 'absolute', bottom: 266, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.82)' }}>
        Historia ilustrativa
      </div>
      <Vineta fuerza={0.42} color="3,12,45" /><Grano />
    </AbsoluteFill>
  );
};

/* ---------- Subtítulos con quién habla ---------- */
const QUIEN = { luis: ['Don Luis', '#9A5B3A'], carmen: ['Doña Carmen', MORADO], rep: ['Repuestín', AZ] };
const Subtitulos = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = -1;
  D.grupos.forEach((gr, i) => { if (t >= gr.pal[0][1] - 0.06) k = i; });
  if (k < 0) return null;
  const gr = D.grupos[k], pal = gr.pal;
  if (t > pal[pal.length - 1][2] + 0.45) return null;
  let act = 0;
  pal.forEach((p, i) => { if (t >= p[1] - 0.04) act = i; });
  const e = salta(f, Math.max(0, s(pal[0][1] - 0.06)), 14, 230);
  const [nombre, color] = QUIEN[gr.quien];
  return (
    <div style={{ position: 'absolute', left: 48, right: 48, top: 1385, height: 235, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.88 + 0.12 * e})` }}>
      <div style={{ background: color, color: '#fff', border: `5px solid ${NOCHE}`, borderRadius: 999, fontFamily: F, fontWeight: 800, fontSize: 30, padding: '4px 20px 6px', marginBottom: 8 }}>{nombre}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 8px', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.1 }}>
        {pal.map(([p, a], i) => {
          const on = i === act, marca = /^repuestop/i.test(p);
          const txt = marca ? (p.toLowerCase().includes('.cl') ? 'repuestop.cl' : 'RepuesTop') : p.replace(/[.,:]$/, '').toUpperCase();
          return (
            <span key={i} style={{
              padding: '4px 16px 8px', borderRadius: 18,
              color: on ? NOCHE : '#fff', background: on ? AM : 'transparent',
              WebkitTextStroke: on ? '0' : `14px ${NOCHE}`, paintOrder: 'stroke fill',
              opacity: t >= a - 0.12 ? 1 : 0.35,
            }}>{txt}</span>
          );
        })}
      </div>
    </div>
  );
};

/* Barrido amarillo/azul de puerta entre escenas */
const Barrido = ({ en }) => {
  const f = useCurrentFrame() - s(en) + 5;
  if (f < 0 || f > 11) return null;
  const x = interpolate(f, [0, 11], [-125, 125]);
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}%) skewX(-8deg)` }}>
      <AbsoluteFill style={{ background: AZ, left: '-12%', right: '-12%', width: 'auto', borderLeft: `44px solid ${AM}`, borderRight: `44px solid ${AM}` }} />
    </AbsoluteFill>
  );
};

const ESC = [
  [T6.calle, T6.carmen, EscenaCalle],
  [T6.carmen, T6.ventas, EscenaCarmen],
  [T6.ventas, T6.cierra, EscenaVentas],
  [T6.cierra, T6.busqueda, EscenaCierra],
  [T6.busqueda, T6.duda, EscenaBusqueda],
  [T6.duda, T6.carga, EscenaDuda],
  [T6.carga, T6.reabre, EscenaCarga],
  [T6.reabre, T6.final, EscenaReabre],
  [T6.final, T6.total, EscenaFinal],
];

const ReelV6 = () => {
  useFuente();
  return (
    <AbsoluteFill style={{ background: NOCHE }}>
      {ESC.map(([a, b, C], i) => (
        <Sequence key={i} from={s(a)} durationInFrames={Math.max(1, s(b) - s(a))}>
          <C />
        </Sequence>
      ))}
      {ESC.slice(1).map(([a], i) => <Barrido key={i} en={a} />)}
      <Subtitulos />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition id="ReelV6" component={ReelV6} width={1080} height={1920} fps={FPS} durationInFrames={s(T6.total)} />
));
