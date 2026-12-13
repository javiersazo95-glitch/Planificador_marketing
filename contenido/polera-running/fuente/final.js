const fs=require('fs'),opentype=require('opentype.js'),{Resvg}=require('@resvg/resvg-js');
const R=process.argv[2],F=R+'/final',B=R+'/blanca_y_azul';
const M=opentype.loadSync('C:/Windows/Fonts/Montserrat-Bold.otf'),BC=opentype.loadSync(__dirname+'/node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-italic.woff');
const cm=u=>(u*52/304).toFixed(1);
const w1=M.getAdvanceWidth('RepuesTop',34), lw=(s,ls)=>BC.getAdvanceWidth('MOVEMOS CHILE JUNTOS',s)+ls*19;
console.log('icono',cm(70),'x',cm(70*1463/2614),'| nombre',cm(w1),'| lema frente',cm(lw(13,2.8)),'| lema espalda',cm(lw(15,3.2)),'| cuadro QR',cm(148),'| QR',cm(134));
console.log('frente: icono bajo cuello',cm(116-90),'| espalda: nombre (techo) bajo cuello',cm(196-34*0.72-73),'| QR bajo cuello',cm(214-73));
for(const l of ['frente','espalda']){const s=fs.readFileSync(`${B}/archivos_impresion/B_${l}.svg`,'utf8');fs.writeFileSync(`${F}/arte_${l}.svg`,s);fs.writeFileSync(`${F}/arte_${l}.png`,new Resvg(s,{fitTo:{mode:'width',value:4000}}).render().asPng());}
fs.copyFileSync(`${B}/B_raglan_con_filete.png`,`${F}/polera_frente_y_espalda.png`);
for(const f of fs.readdirSync(R+'/para_tu_hermano')) fs.copyFileSync(`${R}/para_tu_hermano/${f}`,`${F}/${f}`);
