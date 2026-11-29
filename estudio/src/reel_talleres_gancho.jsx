// Gancho A del reel de talleres: «El auto que pasa de largo» (29-nov, elegido por el usuario).
// Vista desde la calle: un auto echando humo cruza frente al taller, el mecánico lo llama con la llave y el auto sigue.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Subtitulo } from './prueba_patente.jsx';
import { FPS, tw } from './reel_tiendas.jsx';
import { AutoLado } from './tomas_r1.jsx';
import { Mecanico, BrazosMecanico } from './reel_talleres.jsx';

export const SUB_GANCHO = [['Ese', 0], ['auto', 1], ['necesitaba', 0], ['un', 0], ['mecánico…', 1], ['y', 0], ['pasó', 1], ['de', 1], ['largo.', 1]];

const ESC_AUTO = 1.5, SUELO_AUTO = 1405;
const MEC = { x: 590, y: 876, s: 0.53 };

// recorrido del auto (centro, en pantalla): entra fallando, casi se detiene frente a la puerta y se va
const autoX = (f) => (f < 34
  ? interpolate(f, [0, 34], [20, 430], { extrapolateLeft: 'extend', easing: Easing.out(Easing.quad) })
  : f < 54 ? interpolate(f, [34, 54], [430, 570])
    : interpolate(f, [54, 88], [570, 1720], { extrapolateRight: 'clamp', easing: Easing.in(Easing.quad) }));

export const Fachada = ({ sinCielo }) => (
  <g>
    {sinCielo ? null : <rect width={1080} height={1920} fill="#BFE3FF" />}
    {/* edificio */}
    <rect x={30} y={410} width={1020} height={640} fill="#E9EDF4" />
    <rect x={10} y={396} width={1060} height={30} rx={8} fill={C.gris} />
    <rect x={190} y={434} width={700} height={92} rx={16} fill={C.marino} />
    <text x={540} y={501} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={58} fill={C.amarillo}>TALLER MECÁNICO</text>
    {/* portón abierto con el interior del taller */}
    <rect x={220} y={578} width={640} height={462} fill="#55627A" />
    <rect x={200} y={558} width={680} height={24} fill={C.gris} />
    {[0, 1, 2].map((i) => <rect key={i} x={220} y={584 + i * 20} width={640} height={9} fill="#8C99AD" />)}
    <rect x={200} y={558} width={22} height={482} fill={C.gris} /><rect x={858} y={558} width={22} height={482} fill={C.gris} />
    <rect x={262} y={690} width={190} height={170} rx={10} fill="#C9A46A" />
    {/* herramientas colgadas */}
    <g fill={C.gris}>
      <rect x={290} y={720} width={11} height={104} rx={5} /><circle cx={295} cy={718} r={17} />
      <rect x={346} y={730} width={11} height={96} rx={5} /><rect x={326} y={716} width={52} height={22} rx={5} />
      <rect x={404} y={716} width={16} height={44} rx={7} fill="#E5483A" /><rect x={409} y={756} width={6} height={70} rx={3} />
    </g>
    <rect x={690} y={880} width={150} height={160} rx={8} fill="#E5483A" />
    {[0, 1, 2].map((i) => <rect key={i} x={702} y={896 + i * 46} width={126} height={34} rx={5} fill="#C23A2E" />)}
    {[0, 1, 2].map((i) => <rect key={i} x={738} y={909 + i * 46} width={54} height={8} rx={4} fill="#C9D0DC" />)}
    {/* neumáticos junto a la puerta */}
    {[1018, 970, 922].map((y) => (
      <g key={y}><ellipse cx={120} cy={y + 6} rx={82} ry={27} fill="#2B2F38" /><ellipse cx={120} cy={y} rx={82} ry={27} fill="#3A3F4A" /><ellipse cx={120} cy={y} rx={38} ry={11} fill="#22252C" /></g>
    ))}
    {/* vereda, solera y calle */}
    <rect y={1040} width={1080} height={110} fill="#C3CBD8" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={110 + i * 240} y={1040} width={5} height={110} fill="#AAB4C4" transform={`skewX(0)`} />)}
    <rect y={1150} width={1080} height={26} fill="#8793A8" />
    <rect y={1176} width={1080} height={744} fill="#4A5568" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 300} y={1800} width={170} height={18} rx={4} fill="#E9EDF4" opacity={0.8} />)}
  </g>
);

// piernas y zapatos del mecánico de pie (el torso es el mismo del interior)
export const Piernas = () => (
  <g>
    <path d="M-114 20 L-4 20 L-14 400 L-92 400 Z" fill="#0F4EC2" />
    <path d="M114 20 L4 20 L14 400 L92 400 Z" fill="#0F4EC2" />
    <rect x={-114} y={10} width={228} height={30} fill="#0B3C99" />
    <path d="M0 40 L0 70" stroke="#0B3C99" strokeWidth={8} />
    <rect x={-94} y={330} width={82} height={18} fill={C.amarillo} /><rect x={12} y={330} width={82} height={18} fill={C.amarillo} />
    <path d="M-100 396 L-12 396 L-10 428 Q-10 440 -24 440 L-122 440 Q-132 420 -108 408 Z" fill="#22252C" />
    <path d="M100 396 L12 396 L10 428 Q10 440 24 440 L122 440 Q132 420 108 408 Z" fill="#22252C" />
  </g>
);

// conductor visto de lado en la ventana delantera, con la cabeza baja mirando el celular (no ve el taller)
export const Conductor = () => (
  <g>
    <path d="M-30 -198 L-30 -266 L66 -266 Q80 -266 90 -250 L130 -198 Z" fill="#D4E8FA" />
    <path d="M-14 -198 C-14 -222 4 -230 20 -228 C36 -226 46 -214 46 -198 Z" fill="#2F8F4E" />
    <g transform="translate(30,-236) rotate(22)">
      <circle r={22} fill="#C98C62" />
      <path d="M-23 4 C-30 -26 8 -34 22 -12 C8 -14 -4 -10 -8 6 Z" fill="#1B120C" />
      <circle cx={12} cy={-1} r={3} fill={C.marino} />
      <path d="M20 -2 L28 6 L20 8 Z" fill="#C98C62" />
    </g>
    <circle cx={82} cy={-208} r={22} fill="#fff" opacity={0.55} />
    <path d="M40 -202 L72 -204" stroke="#2F8F4E" strokeWidth={9} strokeLinecap="round" />
    <rect x={72} y={-224} width={13} height={26} rx={3} fill="#10131F" transform="rotate(24 78 -211)" />
    <circle cx={74} cy={-203} r={7} fill="#C98C62" />
  </g>
);

export const Ruedas = ({ giro }) => (
  <g>
    {[-195, 190].map((x) => (
      <g key={x} transform={`rotate(${giro} ${x} -58)`}>
        <circle cx={x} cy={-58} r={38} fill="#9AA6BA" />
        {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={x - 4} y={-92} width={8} height={26} rx={4} fill="#E3E8F0" transform={`rotate(${a} ${x} -58)`} />)}
        <circle cx={x} cy={-58} r={9} fill="#3B4A5E" />
      </g>
    ))}
  </g>
);

// humo que sale del capó y queda en el aire detrás del auto
const Humo = ({ f }) => (
  <g>
    {Array.from({ length: 34 }).map((_, i) => {
      const nace = f - ((f % 3) + i * 3);
      const edad = f - nace;
      if (edad > 52) return null;
      const x = autoX(nace) + 268 * ESC_AUTO - edad * 2.4 + Math.sin(nace * 1.7) * 18;
      const y = SUELO_AUTO - 205 * ESC_AUTO - edad * 10 + Math.cos(nace * 2.3) * 10;
      const r = 18 + edad * 1.15;
      return (
        <g key={nace} fill={nace % 2 ? '#7C8597' : '#98A1B2'} opacity={0.82 * (1 - edad / 52)}>
          <circle cx={x} cy={y} r={r} /><circle cx={x - r * 0.75} cy={y + r * 0.3} r={r * 0.68} /><circle cx={x + r * 0.7} cy={y + r * 0.25} r={r * 0.6} />
        </g>
      );
    })}
  </g>
);

const Puf = ({ f, en, dx }) => {
  const t = f - en;
  if (t < 0 || t > 18) return null;
  const e = Math.min(1, t / 5);
  return (
    <g transform={`translate(${autoX(f) + dx},990) scale(${lerp(0.4, 1, e)}) rotate(-9)`} opacity={t > 13 ? 1 - (t - 13) / 5 : 1}>
      <text textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={92} fill="#fff" stroke={C.marino} strokeWidth={14} paintOrder="stroke">¡PUF!</text>
    </g>
  );
};

export const EscenaCalle = () => {
  const f = useCurrentFrame();
  const x = autoX(f);
  const falla = f < 56 ? 1 : 0;
  const salto = falla * Math.max(0, Math.sin(f * 0.9)) * 7;
  // mecánico: ve venir el auto, levanta la llave y la agita; cuando el auto sigue, baja el brazo y se desanima
  const sube = tw(f, 10, 22) * (1 - tw(f, 62, 80));
  const saludo = Math.sin(f / 2.4) * 34 * sube;
  const der = { c: [lerp(-150, -250, sube), lerp(-220, -390, sube)], m: [lerp(-140, -300 + saludo, sube), lerp(-50, -480, sube)], mano: 'llave' };
  const izq = { c: [150, -224], m: [138, -52], rot: 0 };
  const mx = Math.max(-1, Math.min(1, (x - MEC.x) / 330));
  const animo = f < 62 ? lerp(0.4, 0.9, tw(f, 8, 22)) : lerp(0.9, 0.05, tw(f, 62, 82));
  const parp = f >= 80 && f < 85 ? 1 : 0;
  const p = { animo, habla: f > 20 && f < 52 ? 0.8 : 0, mirada: [mx, 0.35], cabeza: mx * 6, brazoDer: der, brazoIzq: izq, parpadeo: parp };
  const globo = spring({ frame: f - 22, fps: FPS, config: { damping: 11, stiffness: 180 } }) * (1 - tw(f, 56, 64));
  // la cámara se acerca al mecánico al final, antes de pasar al interior
  const zoom = lerp(1, 1.18, tw(f, 76, 99));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '590px 760px' }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          <Fachada />
          <ellipse cx={MEC.x} cy={MEC.y + 440 * MEC.s} rx={80} ry={14} fill="#000" opacity={0.2} />
          <g transform={`translate(${MEC.x},${MEC.y}) scale(${MEC.s})`}>
            <Piernas />
            <Mecanico frame={f} p={p} />
            <BrazosMecanico frame={f} p={p} />
          </g>
          {globo > 0.02 ? (
            <g transform={`translate(806,636) scale(${globo})`}>
              <path d="M-96 -44 H96 Q116 -44 116 -24 V24 Q116 44 96 44 H-40 L-92 80 L-78 44 H-96 Q-116 44 -116 24 V-24 Q-116 -44 -96 -44Z" fill="#fff" stroke={C.marino} strokeWidth={7} />
              <text x={0} y={19} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={54} fill={C.marino}>¡Aquí!</text>
            </g>
          ) : null}
          <Humo f={f} />
          <g transform={`translate(${x},${SUELO_AUTO - salto}) scale(${ESC_AUTO})`}>
            <AutoLado />
            <Conductor />
            <Ruedas giro={x * 0.9} />
          </g>
          <Puf f={f} en={3} dx={300} />
          <Puf f={f} en={38} dx={330} />
        </svg>
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: C.amarillo, color: C.marino, fontFamily: FUENTE, fontWeight: 800, textAlign: 'center', padding: '14px 46px 18px', borderRadius: 44, boxShadow: '0 8px 0 rgba(0,0,0,0.15)', lineHeight: 1.12 }}>
          <div style={{ fontSize: 46 }}>Mecánico:</div>
          <div style={{ fontSize: 66 }}>¿cuántos pasan de largo?</div>
        </div>
      </div>
      <Subtitulo palabras={SUB_GANCHO} desde={6} />
    </AbsoluteFill>
  );
};
