import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, openBrowser} from '@remotion/renderer'; import path from 'node:path';
const [ent,id,out,sc,...r]=process.argv.slice(2); const ts=r.map(Number); const exe='C:/Program Files/Google/Chrome/Application/chrome.exe';
const url=await bundle({entryPoint:path.resolve(ent)}); const o={browserExecutable:exe,chromiumOptions:{gl:'angle'}};
const c=await selectComposition({serveUrl:url,id,...o}); const b=await openBrowser('chrome',o);
for(let i=0;i<ts.length;i++) await renderStill({composition:c,serveUrl:url,frame:Math.min(c.durationInFrames-1,Math.round(ts[i]*30)),output:`${out}/s_${String(i).padStart(2,'0')}.jpeg`,imageFormat:'jpeg',jpegQuality:92,puppeteerInstance:b,scale:Number(sc),timeoutInMilliseconds:120000,...o});
await b.close({silent:true}); console.log('ok');
