const{chromium}=require('playwright'),{spawn}=require('child_process'),http=require('http'),fs=require('fs');const B=__dirname+'/build/';
(async()=>{const s=http.createServer((q,r)=>{const p=B+require('path').basename(q.url.split('?')[0]);if(!fs.existsSync(p)){r.writeHead(404);return r.end()}r.setHeader('content-type',p.endsWith('html')?'text/html':'application/octet-stream');r.end(fs.readFileSync(p))}).listen(8123);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e));await p.goto('http://localhost:8123/i.html');await p.evaluate(()=>window.ready);
const g=async(t,q)=>Buffer.from((await p.evaluate(([t,q])=>{frame(t);return c.toDataURL(q?'image/png':'image/jpeg',.97)},[t,q])).split(',')[1],'base64');
if(process.argv[2]=='v'){const N=360,f=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-shortest','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','15','-preset','slow','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','128k','-t','12','-movflags','+faststart',process.argv[3]],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++)if(!f.stdin.write(await g(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
else for(const t of process.argv.slice(2))fs.writeFileSync(__dirname+'/f_'+t+'.png',await g(+t,1));
await b.close();s.close()})()
