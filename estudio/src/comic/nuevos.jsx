// Capitulo 1, enfoque nuevo (10-dic-2026): Repuestin con capa (mascota de la marca en estilo comic)
// y lamina de personajes para aprobar. Pies en (0,0), alto aprox. 950, mirando a la derecha.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, G, EXPRESIONES, Brazo, Ojos, Cejas, Boca, Sombra, Tubo, Zapato } from './personaje.jsx';
import { Personaje } from './elenco.jsx';
import { LOGO_VB, LOGO_PATHS } from './logo_icono.js';

const FUENTE = "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif";
const AZ = '#0F4EC2', AM = '#F8C805';
const S = { stroke: L, strokeWidth: G, strokeLinejoin: 'round', strokeLinecap: 'round' };
const linea = { fill: 'none', ...S };

/* Autito del logo, en una linea. (0,0) = centro */
export const AutoLogo = ({ x = 0, y = 0, s = 1, color = AZ, w = 6 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-34 8 L-34 -2 Q-32 -10 -22 -12 L-12 -24 Q-8 -28 0 -28 L14 -28 Q22 -28 26 -22 L32 -12 Q38 -10 38 0 L38 8 Z" />
    <circle cx={-18} cy={10} r={7} fill="#fff" /><circle cx={22} cy={10} r={7} fill="#fff" />
  </g>
);

/* Logo oficial (autito con engranaje y visto bueno). (x,y) = centro, w = ancho */
export const LogoOficial = ({ x, y, w }) => {
  const [vx, vy, vw, vh] = LOGO_VB.split(' ').map(Number);
  const k = w / vw;
  return <g transform={`translate(${x - w / 2},${y - (vh * k) / 2}) scale(${k}) translate(${-vx},${-vy})`}>{LOGO_PATHS.map((p, i) => <path key={i} d={p.d} fill={p.fill} fillRule="evenodd" />)}</g>;
};
const MARCA = "'Montserrat','Plus Jakarta Sans',Arial,sans-serif";
export const NombreMarca = ({ x, y, size }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={MARCA} fontWeight={700} fontSize={size} letterSpacing={-0.3}><tspan fill="#3B4A5E">Repues</tspan><tspan fill={AZ}>Top</tspan></text>
);

const NAVY = '#1E2F5C', NAVY2 = '#16244A', CAPA = '#2563D9', CAPA2 = '#1A47A8';

/* ===================== REPUESTIN con capa ===================== */
export const Repuestin = ({ expresion = 'feliz', habla = null, uid = 'r', mirada = [0.35, 0], vuelo = 0 }) => {
  const e = EXPRESIONES[expresion];
  const id = `repuestin-${expresion}-${uid}`;
  const piel = '#F2C29A', pelo = '#FAFBFD', peloS = '#C9CFDA', cana = '#FFFFFF', canaS = '#C9CFDA', cejas = '#F1F3F7';
  const h = [[-112, -548], [118, -548]];
  const comun = { piel, manga: NAVY, puno: NAVY2 };
  const pa = { codo: [h[0][0] - 96, h[0][1] + 94], muneca: [h[0][0] - 14, h[0][1] + 162], mano: 'puno' };
  const pb = { codo: [h[1][0] + 92, h[1][1] + 78], muneca: [h[1][0] + 128, h[1][1] - 12], mano: 'pulgar' };
  const ola = vuelo * 30;
  return (
    <g>
      <Sombra rx={200} />
      {/* capa: sale de los hombros y flamea hacia atras (izquierda) */}
      <path d={`M-100 -566 C-200 -470 ${-290 - ola} -300 ${-330 - ola} -120 Q${-250 - ola} -150 ${-200 - ola} -96 Q${-140} -140 -90 -110 L-60 -300 Z`} fill={CAPA} {...S} />
      <path d={`M-96 -540 C-170 -440 ${-230 - ola} -310 ${-262 - ola} -150`} {...linea} stroke={CAPA2} strokeWidth={14} />
      {/* piernas del overol, con bolsillos */}
      <Tubo d="M-60 -330 L-66 -50" color={NAVY} w={92} />
      <Tubo d="M60 -330 L66 -50" color={NAVY} w={92} />
      <rect x={-102} y={-250} width={50} height={64} rx={8} fill={NAVY2} {...S} strokeWidth={5} />
      <rect x={70} y={-250} width={50} height={64} rx={8} fill={NAVY2} {...S} strokeWidth={5} />
      <path d="M-66 -120 L-66 -60 M66 -120 L66 -60" {...linea} stroke="#C9D3EA" strokeWidth={4} />
      <Zapato x={-66} color="#5B4030" suela="#2E241D" />
      <Zapato x={72} color="#5B4030" suela="#2E241D" />
      <Brazo hombro={h[0]} {...pa} {...comun} />
      {/* torso del overol: guatita redonda */}
      <path d="M-132 -566 Q0 -606 138 -566 Q196 -430 164 -310 Q0 -276 -156 -310 Q-190 -430 -132 -566 Z" fill={NAVY} {...S} />
      <path d="M10 -590 L14 -300" {...linea} stroke="#C9D3EA" strokeWidth={5} />
      <path d="M-160 -336 Q2 -300 168 -336 L166 -304 Q2 -268 -158 -304 Z" fill={NAVY2} {...S} />
      <rect x={-6} y={-338} width={34} height={30} rx={5} fill="#C7CDD8" {...S} strokeWidth={5} />
      {/* bolsillo del pecho con llave y lapiz, y nombre */}
      <path d="M-96 -486 L-84 -540 L-64 -538 L-74 -484 Z" fill="#C7CDD8" {...S} strokeWidth={5} />
      <circle cx={-80} cy={-548} r={14} fill="none" stroke={L} strokeWidth={14} /><circle cx={-80} cy={-548} r={14} fill="none" stroke="#C7CDD8" strokeWidth={6} />
      <rect x={-54} y={-532} width={14} height={50} rx={4} fill={AM} {...S} strokeWidth={4} />
      <rect x={-118} y={-492} width={108} height={70} rx={8} fill={NAVY2} {...S} strokeWidth={5} />
      <rect x={-112} y={-478} width={96} height={30} rx={5} fill="#fff" stroke={L} strokeWidth={4} />
      <text x={-64} y={-456} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={17} fill={AZ}>Repuestín</text>
      {/* parche de la marca */}
      <rect x={42} y={-496} width={96} height={62} rx={8} fill="#fff" stroke={L} strokeWidth={5} />
      <LogoOficial x={90} y={-474} w={56} />
      <NombreMarca x={90} y={-444} size={15} />
      {/* cuello del overol y broche de la capa */}
      <path d="M-70 -590 L6 -536 L-14 -604 Z M90 -590 L18 -536 L36 -606 Z" fill={NAVY} {...S} />
      <circle cx={12} cy={-574} r={32} fill="#fff" {...S} />
      <LogoOficial x={12} y={-574} w={46} />
      <Brazo hombro={h[1]} {...pb} {...comun} tapa />
      {/* pelo de atras: abundante, entrecano, asoma bajo la gorra hasta la nuca */}
      <path d="M-112 -806 C-152 -804 -164 -768 -150 -748 C-166 -730 -158 -694 -132 -688 C-116 -674 -100 -688 -96 -704 C-84 -730 -80 -772 -66 -806 Z" fill={pelo} {...S} />
      <path d="M-136 -776 Q-146 -762 -138 -748 M-140 -726 Q-146 -710 -134 -700" {...linea} stroke={peloS} strokeWidth={5} />
      {/* cabeza redonda, mas juvenil */}
      <ellipse cx={12} cy={-722} rx={118} ry={122} fill={piel} {...S} />
      <path d="M-104 -806 C-110 -776 -102 -738 -90 -716 C-80 -742 -76 -778 -64 -806 Z" fill={pelo} {...S} />
      <path d="M-126 -760 Q-130 -732 -118 -706" {...linea} stroke={peloS} strokeWidth={5} />
      <path d="M102 -806 C130 -796 138 -766 128 -742 C138 -736 132 -718 120 -720 C114 -742 106 -768 92 -792 Z" fill={pelo} {...S} />
      <path d="M-100 -720 C-126 -732 -134 -692 -112 -678 C-100 -672 -92 -686 -92 -698 Z" fill={piel} {...S} />
      <Ojos x={-8} y={-750} rx={36} ry={40} sep={72} piel={piel} e={e} id={id} mirada={mirada} />
      {/* gorra a la medida de la cabeza: copa blanca con el logo oficial, panel y visera azules */}
      <path d="M-112 -804 C-118 -876 -56 -900 14 -900 C88 -898 130 -864 128 -808 Q10 -836 -112 -804 Z" fill="#fff" {...S} />
      <path d="M-112 -804 C-118 -860 -100 -884 -72 -894 C-86 -862 -88 -832 -82 -812 Z" fill={NAVY} {...S} />
      <path d="M-6 -822 Q80 -852 174 -806 Q174 -788 148 -792 Q74 -814 -6 -806 Z" fill={NAVY} {...S} />
      <circle cx={14} cy={-900} r={10} fill={NAVY} {...S} strokeWidth={5} />
      <LogoOficial x={30} y={-872} w={56} />
      <NombreMarca x={30} y={-840} size={15} />
      <Cejas x={-10} y={-796} sep={74} e={e} color={cejas} h={15} />
      {/* nariz redonda, cachete y bigote corto y ordenado (la boca queda dentro de la cara) */}
      <circle cx={-34} cy={-690} r={20} fill="#F29C8A" opacity={0.45} />
      <ellipse cx={76} cy={-708} rx={34} ry={27} fill="#EBA57E" {...S} />
      <path d="M-2 -664 C8 -690 44 -694 62 -680 C80 -694 118 -690 126 -662 C112 -670 100 -656 84 -662 C72 -652 58 -660 52 -664 C40 -652 20 -658 14 -662 C6 -654 0 -656 -2 -664 Z" fill={cana} {...S} />
      <path d="M26 -674 Q42 -680 54 -674 M74 -674 Q92 -682 108 -672" {...linea} stroke={canaS} strokeWidth={5} />
      <Boca x={44} y={-640} tipo={e.boca} habla={habla} s={0.7} />
    </g>
  );
};

/* ===================== Lamina para aprobar (1880 x 1180) ===================== */
const Tarjeta = ({ x, nombre, rol, nota, color, nuevo, children, vb = '-340 -1030 680 1080' }) => (
  <div style={{ position: 'absolute', left: x, top: 200, width: 430, height: 940, boxSizing: 'border-box', background: '#fff', border: `6px solid ${L}`, borderRadius: 34, overflow: 'hidden', boxShadow: `10px 10px 0 ${L}` }}>
    <svg width={418} height={640} viewBox={vb} style={{ display: 'block', background: '#E6EEFB' }}>
      <circle cx={10} cy={-560} r={320} fill={color} opacity={0.16} />
      {children}
    </svg>
    {nuevo ? <div style={{ position: 'absolute', left: 16, top: 16, background: AM, border: `5px solid ${L}`, padding: '2px 14px', fontSize: 26, fontWeight: 800 }}>NUEVO</div> : null}
    <div style={{ borderTop: `6px solid ${L}`, padding: '12px 22px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 22, height: 22, borderRadius: 11, background: color, border: `4px solid ${L}` }} />
        <div style={{ fontSize: 40, fontWeight: 800 }}>{nombre}</div>
      </div>
      <div style={{ fontSize: 25, fontWeight: 700, color: '#3B4A5E', marginTop: 4 }}>{rol}</div>
      <div style={{ fontSize: 22, fontWeight: 600, marginTop: 8, lineHeight: 1.25 }}>{nota}</div>
    </div>
  </div>
);

export const LaminaCap1Nuevo = () => (
  <AbsoluteFill style={{ background: '#FFF6DF', fontFamily: FUENTE, color: L }}>
    <div style={{ position: 'absolute', left: 60, top: 36, fontSize: 64, fontWeight: 800 }}>Capítulo 1 · personajes del enfoque nuevo</div>
    <div style={{ position: 'absolute', left: 62, top: 118, fontSize: 30, fontWeight: 600, color: '#3B4A5E' }}>«El auto de Seba» · propuesta para aprobar (10-dic)</div>
    <Tarjeta x={50} nombre="Don Cobra" rol="Mecánico que cobra de más" color="#D9463E" nuevo nota="El Cuñado convertido: delantal sucio, billetes en el bolsillo y pulsera de oro. Cara de malo: cejas en V y bigote enroscado.">
      <Personaje quien="cunado" expresion="picaro" pose="cintura" estafa uid="lam" mirada={[0.7, 0.3]} />
    </Tarjeta>
    <Tarjeta x={510} nombre="Repuestín" rol="El héroe de RepuesTop" color={CAPA} nuevo nota="La mascota de la marca, más joven, con capa azul. Reemplaza a Cata: le muestra a Seba cómo pedir un diagnóstico.">
      <Repuestin uid="lam" />
    </Tarjeta>
    <Tarjeta x={970} nombre="Seba" rol="El dueño del auto" color="#2E7D6B" nota="Sin cambios. Le cree al último que le habló.">
      <Personaje quien="seba" uid="lam" />
    </Tarjeta>
    <Tarjeta x={1430} nombre="Don Lucho" rol="Mecánico de un taller acreditado" color="#E0AE00" nota="Sin cambios. El buen mecánico que llega por la app.">
      <Personaje quien="lucho" uid="lam" />
    </Tarjeta>
  </AbsoluteFill>
);

/* Caras del estafador y de Repuestin, para revisar de cerca */
export const CarasNuevos = () => {
  const ex = ['picaro', 'canchero', 'sorpresa', 'preocupado', 'feliz'];
  return (
    <AbsoluteFill style={{ background: '#FFF6DF', fontFamily: FUENTE, color: L }}>
      {ex.map((n, j) => <div key={n} style={{ position: 'absolute', left: 260 + j * 300, top: 20, width: 280, textAlign: 'center', fontSize: 30, fontWeight: 800 }}>{n}</div>)}
      {[['Don Cobra', (n) => <Personaje quien="cunado" expresion={n} pose="quieto" estafa uid="cara" />], ['Repuestín', (n) => <Repuestin expresion={n === 'picaro' ? 'neutro' : n} uid={`cara${n}`} />]].map(([nom, f], i) => (
        <React.Fragment key={nom}>
          <div style={{ position: 'absolute', left: 30, top: 180 + i * 320, width: 220, fontSize: 34, fontWeight: 800 }}>{nom}</div>
          {ex.map((n, j) => (
            <svg key={n} width={280} height={280} viewBox="-200 -990 440 440" style={{ position: 'absolute', left: 260 + j * 300, top: 70 + i * 320, background: '#E6EEFB', border: `5px solid ${L}`, borderRadius: 24 }}>{f(n)}</svg>
          ))}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
