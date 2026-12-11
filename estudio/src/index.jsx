// Estudio de video de RepuesTop. Ojo: todo reel final debe cerrar con el cierre L2 animado (scripts/diseno/cierre_reels.py de la skill publicidad-repuestop).
// Estudio de video de RepuesTop. Una plantilla de Reel (9:16) y una lamina fija, ambas con la marca.
// Se alimentan con "escenas": [{ texto, segundos, imagen? , destacado? }] (props de Remotion, via --props=archivo.json).
import React from 'react';
import { PruebaPatente, PRUEBA_FRAMES } from './prueba_patente.jsx';
import { ReelPatente, REEL_PATENTE_FRAMES } from './reel_patente.jsx';
import { LaminaPersonajes } from './lamina_personajes.jsx';
import { ReelR1, R1_FRAMES } from './reel_r1.jsx';
import { ReelManual, MANUAL_FRAMES } from './reel_manual.jsx';
import { ReelTalleres, REEL_TALLERES_FRAMES } from './reel_talleres_b.jsx';
import { ReelPatenteProd, PATENTE_PROD_FRAMES } from './reel_patente_prod.jsx';
import { EscenaNico, NICO_FRAMES } from './escena_nico.jsx';
import { EscenaMeson, ESCENA_MESON_FRAMES } from './reel_tiendas.jsx';
import { ReelTiendas, REEL_TIENDAS_FRAMES } from './reel_tiendas_b.jsx';
import { PortadaTiendas, PortadaTalleres } from './portadas_reels.jsx';
import { EscenaTaller, ESCENA_TALLER_FRAMES } from './reel_talleres.jsx';
import { Cap1E1, E1, Cap1E2, E2, Cap1E3, E3, Cap1E4, E4, Cap1P1, P1, Cap1P2, P2, Cap1E7, E7 } from './comic/anim.jsx';
import { Cap1N1, N1, Cap1N2, N2, Cap1N3, N3, Cap1N7, N7, Cap1N8, N8 } from './comic/animn.jsx';
import { registerRoot, Composition, Still, AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate } from 'remotion';

// Paleta oficial de redes (13-nov): azul #0F4EC2, azul noche #1B2440, gris #3B4A5E, amarillo #F8C805, blanco.
const MARCA = { azul: '#0F4EC2', marino: '#1B2440', celeste: '#F8C805', fondo: '#FFFFFF', gris: '#3B4A5E' };
const FPS = 30;

const ejemplo = {
  cierre: 'Movemos Chile juntos · repuestop.cl',
  escenas: [
    { texto: '¿Buscaste en 5 tiendas y nada?', segundos: 3 },
    { texto: 'Escríbele a Repuestín lo que buscas', segundos: 4 },
    { texto: 'Él pregunta a las tiendas por ti', segundos: 4 },
    { texto: 'repuestop.cl', segundos: 3, destacado: true },
  ],
};

const Escena = ({ texto, imagen, destacado, duracion }) => {
  const f = useCurrentFrame();
  const entra = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const sale = interpolate(f, [duracion - 6, duracion], [1, 0], { extrapolateLeft: 'clamp' });
  return (
    <AbsoluteFill style={{ background: destacado ? MARCA.azul : MARCA.marino, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {imagen ? <Img src={staticFile(imagen)} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} /> : null}
      {/* zona segura: 250 px libres arriba y 340 abajo */}
      <AbsoluteFill style={{ padding: '250px 72px 340px', justifyContent: 'center', alignItems: 'center', opacity: entra * sale }}>
        <div style={{ color: '#fff', fontWeight: 800, fontSize: 96, lineHeight: 1.08, textAlign: 'center', textWrap: 'balance', transform: `translateY(${(1 - entra) * 30}px)` }}>{texto}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Reel = ({ escenas = ejemplo.escenas, cierre = ejemplo.cierre }) => {
  let inicio = 0;
  const tramos = escenas.map(e => { const d = Math.round(e.segundos * FPS); const t = { ...e, inicio, d }; inicio += d; return t; });
  const cierreD = 2 * FPS;
  return (
    <AbsoluteFill style={{ background: MARCA.marino }}>
      {tramos.map((t, i) => (
        <Sequence key={i} from={t.inicio} durationInFrames={t.d}><Escena texto={t.texto} imagen={t.imagen} destacado={t.destacado} duracion={t.d} /></Sequence>
      ))}
      <Sequence from={inicio} durationInFrames={cierreD}>
        <AbsoluteFill style={{ background: MARCA.azul, justifyContent: 'center', alignItems: 'center', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          <div style={{ color: '#fff', fontSize: 112, fontWeight: 800 }}>RepuesTop</div>
          <div style={{ color: MARCA.fondo, fontSize: 56, marginTop: 24 }}>{cierre}</div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

const Lamina = ({ titulo = 'Fundador: 0% de comisión', bajada = '1 mes gratis para tiendas nuevas · repuestop.cl' }) => (
  <AbsoluteFill style={{ background: MARCA.marino, justifyContent: 'center', padding: 96, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
    <div style={{ color: MARCA.celeste, fontSize: 40, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase' }}>RepuesTop</div>
    <div style={{ color: '#fff', fontSize: 120, fontWeight: 800, lineHeight: 1.05, margin: '32px 0' }}>{titulo}</div>
    <div style={{ color: MARCA.fondo, fontSize: 48 }}>{bajada}</div>
  </AbsoluteFill>
);

const total = (p) => Math.round(((p.escenas || ejemplo.escenas).reduce((s, e) => s + e.segundos, 0) + 2) * FPS);

const Raiz = () => (
  <>
    <Composition id="Reel" component={Reel} width={1080} height={1920} fps={FPS} durationInFrames={total(ejemplo)} defaultProps={ejemplo}
      calculateMetadata={({ props }) => ({ durationInFrames: total(props) })} />
    <Composition id="PruebaPatente" component={PruebaPatente} width={1080} height={1920} fps={FPS} durationInFrames={PRUEBA_FRAMES} />
    <Composition id="ReelPatente" component={ReelPatente} width={1080} height={1920} fps={FPS} durationInFrames={REEL_PATENTE_FRAMES} />
    <Still id="ElencoR1" component={LaminaPersonajes} width={1920} height={1480} />
    <Composition id="ReelR1" component={ReelR1} width={1080} height={1920} fps={FPS} durationInFrames={R1_FRAMES} />
    <Composition id="TiendasMeson" component={EscenaMeson} width={1080} height={1920} fps={FPS} durationInFrames={ESCENA_MESON_FRAMES} />
    <Composition id="PortadaTiendas" component={PortadaTiendas} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="PortadaTalleres" component={PortadaTalleres} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="ReelTiendas" component={ReelTiendas} width={1080} height={1920} fps={FPS} durationInFrames={REEL_TIENDAS_FRAMES} />
    <Composition id="ReelTalleres" component={ReelTalleres} width={1080} height={1920} fps={FPS} durationInFrames={REEL_TALLERES_FRAMES} />
    <Composition id="TallerEscena" component={EscenaTaller} width={1080} height={1920} fps={FPS} durationInFrames={ESCENA_TALLER_FRAMES} />
    <Composition id="EscenaNico" component={EscenaNico} width={1080} height={1920} fps={FPS} durationInFrames={NICO_FRAMES} />
    <Composition id="ReelManual" component={ReelManual} width={1080} height={1920} fps={FPS} durationInFrames={MANUAL_FRAMES} />
    <Composition id="ReelPatenteProd" component={ReelPatenteProd} width={1080} height={1920} fps={FPS} durationInFrames={PATENTE_PROD_FRAMES} />
    <Composition id="Cap1E2" component={Cap1E2} width={1080} height={1920} fps={FPS} durationInFrames={E2.total} />
    <Composition id="Cap1E3" component={Cap1E3} width={1080} height={1920} fps={FPS} durationInFrames={E3.total} />
    <Composition id="Cap1E4" component={Cap1E4} width={1080} height={1920} fps={FPS} durationInFrames={E4.total} />
    <Composition id="Cap1P1" component={Cap1P1} width={1080} height={1920} fps={FPS} durationInFrames={P1.total} />
    <Composition id="Cap1P2" component={Cap1P2} width={1080} height={1920} fps={FPS} durationInFrames={P2.total} />
    <Composition id="Cap1E7" component={Cap1E7} width={1080} height={1920} fps={FPS} durationInFrames={E7.total} />
    <Composition id="Cap1E1" component={Cap1E1} width={1080} height={1920} fps={FPS} durationInFrames={E1.total} />
    <Composition id="Cap1N1" component={Cap1N1} width={1080} height={1920} fps={FPS} durationInFrames={N1.total} />
    <Composition id="Cap1N2" component={Cap1N2} width={1080} height={1920} fps={FPS} durationInFrames={N2.total} />
    <Composition id="Cap1N3" component={Cap1N3} width={1080} height={1920} fps={FPS} durationInFrames={N3.total} />
    <Composition id="Cap1N7" component={Cap1N7} width={1080} height={1920} fps={FPS} durationInFrames={N7.total} />
    <Composition id="Cap1N8" component={Cap1N8} width={1080} height={1920} fps={FPS} durationInFrames={N8.total} />
    <Still id="Lamina" component={Lamina} width={1080} height={1350} />
  </>
);

registerRoot(Raiz);
