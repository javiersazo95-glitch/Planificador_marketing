// REEL TIENDAS v2 — escenas de beneficios (29-nov): inventario digital, patente, encargos, cotizaciones,
// perfil compartible y Programa Fundador. Capturas reales de dev en public/tiendas (tienda de ejemplo).
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, spring } from 'remotion';
import { C, FUENTE, lerp, clamp01, Subtitulo } from './prueba_patente.jsx';
import { FPS, S, tw, Local } from './reel_tiendas.jsx';

const VERDE = '#1FA463';
const sale = (f, en, damping = 13) => (f >= en ? spring({ frame: f - en, fps: FPS, config: { damping, stiffness: 150 } }) : 0);

const Fondo = ({ children }) => (
  <AbsoluteFill>
    <Local desenfoque={16} />
    <AbsoluteFill style={{ background: 'rgba(27,36,64,0.68)' }} />
    {children}
  </AbsoluteFill>
);
const Titulo = ({ e, tam = 60, children }) => (
  <div style={{ position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - clamp01(e)) * -90}px)`, opacity: clamp01(e * 1.4) }}>
    <div style={{ background: C.amarillo, color: C.marino, fontFamily: FUENTE, fontWeight: 800, fontSize: tam, padding: '16px 44px', borderRadius: 999, boxShadow: '0 8px 0 rgba(0,0,0,0.2)', whiteSpace: 'nowrap' }}>{children}</div>
  </div>
);
const Tarjeta = ({ left, top, w, h, e = 1, rot = 0, desde = 120, children }) => (
  <div style={{ position: 'absolute', left, top: top + (1 - e) * desde, width: w, height: h, borderRadius: 30, overflow: 'hidden', background: '#fff', border: '8px solid #fff', boxShadow: '0 30px 70px rgba(0,0,0,0.45)', transform: `rotate(${rot}deg) scale(${lerp(0.92, 1, clamp01(e))})`, opacity: clamp01(e * 1.6) }}>{children}</div>
);
const Foto = ({ src }) => <Img src={staticFile(src)} style={{ width: '100%', height: '100%', display: 'block' }} />;
const Sello = ({ e, top, color = VERDE, rot = -3, children }) => (e <= 0 ? null : (
  <div style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', transform: `scale(${e}) rotate(${rot}deg)`, opacity: clamp01(e * 1.4) }}>
    <div style={{ background: color, color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 54, padding: '16px 40px', borderRadius: 999, border: '6px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.25)', whiteSpace: 'nowrap' }}>{children}</div>
  </div>
));
// anillo de toque sobre un botón
const Toque = ({ f, en, x, y }) => {
  const t = (f - en) / 22;
  if (t < 0 || t > 1.6) return null;
  const u = t % 0.8 / 0.8;
  return (
    <div style={{ position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 99, border: `10px solid ${C.amarillo}`, transform: `scale(${lerp(0.35, 1.15, u)})`, opacity: 1 - u }} />
  );
};
const Ejemplo = ({ top, texto = 'Tienda de ejemplo' }) => (
  <div style={{ position: 'absolute', right: 52, top, background: 'rgba(255,255,255,0.92)', color: C.gris, fontFamily: FUENTE, fontWeight: 700, fontSize: 30, padding: '8px 22px', borderRadius: 999 }}>{texto}</div>
);

/* ---------------- 3: inventario digital (tres pasos, pantalla ampliada) ---------------- */
const VW = 1576, VH = 808;
const PASOS = [
  { titulo: '1. Subes tu Excel', src: 'tiendas_excel.mp4', from: 1.2, x0: 308, y0: 434, w: 500, h: 134 },
  { titulo: '2. Se ordenan las columnas', src: 'tiendas_relaciona.mp4', from: 1.6, x0: 928, y0: 318, w: 612, h: 372 },
  { titulo: '3. Quedan publicados', src: 'tiendas_publica.mp4', from: 2.2, x0: 292, y0: 418, w: 632, h: 336 },
];
export const EscenaInventario = ({ dur }) => {
  const f = useCurrentFrame();
  const cada = Math.floor(dur / 3);
  return (
    <Fondo>
      <Titulo e={sale(f, 0)}>Tu inventario, digital</Titulo>
      {PASOS.map((p, i) => {
        const ancho = 1000, z = ancho / p.w, alto = p.h * z;
        const ini = i * cada;
        return (
          <Sequence key={p.src} from={ini} durationInFrames={i === 2 ? dur - ini : cada}>
            <Paso p={p} z={z} ancho={ancho} alto={alto} />
          </Sequence>
        );
      })}
      <Subtitulo palabras={[['Digitaliza', 1], ['tu', 0], ['inventario', 1], ['subiendo', 0], ['tu', 0], ['mismo', 1], ['Excel.', 1]]} desde={4} />
    </Fondo>
  );
};
const Paso = ({ p, z, ancho, alto }) => {
  const f = useCurrentFrame();
  const e = sale(f, 0, 14);
  const acerca = lerp(1, 1.015, tw(f, 0, 45));
  const top = 850 - alto / 2;
  return (
    <>
      <Sello e={e} top={top - 130} color={C.azul} rot={-2}>{p.titulo}</Sello>
      <Tarjeta left={(1080 - ancho - 16) / 2} top={top} w={ancho} h={alto} e={e}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${acerca})` }}>
          <div style={{ position: 'absolute', left: -p.x0 * z, top: -p.y0 * z, width: VW * z, height: VH * z }}>
            <OffthreadVideo src={staticFile(p.src)} startFrom={Math.round(p.from * FPS)} muted style={{ width: '100%', height: '100%' }} />
          </div>
        </div>
      </Tarjeta>
    </>
  );
};

/* ---------------- 4: te encuentran por la patente ---------------- */
export const EscenaPatente = () => {
  const f = useCurrentFrame();
  const e = sale(f, 0, 15);
  const w = 480, h = Math.round(w * 1688 / 780);
  return (
    <Fondo>
      <Titulo e={sale(f, 0)} tam={54}>Los compradores te encuentran</Titulo>
      <div style={{ position: 'absolute', left: (1080 - w - 24) / 2, top: 335 + (1 - e) * 1500, width: w + 24, height: h + 24, borderRadius: 62, background: '#0B1220', padding: 12, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
        <div style={{ width: w, height: h, borderRadius: 50, overflow: 'hidden', background: '#fff' }}>
          <OffthreadVideo src={staticFile('busqueda_patente.mp4')} startFrom={57} playbackRate={2.9} muted style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
      <Subtitulo palabras={[['Así', 0], ['los', 0], ['compradores', 1], ['te', 0], ['encuentran', 0], ['por', 0], ['la', 0], ['patente', 1], ['de', 0], ['su', 0], ['auto.', 0]]} desde={4} />
    </Fondo>
  );
};

/* ---------------- 5: encargos, exclusivo para tiendas ---------------- */
export const EscenaEncargos = () => {
  const f = useCurrentFrame();
  const zA = 984 / 742;
  const a = sale(f, 3), b = sale(f, 18);
  const botonX = 40 + 8 + 647 * zA, botonY = 360 + 8 + 134 * zA;
  return (
    <Fondo>
      <Titulo e={sale(f, 0)}>Encargos de compradores</Titulo>
      <Tarjeta left={40} top={360} w={984} h={306 * zA} e={a}><Foto src="tiendas/encargo_titulo.jpg" /></Tarjeta>
      <Tarjeta left={230} top={820} w={600} h={600 * 275 / 357} e={b}><Foto src="tiendas/encargo_auto.jpg" /></Tarjeta>
      <Toque f={f} en={42} x={botonX} y={botonY} />
      <Sello e={sale(f, 58, 10)} top={1285} color={C.azul}>🔒 Exclusivo para tiendas</Sello>
      <Subtitulo palabras={[['Y', 0], ['solo', 1], ['las', 0], ['tiendas', 1], ['verificadas', 1], ['pueden', 0], ['ofertar', 0], ['en', 0], ['sus', 0], ['encargos.', 1]]} desde={4} />
    </Fondo>
  );
};

/* ---------------- 6: cotizaciones en PDF ---------------- */
export const EscenaCotizacion = () => {
  const f = useCurrentFrame();
  const w = 860, z = w / 408;
  const pdf = sale(f, 48, 14);
  return (
    <Fondo>
      <Titulo e={sale(f, 0)}>Cotizaciones</Titulo>
      <Tarjeta left={102} top={350} w={w} h={331 * z} e={sale(f, 3)}><Foto src="tiendas/cotizacion_tarjeta.jpg" /></Tarjeta>
      <Toque f={f} en={22} x={102 + 8 + 338 * z} y={350 + 8 + 317 * z} />
      {pdf > 0 ? (
        <Tarjeta left={330} top={500} w={600} h={600 * 1754 / 1240} e={pdf} rot={4} desde={900}><Foto src="tiendas/cotizacion_pdf.jpg" /></Tarjeta>
      ) : null}
      <Sello e={sale(f, 66, 10)} top={1285}>✓ Cotización en PDF</Sello>
      <Subtitulo palabras={[['Respondes', 0], ['con', 0], ['cotizaciones', 1], ['en', 0], ['PDF', 1], ['desde', 0], ['el', 0], ['mismo', 0], ['chat.', 1]]} desde={4} />
    </Fondo>
  );
};

/* ---------------- 7: perfil de la tienda para compartir ---------------- */
export const EscenaPerfilTienda = () => {
  const f = useCurrentFrame();
  const zA = 984 / 750;
  const menu = sale(f, 30, 15);
  const marca = clamp01(tw(f, 56, 66));
  const zB = 900 / 750;
  return (
    <Fondo>
      <Titulo e={sale(f, 0)}>Tu propia vitrina</Titulo>
      <Tarjeta left={40} top={345} w={984} h={351 * zA} e={sale(f, 3)}><Foto src="tiendas/perfil_tienda.jpg" /></Tarjeta>
      <Ejemplo top={316} />
      {menu > 0 ? (
        <Tarjeta left={82} top={860} w={900} h={336 * zB} e={menu} desde={900}>
          <Foto src="tiendas/perfil_compartir.jpg" />
          <div style={{ position: 'absolute', left: 8, right: 8, top: 138 * zB, height: 52 * zB, borderRadius: 18, border: `7px solid ${VERDE}`, background: 'rgba(31,164,99,0.14)', opacity: marca }} />
        </Tarjeta>
      ) : null}
      <Toque f={f} en={58} x={82 + 8 + 300} y={860 + 8 + 166 * zB} />
      <Subtitulo palabras={[['Compartes', 0], ['el', 0], ['perfil', 1], ['de', 0], ['tu', 0], ['tienda', 1], ['para', 0], ['atraer', 1], ['clientes.', 1]]} desde={4} />
    </Fondo>
  );
};

/* ---------------- 9: Programa Fundador ---------------- */
const Linea = ({ e, color = C.marino, tam = 44, children }) => (
  <div style={{ fontSize: tam, color, opacity: clamp01(e * 1.4), transform: `translateY(${(1 - clamp01(e)) * 30}px)`, marginTop: 14 }}>{children}</div>
);
export const EscenaFundador = () => {
  const f = useCurrentFrame();
  const e = sale(f, 2), cero = sale(f, 14, 9);
  return (
    <Fondo>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 280 + (1 - e) * 200, opacity: clamp01(e * 1.5), background: '#fff', borderRadius: 56, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.5)', fontFamily: FUENTE, fontWeight: 800, textAlign: 'center' }}>
        <div style={{ background: C.azul, color: '#fff', fontSize: 62, padding: '28px 20px' }}>Programa Fundador</div>
        <div style={{ padding: '24px 40px 44px' }}>
          <div style={{ fontSize: 250, lineHeight: 1.05, color: VERDE, transform: `scale(${cero})` }}>0%</div>
          <Linea e={sale(f, 20)} tam={54}>de comisión de RepuesTop</Linea>
          <Linea e={sale(f, 26)} tam={70} color={C.azul}>por 1 mes</Linea>
          <div style={{ display: 'inline-block', background: C.amarillo, color: C.marino, fontSize: 46, padding: '14px 34px', borderRadius: 999, marginTop: 28, transform: `scale(${sale(f, 40, 10)})` }}>Primeras 100 tiendas aprobadas</div>
          <div style={{ height: 4, background: '#E3E8F0', margin: '36px 20px 12px' }} />
          <Linea e={sale(f, 56)} tam={40} color={C.gris}>Ese mes solo pagas el costo de Flow<br />(2,89% + IVA)</Linea>
          <Linea e={sale(f, 66)} tam={40} color={C.gris}>Después: 7% + IVA por venta</Linea>
          <Linea e={sale(f, 72)} tam={30} color="#7D8BA1">Condiciones en repuestop.cl/vender</Linea>
        </div>
      </div>
      <Subtitulo palabras={[['Las', 0], ['primeras', 1], ['cien', 1], ['tiendas', 1], ['parten', 0], ['con', 0], ['un', 0], ['mes', 1], ['sin', 1], ['comisión', 1], ['de', 0], ['Repuestop.', 0]]} desde={4} />
    </Fondo>
  );
};
