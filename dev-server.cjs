const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.mp3':'audio/mpeg'};
const publicFiles = new Set(['index.html','game.html','game.js','config.js','portal.js','portal.css','logo.svg']);
const server = http.createServer((request,response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {response.writeHead(405);return response.end();}
  let filename;
  try {filename = decodeURIComponent(new URL(request.url,'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';}
  catch {response.writeHead(400);return response.end('Bad request');}
  if (filename === 'atlas' || filename === 'atlas/') filename = 'atlas/index.html';
  const file = path.resolve(root,filename);
  if (!file.startsWith(root+path.sep) || (!publicFiles.has(filename) && !/^atlas\/[a-zA-Z0-9._-]+$/.test(filename) && !/^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9._-]+$/.test(filename))) {response.writeHead(404);return response.end('Not found');}
  fs.stat(file,(error,stat) => {
    if(error||!stat.isFile()){response.writeHead(404);return response.end('Not found');}
    const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
    // Audio seeking needs real byte-range responses, including during a retry.
    if(path.extname(file)==='.mp3') {
      headers['Accept-Ranges']='bytes';
      if(request.headers.range) {
        const range=/^bytes=(\d*)-(\d*)$/.exec(request.headers.range);
        let start=range?.[1]?Number(range[1]):0;
        let end=range?.[2]?Number(range[2]):stat.size-1;
        if(range&&!range[1]&&range[2]) {start=Math.max(0,stat.size-Number(range[2]));end=stat.size-1;}
        if(!range||(!range[1]&&!range[2])||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=stat.size||end<start) {
          response.writeHead(416,{'Content-Range':'bytes */'+stat.size,'Content-Length':0});return response.end();
        }
        end=Math.min(end,stat.size-1);
        response.writeHead(206,{...headers,'Content-Length':end-start+1,'Content-Range':'bytes '+start+'-'+end+'/'+stat.size});
        if(request.method==='HEAD')return response.end();
        return fs.createReadStream(file,{start,end}).pipe(response);
      }
    }
    response.writeHead(200,headers);
    if(request.method==='HEAD') return response.end();
    fs.createReadStream(file).pipe(response);
  });
});
server.listen(5500,'127.0.0.1',()=>{
  console.log('Astari Gemini: http://127.0.0.1:5500/');
  console.log('Atlas preview: http://127.0.0.1:5500/atlas/');
  console.log('Press Ctrl+C to stop.');
});
