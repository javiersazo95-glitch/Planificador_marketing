const QR=require('qrcode'),fs=require('fs');
const out=process.argv[2];
const urls={ 'qr_repuestop_polera':'https://repuestop.cl/?utm_source=polera&utm_medium=qr&utm_campaign=running_sur', 'qr_repuestop_simple':'https://repuestop.cl' };
(async()=>{for(const [n,u] of Object.entries(urls)){
  const q=QR.create(u,{errorCorrectionLevel:'Q'}); const N=q.modules.size; let d='';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++) if(q.modules.get(x,y)) d+=`M${x} ${y}h1v1h-1z`;
  fs.writeFileSync(`${out}/${n}.path.txt`,JSON.stringify({N,d}));
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${N+8} ${N+8}" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${N+8}" height="${N+8}" fill="#FFFFFF"/><path fill="#1B2440" d="${d}"/></svg>`;
  fs.writeFileSync(`${out}/impresion/${n}.svg`,svg);
  await QR.toFile(`${out}/impresion/${n}.png`,u,{errorCorrectionLevel:'Q',width:2400,margin:4,color:{dark:'#1B2440',light:'#FFFFFF'}});
  console.log(n,N,'modulos',u);}})();
