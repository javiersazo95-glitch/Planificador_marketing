// REEL TALLERES animado «¿Los clientes llegan solo por recomendación?» — mismo estilo que el reel de tiendas.
// Personaje nuevo: el mecánico (mameluco azul de marca, paño rojo en el bolsillo), detrás del banco de trabajo.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Nube, Ampolleta, Subtitulo } from './prueba_patente.jsx';
import { FPS, S, PIEL, PIEL_OSC, tw, mix, ang, MESON_Y, CINTURA_Y, ESCALA, ManoPlana, interpBrazo } from './reel_tiendas.jsx';

const MAMELUCO = '#0F4EC2', MAMELUCO_OSC = '#0B3C99', PELO = '#2A1E16';
const METAL = '#9AA6BA', METAL_OSC = '#6F7C92';

/* ---------------- Fondo: taller ---------------- */
const Herramienta = ({ tipo, x, y, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} fill={C.gris}>
    {tipo === 'llave' ? (<g><rect x={-7} y={-60} width={14} height={110} rx={7} /><path d="M-22 -62 a22 22 0 1 1 44 0 l-10 0 l0 -14 l-24 0 l0 14 Z" /></g>) : null}
    {tipo === 'martillo' ? (<g><rect x={-6} y={-40} width={12} height={100} rx={5} fill="#8A5A34" /><rect x={-34} y={-62} width={68} height={26} rx={6} /></g>) : null}
    {tipo === 'destornillador' ? (<g><rect x={-10} y={-56} width={20} height={44} rx={8} fill="#E5483A" /><rect x={-3} y={-14} width={6} height={70} rx={3} /></g>) : null}
    {tipo === 'alicate' ? (<g><path d="M-6 -60 L-14 40 L-4 40 L2 -20Z M6 -60 L14 40 L4 40 L-2 -20Z" /><rect x={-16} y={10} width={10} height={44} rx={5} fill="#F8C805" transform="rotate(8)" /><rect x={6} y={10} width={10} height={44} rx={5} fill="#F8C805" transform="rotate(-8)" /></g>) : null}
  </g>
);
const Neumatico = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={0} rx={120} ry={34} fill="#2B2F38" />
    <ellipse cx={0} cy={-6} rx={120} ry={34} fill="#3A3F4A" />
    <ellipse cx={0} cy={-6} rx={56} ry={15} fill="#22252C" />
  </g>
);
const Reloj = ({ frame }) => {
  const min = (frame * 2) % 360;
  return (
    <g transform="translate(130,880)">
      <circle r={62} fill="#fff" stroke={C.marino} strokeWidth={10} />
      {[0, 90, 180, 270].map((a) => <rect key={a} x={-3} y={-50} width={6} height={12} fill={C.marino} transform={`rotate(${a})`} />)}
      <rect x={-4} y={-26} width={8} height={30} rx={4} fill={C.marino} transform="rotate(-60)" />
      <rect x={-3} y={-44} width={6} height={48} rx={3} fill="#E5483A" transform={`rotate(${min})`} />
      <circle r={7} fill={C.marino} />
    </g>
  );
};
// Pizarra de la agenda semanal colgada en el tablero: todos los días en blanco (el dolor del gancho)
const DIAS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE'];
// citas = { MAR: ['10:00 Frenos', t] } con t de 0 a 1 (se escribe de izquierda a derecha); brillo opcional desde afuera
const Pizarra = ({ frame, citas = {}, brilloExt }) => {
  const brillo = brilloExt !== undefined ? brilloExt : clamp01(tw(frame, 22, 30)) * (1 - clamp01(tw(frame, 58, 66)));
  const pulso = 0.6 + 0.4 * Math.sin(frame / 3);
  return (
    <g transform="translate(84,380)">
      <rect x={-10} y={-10} width={316} height={448} rx={16} fill={C.amarillo} opacity={brillo * pulso} />
      <rect x={0} y={0} width={296} height={428} rx={10} fill={C.gris} />
      <rect x={10} y={10} width={276} height={408} rx={6} fill="#FFFFFF" />
      <text x={148} y={64} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={40} fill={C.marino}>AGENDA</text>
      <rect x={30} y={80} width={236} height={5} rx={2.5} fill={C.azul} />
      {DIAS.map((d, i) => (
        <g key={d} transform={`translate(0,${126 + i * 62})`}>
          <text x={30} y={10} fontFamily={FUENTE} fontWeight={800} fontSize={30} fill={C.marino}>{d}</text>
          <rect x={112} y={4} width={150} height={4} rx={2} fill="#C7CFDB" />
          {citas[d] ? (
            <g>
              <clipPath id={`cita-${d}`}><rect x={104} y={-30} width={170 * clamp01(citas[d][1])} height={44} /></clipPath>
              <text x={112} y={0} clipPath={`url(#cita-${d})`} fontFamily={FUENTE} fontWeight={800} fontSize={25} fill={C.azul}>{citas[d][0]}</text>
            </g>
          ) : null}
        </g>
      ))}
    </g>
  );
};
export const Taller = ({ frame = 0, desenfoque = 0, citas, brillo }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, filter: desenfoque ? `blur(${desenfoque}px)` : undefined }}>
    <rect width={1080} height={1920} fill="#E3E8F0" />
    <rect y={900} width={1080} height={1020} fill="#CBD3DF" />
    {/* portón abierto a la derecha (por ahí entra el cliente) */}
    <rect x={760} y={560} width={340} height={700} fill="#BFE3FF" />
    <rect x={760} y={1000} width={340} height={260} fill="#9AA9BC" />
    <rect x={740} y={540} width={360} height={30} fill={C.gris} />
    {[0, 1, 2].map((i) => <rect key={i} x={760} y={572 + i * 22} width={340} height={10} fill="#8C99AD" />)}
    <rect x={740} y={540} width={22} height={720} fill={C.gris} />
    {/* tablero de herramientas */}
    <rect x={60} y={300} width={620} height={480} rx={14} fill="#C9A46A" />
    {Array.from({ length: 14 }).map((_, i) => Array.from({ length: 10 }).map((__, j) => (
      <circle key={`${i}-${j}`} cx={90 + i * 42} cy={330 + j * 44} r={4} fill="#A9844C" />
    )))}
    <Pizarra frame={frame} citas={citas} brilloExt={brillo} />
    <Herramienta tipo="destornillador" x={440} y={470} />
    <Herramienta tipo="destornillador" x={500} y={480} rot={6} />
    <Herramienta tipo="alicate" x={600} y={480} />
    {/* neumáticos apilados a la izquierda */}
    <Neumatico x={110} y={1150} /><Neumatico x={110} y={1090} /><Neumatico x={110} y={1030} />
  </svg>
);

/* Banco de trabajo: cubierta de madera vista apenas desde arriba + frente metálico con cajones */
export const Banco = ({ children }) => (
  <g>
    <rect x={-20} y={MESON_Y} width={1120} height={70} fill="#C99A62" />
    <rect x={-20} y={MESON_Y + 62} width={1120} height={14} fill="#A57B47" />
    {children}
    <rect x={-20} y={MESON_Y + 76} width={1120} height={700} fill="#4A5568" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={60 + i * 340} y={MESON_Y + 110} width={300} height={90} rx={10} fill="#5B6779" />
        <rect x={160 + i * 340} y={MESON_Y + 148} width={100} height={14} rx={7} fill={METAL} />
      </g>
    ))}
  </g>
);
export const Tornillo = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={0} y={-10} width={130} height={50} rx={6} fill={C.gris} />
    <rect x={10} y={-50} width={40} height={44} rx={4} fill="#5B6779" />
    <rect x={80} y={-50} width={40} height={44} rx={4} fill="#5B6779" />
    <rect x={120} y={4} width={70} height={12} rx={6} fill={METAL} />
  </g>
);
// llave acostada sobre el banco (después de dejarla)
export const LlaveMesa = ({ x, y }) => (
  <g transform={`translate(${x},${y}) skewX(-14)`}>
    <rect x={-70} y={-7} width={130} height={14} rx={7} fill={METAL} />
    <circle cx={66} cy={0} r={18} fill={METAL} /><circle cx={66} cy={0} r={8} fill="#A57B47" />
    <circle cx={-74} cy={0} r={16} fill={METAL} /><circle cx={-74} cy={0} r={7} fill="#C99A62" />
  </g>
);

/* ---------------- Manos ---------------- */
// Mano derecha (izquierda de la pantalla) empuñando la llave en vertical: dedos envuelven el mango por delante, pulgar encima.
const ManoLlave = ({ x, y }) => (
  <g transform={`translate(${x},${y}) scale(1.22)`}>
    {/* llave: mango vertical y boca arriba */}
    <rect x={-7} y={-96} width={14} height={112} rx={7} fill={METAL} />
    <rect x={-7} y={-96} width={5} height={112} rx={2.5} fill="#B7C1D1" />
    <circle cx={0} cy={-104} r={20} fill={METAL} />
    <circle cx={0} cy={-104} r={9} fill={METAL_OSC} />
    {/* puño */}
    <rect x={-23} y={-16} width={46} height={40} rx={14} fill={PIEL} />
    {[-4, 6, 15].map((yy) => <path key={yy} d={`M-17 ${yy} L13 ${yy}`} stroke={PIEL_OSC} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />)}
    {/* pulgar cruzando por encima, hacia el centro del cuerpo */}
    <path d="M-20 -14 C-10 -24 10 -24 20 -16 C22 -10 16 -6 10 -8 C2 -12 -10 -10 -18 -6 Z" fill={PIEL} />
    <path d="M-12 -10 C-2 -15 8 -14 14 -11" stroke={PIEL_OSC} strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.5} />
  </g>
);

/* ---------------- Brazo con manga de mameluco arremangada ---------------- */
const Brazo = ({ h, c, m, grosor = 48 }) => {
  const mangaFin = mix(c, m, 0.2);
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${c[0]} ${c[1]} L${m[0]} ${m[1]}`} stroke={PIEL} strokeWidth={grosor - 12} />
      <path d={`M${h[0]} ${h[1]} L${c[0]} ${c[1]} L${mangaFin[0]} ${mangaFin[1]}`} stroke={MAMELUCO} strokeWidth={grosor + 4} />
      <path d={`M${c[0]} ${c[1]} L${mangaFin[0]} ${mangaFin[1]}`} stroke={MAMELUCO_OSC} strokeWidth={grosor + 6} strokeLinecap="butt" />
    </g>
  );
};

/* ---------------- Mecánico ---------------- */
// p = { animo, habla, mirada [dx,dy], cabeza (grados), brazoDer {c,m,mano}, brazoIzq {c,m,rot}, parpadeo }
export const Mecanico = ({ frame, p }) => {
  const respira = Math.sin(frame / 14) * 2.5;
  const m = clamp01(p.animo);
  const boca = p.habla > 0 ? 6 + Math.abs(Math.sin(frame / 2.6)) * 12 * p.habla : 0;
  const ceja = (1 - m) * 14;
  const ojoY = 1 - clamp01(p.parpadeo || 0);
  const [mx, my] = p.mirada || [0, 0];
  return (
    <g transform={`translate(0,${respira * 0.3})`}>
      {/* torso: mameluco con cierre, bolsillo y paño rojo */}
      <path d="M-106 -400 C-106 -432 -80 -442 -50 -444 L50 -444 C80 -442 106 -432 106 -400 L114 40 L-114 40Z" fill={MAMELUCO} />
      <path d="M-30 -444 L0 -400 L30 -444Z" fill={MAMELUCO_OSC} />
      <rect x={-3} y={-404} width={6} height={444} fill={MAMELUCO_OSC} />
      <rect x={30} y={-352} width={56} height={60} rx={8} fill={MAMELUCO_OSC} />
      <path d="M40 -352 C44 -380 60 -384 70 -372 C76 -366 74 -356 76 -352 Z" fill="#E5483A" />
      <ellipse cx={-56} cy={-334} rx={30} ry={18} fill="#fff" />
      <rect x={-74} y={-338} width={36} height={6} rx={3} fill={C.azul} opacity={0.6} />
      <rect x={-114} y={-230} width={228} height={18} fill={C.amarillo} opacity={0.95} />
      {/* cabeza */}
      <g transform={`translate(0,${-455 + respira * 0.4}) rotate(${p.cabeza || 0}) translate(0,455)`}>
        <rect x={-24} y={-472} width={48} height={44} fill={PIEL_OSC} />
        <circle cx={0} cy={-548} r={96} fill={PIEL} />
        <ellipse cx={-96} cy={-543} rx={15} ry={23} fill={PIEL} />
        <ellipse cx={96} cy={-543} rx={15} ry={23} fill={PIEL} />
        {/* pelo corto, partido al lado */}
        <path d="M-99 -556 C-108 -670 100 -680 99 -560 C92 -600 70 -616 40 -616 C30 -630 -20 -634 -40 -612 C-66 -606 -90 -590 -99 -556Z" fill={PELO} />
        <path d="M-40 -612 C-20 -640 30 -640 50 -618 C20 -626 -10 -626 -40 -612Z" fill="#3B2A1F" />
        {[-34, 34].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={-548} rx={17} ry={17 * ojoY + 1} fill="#fff" />
            {ojoY > 0.3 ? <circle cx={x + mx * 7} cy={-545 + my * 7} r={8.5} fill={C.marino} /> : null}
          </g>
        ))}
        <g transform={`translate(-36,-586) rotate(${-ceja})`}><rect x={-21} y={-4} width={42} height={9} rx={4} fill={PELO} /></g>
        <g transform={`translate(36,-586) rotate(${ceja})`}><rect x={-21} y={-4} width={42} height={9} rx={4} fill={PELO} /></g>
        <path d="M-6 -530 Q0 -516 8 -524" stroke={PIEL_OSC} strokeWidth={5} strokeLinecap="round" fill="none" />
        <circle cx={-62} cy={-510} r={13} fill="#F29B8C" opacity={0.3 + m * 0.35} />
        <circle cx={62} cy={-510} r={13} fill="#F29B8C" opacity={0.3 + m * 0.35} />
        {boca > 0 ? <ellipse cx={0} cy={-492} rx={16} ry={boca / 2} fill="#7A2E2E" />
          : <path d={`M-26 -494 Q0 ${lerp(-506, -464, m)} 26 -494`} stroke={C.marino} strokeWidth={7} strokeLinecap="round" fill={m > 0.6 ? '#fff' : 'none'} />}
      </g>
    </g>
  );
};
export const BrazosMecanico = ({ frame, p }) => {
  const respira = Math.sin(frame / 14) * 2.5;
  const HD = [-94, -396], HI = [94, -396];
  const bd = p.brazoDer, bi = p.brazoIzq;
  return (
    <g transform={`translate(0,${respira * 0.3})`}>
      <Brazo h={HI} c={bi.c} m={bi.m} />
      <ManoPlana x={bi.m[0]} y={bi.m[1]} pulgar={-1} rot={bi.rot || 0} />
      <Brazo h={HD} c={bd.c} m={bd.m} />
      {bd.mano === 'llave' ? <ManoLlave x={bd.m[0]} y={bd.m[1] - 10} /> : bd.mano === 'nada' ? null : <ManoPlana x={bd.m[0]} y={bd.m[1]} pulgar={1} />}
    </g>
  );
};

export const POSE = {
  llave: { c: [-176, -206], m: [-128, -30], mano: 'llave' },
  llaveArriba: { c: [-172, -224], m: [-128, -60], mano: 'llave' },
  plana: { c: [-176, -200], m: [-110, -4], mano: 'plana' },
  descansa: { c: [168, -204], m: [150, 0], rot: 0 },
};

/* ---------------- Escenas 1 y 2 ---------------- */
export const T_TALLER = { total: 7.1, idea: 3.6, logo: 4.35 };
export const EscenaTaller = () => {
  const f = useCurrentFrame();
  const idea = S(T_TALLER.idea);
  // golpecitos con la llave sobre el banco mientras espera
  // golpecitos desde el cuadro 0: hay movimiento y sonido apenas parte el video
  const golpes = [2, 13, 24, 66, 77, 88];
  let sube = 0;
  golpes.forEach((g0) => { const t = (f - g0) / 10; if (t > 0 && t < 1) sube = Math.sin(t * Math.PI); });
  let brazoDer = interpBrazo(POSE.llave, POSE.llaveArriba, sube);
  if (f >= idea - 2) brazoDer = interpBrazo(POSE.llave, POSE.plana, tw(f, idea - 2, idea + 10));
  const brazoIzq = POSE.descansa;
  // mirada: a cámara (contacto visual), a la agenda vacía (izquierda), al portón (derecha), y a cámara
  const mira = f < 22 ? [0, 0] : f < 60 ? [-0.95, -0.1] : f < idea ? [0.95, 0.1] : [0, 0];
  const cabeza = f < 22 ? 0 : f < 60 ? lerp(0, -6, tw(f, 22, 32)) : f < idea ? lerp(-6, 5, tw(f, 60, 72)) : lerp(5, 0, tw(f, idea, idea + 10));
  // cámara: parte cerca de la cara y se abre para mostrar la agenda vacía
  const zoom = lerp(1.24, 1, tw(f, 0, 30));
  const animo = f < idea ? 0.25 : tw(f, idea, idea + 14);
  const parp = [46, 150, 205].some((b) => f >= b && f < b + 5) ? 1 : 0;
  const nubeOp = f < idea ? tw(f, 84, 98) : 1 - tw(f, idea, idea + 12);
  const bulbo = f >= idea ? spring({ frame: f - idea - 2, fps: FPS, config: { damping: 8, stiffness: 180 } }) : 0;
  const bulboSale = 1 - tw(f, idea + 50, idea + 62);
  const pill = spring({ frame: f - 1, fps: FPS, config: { damping: 14 } }) * (1 - tw(f, idea - 6, idea + 2));
  const logo = spring({ frame: f - S(T_TALLER.logo), fps: FPS, config: { damping: 11, stiffness: 150 } });
  const p = { animo, habla: 0, mirada: mira, cabeza, brazoDer, brazoIzq, parpadeo: parp };
  const llaveEnMesa = brazoDer.mano !== 'llave';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '560px 620px' }}>
      <Taller frame={f} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}>
          <Mecanico frame={f} p={p} />
          <g transform="translate(170,-760)"><Nube frame={f} opacidad={nubeOp} /></g>
          <g transform="translate(200,-760)" opacity={bulboSale}><Ampolleta escala={bulbo} /></g>
        </g>
        <Banco>
          <Tornillo x={760} y={MESON_Y + 14} />
          {llaveEnMesa ? <LlaveMesa x={330} y={MESON_Y + 40} /> : null}
        </Banco>
        <g transform={`translate(540,${CINTURA_Y}) scale(${ESCALA})`}><BrazosMecanico frame={f} p={p} /></g>
      </svg>
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - clamp01(pill)) * -80}px)`, opacity: clamp01(pill) }}>
        <div style={{ background: C.amarillo, color: C.marino, fontFamily: FUENTE, fontWeight: 800, fontSize: 64, padding: '18px 40px', borderRadius: 999, boxShadow: '0 8px 0 rgba(0,0,0,0.15)' }}>Mecánico: ¿te encuentran?</div>
      </div>
      {f >= S(T_TALLER.logo) ? (
        <div style={{ position: 'absolute', top: 245, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${logo})` }}>
          <div style={{ background: '#fff', borderRadius: 40, padding: '22px 44px', display: 'flex', alignItems: 'center', gap: 22, boxShadow: '0 14px 0 rgba(15,78,194,0.25)', border: `6px solid ${C.azul}` }}>
            <Img src={staticFile('logo_icono.svg')} style={{ width: 150, height: 84 }} />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 84, color: C.azul, letterSpacing: -2 }}>Repues<span style={{ color: C.marino }}>Top</span></span>
          </div>
        </div>
      ) : null}
      {f < idea ? (
        <Subtitulo palabras={[['Mecánico,', 1], ['si', 0], ['alguien', 0], ['de', 0], ['tu', 0], ['comuna', 1], ['busca', 0], ['taller', 1], ['hoy,', 0], ['¿te', 0], ['encuentra', 1], ['a', 1], ['ti?', 1]]} desde={6} />
      ) : (
        <Subtitulo palabras={[['Te', 0], ['presento', 0], ['Repuestop:', 1], ['los', 0], ['conductores', 0], ['buscan', 0], ['taller', 1], ['en', 0], ['su', 0], ['comuna', 1]]} desde={idea + 4} />
      )}
    </AbsoluteFill>
  );
};
export const ESCENA_TALLER_FRAMES = S(T_TALLER.total);
