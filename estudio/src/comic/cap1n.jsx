// Capitulo 1, enfoque nuevo (10-dic-2026): Don Cobra (mecanico que cobra de mas) y Repuestin con capa.
// Se aprueba escena por escena. Reusa el fondo, el auto y a Seba de las escenas aprobadas.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CunadoInclinado, SebaRasca, SebaSentado, LuchoRevisa, CunadoRetrocede, CabezaSeba } from './perfil.jsx';
import { Entrada, AutoCapo, Globo, Cartel, CajaAbierta, Boleta, Golpe } from './cap1.jsx';
import { L, G, EXPRESIONES } from './personaje.jsx';
import { Repuestin } from './nuevos.jsx';

const FUENTE = "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif";
const MANO = "'Patrick Hand','Comic Neue','Segoe Print',cursive";
const AZ = '#0F4EC2', AM = '#F8C805', ROJO = '#D7263D';
const S = { stroke: L, strokeWidth: G, strokeLinejoin: 'round', strokeLinecap: 'round' };

/* fajo de billetes y monedas (para la nube de pensamiento) */
const Plata = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} {...S} strokeWidth={5}>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i * 6},${-i * 16})`}>
        <rect x={-70} y={-22} width={130} height={44} rx={6} fill={i === 2 ? '#93D37C' : '#7FC46A'} />
        <rect x={-14} y={-22} width={18} height={44} fill="#F2E3A0" />
        <circle cx={-44} cy={0} r={11} fill="none" stroke="#3E8A3A" strokeWidth={4} />
      </g>
    ))}
    {[[84, 14], [104, 4], [92, -12]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={22} ry={12} fill="#F2C230" />)}
  </g>
);

/* nube de pensamiento con burbujitas hacia la cabeza */
const Nube = ({ x, y, w, h, hacia, children }) => {
  const r = h / 2;
  const bordes = [[x + r * 0.9, y + r], [x + w * 0.3, y + r * 0.55], [x + w * 0.55, y + r * 0.45], [x + w * 0.78, y + r * 0.6], [x + w - r * 0.9, y + r], [x + w * 0.7, y + h - r * 0.45], [x + w * 0.42, y + h - r * 0.4], [x + w * 0.2, y + h - r * 0.55]];
  return (
    <g>
      {bordes.map(([cx, cy], i) => <circle key={`b${i}`} cx={cx} cy={cy} r={r * 0.62} fill={L} stroke={L} strokeWidth={G * 2} />)}
      {bordes.map(([cx, cy], i) => <circle key={`r${i}`} cx={cx} cy={cy} r={r * 0.62} fill="#fff" />)}
      {[0.35, 0.62, 0.84].map((t, i) => <circle key={i} cx={x + w * 0.62 + (hacia[0] - x - w * 0.62) * t} cy={y + h + (hacia[1] - y - h) * t} r={18 - i * 5} fill="#fff" {...S} strokeWidth={5} />)}
      {children}
    </g>
  );
};

/* la lista de Don Cobra, en una hoja sobre un atril */
const Lista = () => {
  const item = (y, titulo, nota) => (
    <g>
      <rect x={28} y={y - 34} width={42} height={42} rx={6} fill="#fff" stroke={L} strokeWidth={5} />
      <path d={`M34 ${y - 14} L48 ${y} L76 ${y - 44}`} fill="none" stroke={ROJO} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <text x={92} y={y - 4} fontFamily={MANO} fontWeight={700} fontSize={40} fill={L}>{titulo}</text>
      <text x={98} y={y + 30} fontFamily={MANO} fontSize={28} fill="#3B4A5E">{nota}</text>
    </g>
  );
  return (
    <g>
      <path d="M150 430 L124 520 M300 430 L326 520" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M150 430 L124 520 M300 430 L326 520" stroke="#8A5A36" strokeWidth={10} strokeLinecap="round" />
      <g transform="rotate(3 220 200)">
        <rect x={10} y={10} width={420} height={440} rx={10} fill={L} />
        <rect x={0} y={0} width={420} height={440} rx={10} fill="#FFF8E6" {...S} />
        <text x={30} y={62} fontFamily={MANO} fontWeight={700} fontSize={50} fill={L}>Diagnóstico:</text>
        <path d="M30 78 L300 74" stroke={L} strokeWidth={5} strokeLinecap="round" />
        {item(146, 'Falla grave', '(que no tiene)')}
        {item(232, 'Piezas nuevas', '(que no necesita)')}
        {item(318, 'Mano de obra', '(exagerada)')}
        <text x={30} y={414} fontFamily={MANO} fontWeight={700} fontSize={44} fill={L}>Total:</text>
        <text x={150} y={416} fontFamily={MANO} fontWeight={700} fontSize={50} fill={ROJO}>$$$$$</text>
        <ellipse cx={218} cy={400} rx={92} ry={32} fill="none" stroke={ROJO} strokeWidth={6} transform="rotate(-4 218 400)" />
      </g>
    </g>
  );
};

/* ===================== ESCENA 1: Don Cobra da su "diagnostico" ===================== */
export const Escena1N = () => (
  <AbsoluteFill style={{ fontFamily: FUENTE, color: L }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Entrada />
      <g transform="translate(726,1480)"><AutoCapo /></g>
      <g transform="translate(868,1500) scale(-1,1)"><CunadoInclinado uid="n1" estafa expresion="picaro" /></g>
      <g transform="translate(208,1850) scale(1.0)"><SebaRasca uid="n1" /></g>
      <g transform="translate(600,1400)"><Lista /></g>
      <Nube x={60} y={520} w={380} h={190} hacia={[470, 820]}><Plata x={230} y={640} s={0.95} />
        <text x={360} y={600} fontFamily={FUENTE} fontWeight={800} fontSize={64} fill={ROJO} transform="rotate(12 360 600)">!!</text>
      </Nube>
      <Globo x={480} y={510} w={560} h={130} cola={[700, 640, 770]} letra={50}>Esto le va a salir caro.</Globo>
    </svg>
    <Cartel>Tercera visita al mecánico<br />y <span style={{ color: AZ, fontStyle: 'italic' }}>el auto sigue igual.</span></Cartel>
    <div style={{ position: 'absolute', left: 108, top: 170, background: AM, border: `7px solid ${L}`, padding: '6px 24px', fontSize: 38, fontWeight: 800, transform: 'rotate(-3deg)', boxShadow: `7px 7px 0 ${L}` }}>CAPÍTULO 1</div>
    <div style={{ position: 'absolute', right: 90, top: 450, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
  </AbsoluteFill>
);

/* ===================== ESCENA 2: Seba con las cajas; al fondo, Don Cobra sigue en el motor ===================== */
export const Escena2N = () => (
  <AbsoluteFill style={{ fontFamily: FUENTE, color: L }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Entrada />
      <g transform="translate(784,1420) scale(0.8)"><AutoCapo /></g>
      <g transform="translate(898,1436) scale(-0.8,0.8)"><CunadoInclinado uid="n2" estafa expresion="picaro" /></g>
      <CajaAbierta x={900} y={1622} n={3} tipo="filtro" s={0.95} rot={3} />
      <g transform="translate(330,1832) scale(1.42)"><SebaSentado uid="n2" /></g>
      <Boleta x={640} y={1650} rot={-24} s={0.9} /><Boleta x={575} y={1868} rot={72} />
      <CajaAbierta x={750} y={1852} n={1} tipo="bateria" s={1.04} rot={-3} />
      <CajaAbierta x={944} y={1874} n={2} tipo="bujias" s={1.0} rot={4} />
      <Globo x={90} y={490} w={600} h={140} cola={[300, 340, 720]}>Ya cambié… tres.</Globo>
    </svg>
    <Cartel top={200}>Batería, bujías, filtro…<br /><span style={{ color: AZ, fontStyle: 'italic' }}>y nada.</span></Cartel>
    <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
  </AbsoluteFill>
);

/* ===================== ESCENA 3: llega Repuestin volando y le muestra la app a Seba ===================== */
const Chip = ({ children }) => (
  <div style={{ background: '#fff', border: `6px solid ${L}`, borderRadius: 999, padding: '3px 14px', fontSize: 27, fontWeight: 800, boxShadow: `5px 5px 0 ${L}`, whiteSpace: 'nowrap' }}>
    <span style={{ color: '#1E9E5A' }}>✓</span> {children}
  </div>
);
export const Escena3N = ({ pantalla }) => (
  <AbsoluteFill style={{ fontFamily: FUENTE, color: L }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Entrada />
      {/* lineas de velocidad: viene volando desde la izquierda */}
      {[[10, 1250, 120], [0, 1360, 150], [20, 1470, 110]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} L${x + w} ${y}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" />)}
      <ellipse cx={300} cy={1862} rx={150} ry={18} fill={L} opacity={0.14} />
      <g transform="translate(280,1730) rotate(-6) scale(0.84)"><Repuestin uid="n3" pose="celular" capa="izq" vuelo={1} sombra={false} /></g>
      <g transform="translate(868,1850) scale(-0.95,0.95)"><SebaRasca expresion="sorpresa" uid="n3" /></g>
      <Globo x={420} y={790} w={620} h={210} letra={44} cola={[520, 344, 1112]} lineas={['No tienes por qué aguantar', 'a un mecánico que', 'te cobra de más.']} />
    </svg>
    <div style={{ position: 'absolute', left: 70, top: 160, width: 920, border: `10px solid ${L}`, borderRadius: 42, overflow: 'hidden', background: '#fff', boxShadow: `12px 12px 0 ${L}`, lineHeight: 0 }}>
      <img src={pantalla} style={{ width: 920, display: 'block' }} />
    </div>
    <div style={{ position: 'absolute', left: 110, top: 628, background: AM, border: `7px solid ${L}`, padding: '4px 24px', fontSize: 36, fontWeight: 800, transform: 'rotate(-2deg)', boxShadow: `7px 7px 0 ${L}` }}>repuestop.cl/fallas</div>
    <div style={{ position: 'absolute', left: 60, top: 712, width: 960, display: 'flex', justifyContent: 'center', gap: 10 }}>
      <Chip>Talleres acreditados</Chip><Chip>Con opiniones</Chip><Chip>Agendas tu hora</Chip>
    </div>
    <div style={{ position: 'absolute', right: 70, top: 96, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
  </AbsoluteFill>
);

/* ===================== ESCENA 7: llega Don Lucho (taller acreditado); Don Cobra se va y bota las cajas ===================== */
export const Escena7N = () => (
  <AbsoluteFill style={{ fontFamily: FUENTE, color: L }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Entrada />
      <g transform="translate(330,1632) scale(0.9)"><AutoCapo /></g>
      <g transform="translate(452,1652) scale(-0.9,0.9)"><LuchoRevisa uid="n7" /></g>
      <CajaAbierta x={968} y={1352} n={3} tipo="filtro" s={0.78} rot={34} />
      <CajaAbierta x={992} y={1540} n={2} tipo="bujias" s={0.76} rot={-38} />
      <CajaAbierta x={952} y={1758} n={1} tipo="bateria" s={0.86} rot={13} />
      <g transform="translate(748,1732) scale(-0.94,0.94)"><CunadoRetrocede uid="n7" estafa /></g>
      <Golpe x={924} y={1422} s={0.7} />
      <path d="M930 1196 q46 -20 94 2 M960 1166 q30 -10 56 2" fill="none" {...S} strokeWidth={8} />
      <Globo x={60} y={520} w={600} h={190} letra={52} cola={[240, 222, 950]} lineas={['Vamos a revisarlo', 'con calma.']} />
    </svg>
    <Cartel top={200}>Llega Don Lucho,<br /><span style={{ color: AZ, fontStyle: 'italic' }}>de un taller acreditado.</span></Cartel>
    <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
  </AbsoluteFill>
);

/* ---------- el mismo auto con el capo cerrado, andando, con Seba al volante. (0,0) = suelo bajo el parachoques ---------- */
export const AutoAndando = ({ color = '#3F86C9', sombra = '#2F6DA8', habla = null, uid = 'a' }) => {
  const vidrio = 'M-622 -574 Q-596 -572 -576 -548 L-436 -356 L-700 -356 L-700 -574 Z';
  return (
    <g {...S}>
      <ellipse cx={-520} cy={4} rx={640} ry={34} fill={L} opacity={0.22} stroke="none" />
      {/* humo del escape y lineas de velocidad */}
      {[[-1330, -110, 46], [-1420, -140, 60], [-1530, -120, 40]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#E6E9EF" strokeWidth={6} />)}
      {[[-1500, -420, 220], [-1560, -300, 260], [-1480, -200, 160]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} L${x + w} ${y}`} stroke="#fff" strokeWidth={20} fill="none" />)}
      {/* cabina */}
      <path d="M-1250 -330 L-1250 -590 Q-1240 -610 -1180 -612 L-640 -612 Q-590 -606 -560 -570 L-388 -338 Z" fill={color} />
      <path d={vidrio} fill="#CDE8FA" />
      <rect x={-1180} y={-574} width={440} height={218} rx={18} fill="#CDE8FA" />
      {/* Seba manejando, feliz, visto de lado por el vidrio de adelante */}
      <clipPath id={`vidrio-${uid}`}><path d={vidrio} /></clipPath>
      <g clipPath={`url(#vidrio-${uid})`}>
        <path d="M-700 -356 C-702 -400 -680 -420 -640 -420 C-600 -420 -584 -396 -580 -356 Z" fill="#2E7D6B" />
        <g transform="translate(-616,-470) scale(0.52)"><CabezaSeba e={EXPRESIONES.feliz} habla={habla} uid={uid} mirada={[0.8, 0]} /></g>
        <ellipse cx={-492} cy={-404} rx={14} ry={46} transform="rotate(-18 -492 -404)" fill="none" stroke={L} strokeWidth={12} />
        <circle cx={-500} cy={-388} r={14} fill="#EDB48C" strokeWidth={5} />
      </g>
      <path d={vidrio} fill="none" />
      <path d="M-1120 -540 L-1040 -450" fill="none" stroke="#fff" strokeWidth={12} />
      {/* carroceria con el capo cerrado */}
      <path d="M-1260 -80 L-1260 -330 Q-1250 -344 -1220 -344 L-392 -340 L-52 -304 Q18 -292 24 -226 L34 -118 Q34 -74 -14 -70 L-80 -70 Q-92 -262 -232 -262 Q-372 -262 -386 -70 Z" fill={color} />
      <path d="M-384 -338 Q-220 -330 -60 -300" fill="none" strokeWidth={5} opacity={0.6} />
      <path d="M-1260 -130 L-380 -130 L-386 -70 L-1260 -70 Z" fill={sombra} />
      <path d="M-440 -340 L-440 -132 M-720 -340 L-720 -132" fill="none" strokeWidth={5} />
      <rect x={-690} y={-300} width={70} height={18} rx={9} fill="#C7CDD8" />
      <path d="M-452 -356 Q-440 -412 -384 -400 Q-366 -372 -386 -352 Z" fill={sombra} />
      <path d="M-52 -282 Q10 -276 14 -230 L-36 -226 Q-58 -250 -52 -282 Z" fill="#FFF1B8" />
      <path d="M-66 -132 L36 -134 Q48 -76 -10 -70 L-76 -70 Z" fill="#C7CDD8" />
      {[-233, -1030].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-116} r={120} fill="#26262E" />
          <circle cx={x} cy={-116} r={68} fill="#D9DEE8" />
          {[0, 72, 144, 216, 288].map((r) => <path key={r} d={`M${x} -134 L${x} -170`} transform={`rotate(${r + 20} ${x} -116)`} strokeWidth={15} stroke="#7B8798" />)}
          <circle cx={x} cy={-116} r={20} fill="#7B8798" />
          <path d={`M${x - 150} -60 A160 160 0 0 1 ${x - 120} -200`} fill="none" stroke="#fff" strokeWidth={10} />
        </g>
      ))}
    </g>
  );
};

/* ===================== ESCENA 8: Seba se va andando; Repuestin cierra con el mensaje ===================== */
export const Escena8N = () => (
  <AbsoluteFill style={{ fontFamily: FUENTE, color: L }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Entrada />
      <g transform="translate(1060,1520) scale(0.72)"><AutoAndando uid="n8" /></g>
      <g transform="translate(250,1880) scale(0.7)"><Repuestin uid="n8" /></g>
      <Globo x={26} y={900} w={680} h={190} letra={44} cola={[210, 250, 1262]} lineas={['Con RepuesTop, encuentra', 'talleres acreditados.']} />
    </svg>
    <Cartel top={200}>Seba ya anda<br /><span style={{ color: AZ, fontStyle: 'italic' }}>tranquilo.</span></Cartel>
    <div style={{ position: 'absolute', right: 90, top: 410, fontSize: 26, fontWeight: 700, background: '#ffffffcc', padding: '4px 14px', borderRadius: 10 }}>Recreación</div>
  </AbsoluteFill>
);
