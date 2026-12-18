// Acabado «de estudio» para las escenas 2D (17-dic): luz con sombra y brillo por pieza, profundidad, grano y viñeta.
// Uso: <DefsPro/> dentro del <svg>; clase "cel" en el grupo de un personaje; <Grano/> y <Vineta/> encima de la escena.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';

/* luz desde la derecha (ventana): sombra dura en el borde izquierdo de cada pieza y un brillo cálido en el derecho */
export const DefsPro = ({ sombra = '#2A1630', luz = '#FFF1C9', dx = 13, fuerza = 0.24 }) => (
  <defs>
    <filter id="cel" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
      <feOffset in="SourceAlpha" dx={dx} dy={-dx * 0.55} result="o1" />
      <feComposite in="SourceAlpha" in2="o1" operator="out" result="banda" />
      <feFlood floodColor={sombra} floodOpacity={fuerza} /><feComposite in2="banda" operator="in" result="sombra" />
      <feOffset in="SourceAlpha" dx={-dx * 0.45} dy={dx * 0.25} result="o2" />
      <feComposite in="SourceAlpha" in2="o2" operator="out" result="borde" />
      <feFlood floodColor={luz} floodOpacity={0.32} /><feComposite in2="borde" operator="in" result="brillo" />
      <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sombra" /><feMergeNode in="brillo" /></feMerge>
    </filter>
    <style>{`.cel path[fill]:not([fill="none"]), .cel ellipse, .cel rect, .cel circle { filter: url(#cel); }`}</style>
    <radialGradient id="sombraPiso"><stop offset="0" stopColor="#1B1020" stopOpacity="0.38" /><stop offset="1" stopColor="#1B1020" stopOpacity="0" /></radialGradient>
    <linearGradient id="haz" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4C8" stopOpacity="0.5" /><stop offset="1" stopColor="#FFF4C8" stopOpacity="0" /></linearGradient>
  </defs>
);

export const Grano = ({ fuerza = 0.07 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ mixBlendMode: 'overlay', opacity: fuerza, pointerEvents: 'none' }}><Img src={staticFile(`v4/grano${Math.floor(f / 2) % 4}.png`)} style={{ width: '100%', height: '100%' }} /></AbsoluteFill>;
};
export const Vineta = ({ fuerza = 0.42, color = '20,10,30' }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 62% at 50% 46%, rgba(${color},0) 55%, rgba(${color},${fuerza}) 100%)`, pointerEvents: 'none' }} />
);
/* gradación de color de la escena (calidez, contraste) */
export const Grado = ({ children, filtro = 'saturate(1.06) contrast(1.04)' }) => <AbsoluteFill style={{ filter: filtro }}>{children}</AbsoluteFill>;
