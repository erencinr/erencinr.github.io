import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../',import.meta.url));
const dist = path.join(root,'dist');
const args = process.argv.slice(2);
const arg = (name,fallback) => args.includes(name) ? args[args.indexOf(name)+1] : fallback;
const port = Number(arg('--port',4173));
const host = arg('--host','127.0.0.1');
function build(){return spawnSync(process.execPath,['scripts/build.mjs'],{cwd:root,stdio:'inherit'}).status === 0;}
if (!build()) process.exit(1);
if(args.includes('--watch')) {
  let timer;
  for(const dir of ['js','css','assets','scripts']) watch(path.join(root,dir),{recursive:true},()=>{
    clearTimeout(timer);timer=setTimeout(build,150);
  });
}
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2','.mp4':'video/mp4','.webm':'video/webm','.xml':'application/xml','.txt':'text/plain','.vtt':'text/vtt'};
http.createServer(async(req,res)=>{
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file = path.resolve(dist,'.'+pathname);
    if(file !== dist && !file.startsWith(dist+path.sep)) {res.writeHead(403);res.end();return;}
    try {
      if((await stat(file)).isDirectory()) {
        if(!pathname.endsWith('/')) {res.writeHead(301,{Location:pathname+'/'});res.end();return;}
        file=path.join(file,'index.html');
      }
    } catch {file=path.join(dist,'404.html');res.statusCode=404;}
    const data=await readFile(file);
    res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
    res.setHeader('Cache-Control','no-store');
    if(req.headers.range && /\.(mp4|webm)$/.test(file)) {
      const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      const start=match?Number(match[1]):NaN;
      const end=match&&match[2]?Number(match[2]):data.length-1;
      if(!Number.isInteger(start)||start> end||end>=data.length){res.writeHead(416,{'Content-Range':`bytes */${data.length}`});res.end();return;}
      res.writeHead(206,{'Content-Range':`bytes ${start}-${end}/${data.length}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});res.end(data.subarray(start,end+1));return;
    }
    res.setHeader('Content-Length',data.length);res.end(req.method==='HEAD'?undefined:data);
  } catch {res.writeHead(400);res.end('Bad request');}
}).listen(port,host,()=>console.log(`Portfolio: http://${host}:${port}`));
