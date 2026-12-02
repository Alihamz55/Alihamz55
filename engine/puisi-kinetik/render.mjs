import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs';
const mode=process.argv[2], FPS=30, DUR=46;
const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/index.html'); await p.evaluate(()=>window.ready);
if(mode==='test'){
  for(const t of process.argv[3].split(',').map(Number)){
    const d=await p.evaluate(t=>window.frame(t,0.85),t);
    fs.writeFileSync(`test_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));
  }
} else {
  const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','video_silent.mp4'],{stdio:['pipe','ignore','inherit']});
  const N=+(process.argv[3]||FPS*DUR);
  for(let i=0;i<N;i++){
    const d=await p.evaluate(t=>window.frame(t,0.93),i/FPS);
    if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64'))) await new Promise(r=>ff.stdin.once('drain',r));
    if(i%150===0) console.log('frame',i,'/',N);
  }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r));
}
await b.close();
