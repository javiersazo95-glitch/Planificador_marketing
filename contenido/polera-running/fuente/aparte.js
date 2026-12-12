const fs=require('fs'),opentype=require('opentype.js'),{Resvg}=require('@resvg/resvg-js');
const R=process.argv[2], D=R+'/para_tu_hermano'; fs.mkdirSync(D,{recursive:true});
const BC=opentype.loadSync(__dirname+'/node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-900-italic.woff');
const BC7=opentype.loadSync(__dirname+'/node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff');
const t=(f,s,size,x,y,fill,ls=0)=>{const gl=f.stringToGlyphs(s),sc=size/f.unitsPerEm;let w=0;gl.forEach((g,i)=>w+=g.advanceWidth*sc+(i<gl.length-1?ls:0));let cx=x-w/2,d='';gl.forEach(g=>{d+=g.getPath(cx,y,size).toPathData(2);cx+=g.advanceWidth*sc+ls});return `<path d="${d}" fill="${fill}"/>`};
const q=JSON.parse(fs.readFileSync(R+'/fuente/qr_repuestop_simple.path.txt','utf8'));
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500"><rect width="400" height="500" rx="28" fill="#FFFFFF"/><svg x="40" y="40" width="320" height="320" viewBox="0 0 ${q.N} ${q.N}" shape-rendering="crispEdges"><path fill="#1B2440" d="${q.d}"/></svg><rect x="70" y="384" width="260" height="56" rx="28" fill="#0F4EC2"/>${t(BC,'ESCANÉAME',34,200,424,'#FFFFFF',3)}${t(BC7,'repuestop.cl',24,200,474,'#1B2440',1.5)}</svg>`;
fs.writeFileSync(D+'/qr_con_texto_escaneame.svg',svg);
fs.writeFileSync(D+'/qr_con_texto_escaneame.png',new Resvg(svg,{fitTo:{mode:'width',value:2400}}).render().asPng());
