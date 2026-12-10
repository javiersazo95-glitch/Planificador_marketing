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
export const Repuestin = ({ expresion = 'feliz', habla = null, uid = 'r', mirada = [0.35, 0], vuelo = 0, pose = 'pulgar', capa = 'der', sombra = true }) => {
  const e = EXPRESIONES[expresion];
  const id = `repuestin-${expresion}-${uid}`;
  const piel = '#F5C9A0', blanco = '#FFFFFF', gris = '#C9CFDA';
  const h = [[-114, -552], [120, -552]];
  const comun = { piel, manga: NAVY, puno: NAVY2 };
  /* como la mascota: pulgar arriba con la mano de la izquierda y la otra en la cintura */
  const pa = { codo: [-200, -468], muneca: [-178, -592], mano: 'pulgar', flip: true };
  /* pose 'celular': el brazo de adelante ofrece el celular con la app */
  const pb = pose === 'celular' ? { codo: [224, -476], muneca: [300, -548], mano: 'puno', rot: -20 } : { codo: [216, -452], muneca: [140, -384], mano: 'puno', flip: true };
  const ola = vuelo * 30;
  const ojosCerrados = e.boca === 'risa' && habla === null;
  return (
    <g>
      {sombra ? <Sombra rx={210} /> : null}
      {/* capa: cae de los dos hombros por detras del cuerpo y flamea a la derecha */}
      <g transform={capa === 'izq' ? 'translate(24,0) scale(-1,1)' : undefined}>
      <path d={`M-112 -574 L124 -574 C244 -540 ${330 + ola} -410 ${372 + ola} -240 C${332 + ola} -224 ${300 + ola} -250 ${268 + ola} -222 C${236 + ola / 2} -196 200 -230 160 -200 C80 -170 0 -190 -60 -170 C-120 -150 -170 -192 -206 -168 C-216 -320 -186 -470 -112 -574 Z`} fill={CAPA} {...S} />
      <path d={`M150 -540 C232 -500 ${290 + ola} -400 ${324 + ola} -276 M-130 -520 C-170 -440 -186 -330 -184 -220`} {...linea} stroke="#5B92F0" strokeWidth={14} />
      </g>

      {/* piernas del overol: linea blanca al costado y bolsillos */}
      <Tubo d="M-62 -330 L-68 -50" color={NAVY} w={96} />
      <Tubo d="M62 -330 L68 -50" color={NAVY} w={96} />
      <path d="M-106 -320 L-112 -64 M106 -320 L112 -64" {...linea} stroke="#E8EDF7" strokeWidth={6} />
      <rect x={-108} y={-262} width={52} height={66} rx={8} fill={NAVY2} {...S} strokeWidth={5} />
      <rect x={74} y={-262} width={52} height={66} rx={8} fill={NAVY2} {...S} strokeWidth={5} />
      <Zapato x={-68} color="#5B4030" suela="#2E241D" />
      <Zapato x={74} color="#5B4030" suela="#2E241D" />
      <Brazo hombro={h[0]} {...pa} {...comun} />
      {/* torso del overol, guatita redonda, lineas blancas a los costados */}
      <path d="M-138 -572 Q0 -614 144 -572 Q206 -432 172 -306 Q0 -270 -164 -306 Q-198 -432 -138 -572 Z" fill={NAVY} {...S} />
      <path d="M-150 -524 Q-182 -420 -164 -318 M160 -524 Q192 -420 172 -318" {...linea} stroke="#E8EDF7" strokeWidth={6} />
      <path d="M10 -594 L14 -300" {...linea} stroke="#3A4C80" strokeWidth={6} />
      {/* la capa pasa sobre los hombros y se abrocha en el cuello */}
      <path d="M0 -560 Q-60 -584 -120 -574 Q-142 -556 -134 -526 Q-70 -546 0 -546 Z M24 -560 Q84 -584 128 -574 Q150 -556 142 -526 Q86 -546 24 -546 Z" fill={CAPA} {...S} />
      <path d="M-166 -338 Q2 -300 174 -338 L172 -304 Q2 -266 -164 -304 Z" fill={NAVY2} {...S} />
      <rect x={-6} y={-340} width={34} height={32} rx={5} fill={NAVY} {...S} strokeWidth={5} />
      {/* bolsillo del pecho con llave y lapices, y nombre */}
      <path d="M-98 -486 L-86 -540 L-66 -538 L-76 -484 Z" fill="#C7CDD8" {...S} strokeWidth={5} />
      <circle cx={-82} cy={-548} r={14} fill="none" stroke={L} strokeWidth={14} /><circle cx={-82} cy={-548} r={14} fill="none" stroke="#C7CDD8" strokeWidth={6} />
      <rect x={-56} y={-534} width={12} height={50} rx={4} fill={AM} {...S} strokeWidth={4} />
      <rect x={-40} y={-526} width={12} height={42} rx={4} fill={AM} {...S} strokeWidth={4} />
      <rect x={-120} y={-492} width={110} height={70} rx={8} fill={AM} {...S} strokeWidth={5} />
      <rect x={-114} y={-478} width={98} height={30} rx={5} fill="#fff" stroke={L} strokeWidth={4} />
      <text x={-65} y={-456} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={17} fill={NAVY}>Repuestín</text>
      <rect x={44} y={-498} width={98} height={64} rx={8} fill="#fff" stroke={L} strokeWidth={5} />
      <LogoOficial x={93} y={-476} w={56} />
      <NombreMarca x={93} y={-446} size={15} />
      <path d="M-70 -590 L6 -540 L-14 -606 Z M90 -590 L18 -540 L36 -608 Z" fill={NAVY} {...S} />
      <ellipse cx={12} cy={-552} rx={36} ry={28} fill={CAPA2} {...S} />
      <ellipse cx={12} cy={-552} rx={26} ry={19} fill="#fff" />
      <LogoOficial x={12} y={-552} w={40} />
      {pose === 'celular' ? (
        <g transform="translate(318,-612) rotate(14)">
          <rect x={-46} y={-84} width={92} height={160} rx={16} fill={L} />
          <rect x={-36} y={-72} width={72} height={128} rx={8} fill="#fff" />
          <rect x={-30} y={-64} width={60} height={34} rx={6} fill="#E8650F" />
          {[-18, -2, 14].map((x) => <circle key={x} cx={x} cy={-12} r={6} fill={AZ} />)}
          <rect x={-30} y={4} width={60} height={10} rx={4} fill="#C9D3EA" /><rect x={-30} y={22} width={44} height={10} rx={4} fill="#C9D3EA" />
        </g>
      ) : null}
      <Brazo hombro={h[1]} {...pb} {...comun} tapa />

      {/* cabeza: abuelito gordito, cara ancha */}
      <path d="M-100 -808 C-134 -804 -146 -770 -136 -746 C-150 -730 -144 -702 -122 -698 C-110 -686 -98 -698 -96 -712 C-90 -740 -88 -776 -80 -808 Z" fill={blanco} {...S} />
      <ellipse cx={14} cy={-722} rx={124} ry={120} fill={piel} {...S} />
      <path d="M-126 -756 Q-134 -742 -128 -728 M-120 -718 Q-126 -710 -118 -704" {...linea} stroke={gris} strokeWidth={5} />
      <path d="M112 -810 C136 -804 144 -776 134 -756 C142 -744 134 -728 120 -730 C116 -754 110 -782 100 -808 Z" fill={blanco} {...S} />
      <path d="M-102 -724 C-128 -736 -136 -694 -114 -680 C-102 -674 -94 -688 -94 -700 Z" fill={piel} {...S} />
      <circle cx={-56} cy={-686} r={26} fill="#F29C8A" opacity={0.5} />
      <circle cx={124} cy={-688} r={18} fill="#F29C8A" opacity={0.5} />
      {ojosCerrados ? (
        <g {...linea} strokeWidth={9}>
          <path d="M-48 -746 Q-20 -778 8 -746 M56 -748 Q82 -780 108 -748" />
          <path d="M-56 -738 l-16 4 M-54 -726 l-14 12 M114 -742 l12 2" strokeWidth={5} />
        </g>
      ) : <Ojos x={-20} y={-750} rx={27} ry={31} sep={86} piel={piel} e={e} id={id} mirada={mirada} />}
      {/* gorra a la medida: copa blanca con el logo oficial, panel y visera azules */}
      <Cejas x={-20} y={-792} sep={86} e={e} color={blanco} h={20} w={60} />
      {/* gorra pegada a la cabeza (apenas mas grande que el craneo); su borde aprieta el pelo */}
      <g transform="translate(0,-12)">
      <path d="M-118 -794 C-126 -862 -58 -876 14 -876 C92 -874 144 -848 140 -800 Q12 -822 -118 -794 Z" fill="#fff" {...S} />
      <path d="M14 -876 C-56 -876 -126 -858 -118 -794 Q-94 -800 -68 -804 C-68 -842 -38 -868 14 -876 Z" fill={NAVY} {...S} />
      <path d="M-2 -818 Q84 -842 188 -798 Q188 -780 162 -784 Q80 -806 -2 -804 Z" fill={NAVY} {...S} />
      <circle cx={14} cy={-876} r={9} fill={NAVY} {...S} strokeWidth={5} />
      <LogoOficial x={36} y={-854} w={46} />
      <NombreMarca x={36} y={-830} size={12} />
      </g>
      {/* cejas blancas tupidas */}
      {/* boca abierta y bigote blanco grande, con las puntas hacia arriba */}
      <Boca x={46} y={-642} tipo={e.boca} habla={habla} s={0.66} />
      <g transform="translate(46 -666) scale(0.82 0.88) translate(-46 666)">
      <path d="M46 -684 C30 -700 -6 -698 -24 -684 C-44 -694 -66 -690 -74 -674 C-88 -680 -96 -694 -88 -702 C-104 -696 -104 -670 -84 -660 C-96 -646 -78 -634 -60 -642 C-40 -628 -10 -636 4 -646 C20 -636 36 -640 46 -650 C56 -640 72 -636 88 -646 C102 -636 132 -628 152 -642 C170 -634 186 -646 178 -660 C194 -668 196 -694 182 -702 C184 -690 176 -680 166 -674 C158 -690 136 -694 116 -684 C98 -698 62 -700 46 -684 Z" fill={blanco} {...S} />
      <path d="M-4 -668 Q16 -676 34 -668 M62 -668 Q82 -678 104 -666 M-50 -664 Q-64 -660 -70 -652 M124 -662 Q144 -660 156 -652" {...linea} stroke={gris} strokeWidth={5} />
      </g>
      {/* nariz grande y redonda, encima del bigote como en la mascota */}
      <ellipse cx={42} cy={-690} rx={38} ry={28} fill="#F0A47F" {...S} />
      <ellipse cx={30} cy={-700} rx={10} ry={7} fill="#fff" opacity={0.6} />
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
    <Tarjeta x={510} nombre="Repuestín" rol="El héroe de RepuesTop" color={CAPA} nuevo nota="La mascota de la marca en el estilo del cómic, con capa azul. Reemplaza a Cata: le muestra a Seba cómo pedir un diagnóstico.">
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
