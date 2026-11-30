import {chromium} from 'playwright';import fs from 'fs';
const [,, mode, spec]=process.argv;const fr=[];
for(const p of spec.split(',')){const [a,b]=p.split('-').map(Number);for(let i=a;i<=(b??a);i++)fr.push(i)}
fs.mkdirSync(mode==='test'?'test':'frames',{recursive:true});
const br=await chromium.launch({args:['--allow-file-access-from-files']});const pg=await br.newPage({viewport:{width:1080,height:1920}});
pg.on('pageerror',e=>console.error('ERR',e.message));
await pg.goto('file://'+process.cwd()+'/page.html');await pg.evaluate(()=>window.ready);
for(const f of fr){await pg.evaluate(f=>setT(f),f);await pg.screenshot({path:`${mode==='test'?'test':'frames'}/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});}
await br.close();
