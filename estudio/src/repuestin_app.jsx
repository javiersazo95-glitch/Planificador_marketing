// Repuestín con el diseño ORIGINAL de la app (imagen oficial, sin redibujar). La boca sigue la voz (imágenes de repuestin_app.py).
import React from 'react';
import { Img, staticFile } from 'remotion';

const PROP = 693 / 658;
/* habla 0..1 (null = sonrisa original). medalla: dentro del círculo azul de la app */
export const RepuestinApp = ({ x, y, w, habla = null, f = 0, medalla = false, e = 1 }) => {
  const k = habla === null ? 5 : Math.min(5, Math.round(habla * 5));
  const mueve = habla ? habla : 0;
  const giro = Math.sin(f / 13) * 1.6 + mueve * 1.1;
  const img = (
    <div style={{ position: 'absolute', inset: 0, transform: `rotate(${giro}deg) translateY(${-mueve * w * 0.012}px)`, transformOrigin: '50% 90%' }}>
      {/* todas las bocas cargadas: se muestra solo la que toca */}
      {[0, 1, 2, 3, 4, 5].map((i) => <Img key={i} src={staticFile(`repuestin_app/boca_${i}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', opacity: i === k ? 1 : 0 }} />)}
    </div>
  );
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: w * PROP, transform: `scale(${e})`, transformOrigin: '50% 100%', opacity: Math.min(1, e * 2) }}>
      {medalla ? <div style={{ position: 'absolute', left: '-1%', top: '4.5%', width: '102%', paddingTop: '102%', borderRadius: '50%', background: '#fff', border: `${w * 0.03}px solid #0F4EC2`, boxSizing: 'border-box', boxShadow: '0 12px 30px rgba(11,20,54,0.4)', height: 0 }} /> : null}
      {img}
    </div>
  );
};
