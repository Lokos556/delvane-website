(function preview(){
  const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),os=require('node:os');
  const port=Number(process.env.PORT||4819),lan=process.argv.includes('--lan');
  const hosts=['127.0.0.1',...(lan?Object.values(os.networkInterfaces()).flat().filter(n=>n.family==='IPv4'&&!n.internal&&/^(?:192\.168\.|10\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(n.address)).map(n=>n.address):[])];
  const assets=['assets/not-found.js','assets/reader.css','404.html','robots.txt','sitemap.xml','assets/fallingwater.webp','assets/fallingwater-thumb.webp','assets/fallingwater-landscape.webp','assets/vendor/inter/Inter-Variable.woff2','assets/brand/delvane-hu.jpg','assets/brand/delvane-en.jpg','assets/glass.css','assets/vendor/inter/Inter-Variable.ttf','assets/home.css','assets/live.css','assets/live.js','assets/home.js',...fs.readdirSync(path.join(__dirname,'assets/app-screens')).map(name=>'assets/app-screens/'+name),'favicon.png','favicon-light.png','favicon.ico',...fs.readdirSync(path.join(__dirname,'assets','brand')).filter(name=>/\.(svg|png)$/.test(name)).map(name=>'assets/brand/'+name),'site.webmanifest','assets/fallingwater.jpg','assets/fallingwater-landscape.jpg','assets/stay-tour.css','assets/stay-tour.js','assets/product.css','assets/product.js','assets/demo-visit.js','assets/facade.js','assets/edition.css','assets/edition.js','assets/edition-boot.js','assets/vendor/animejs/anime.umd.min.js','assets/vendor/echarts/pie-6.1.0.min.js','assets/vendor/echarts/echarts.min.js','assets/vendor/space-grotesk/space-grotesk-latin-wght-normal.woff2','assets/vendor/space-grotesk/space-grotesk-latin-ext-wght-normal.woff2'];
  const pages=['about','booking','check-in','privacy','live','index','platform','approach','owners','demo'].flatMap(x=>['.html','-en.html'].map(ext=>x+ext));
  const files=new Set([...assets,...pages]),types={'.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.ttf':'font/ttf','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
  const headers=new Map();
  let current;
  for(const line of fs.readFileSync(path.join(__dirname,'_headers'),'utf8').split(/\r?\n/)){
    if(line.startsWith('/')){current=[];headers.set(line.trim(),current)}
    else if(/^\s+\S+:/.test(line))current.push(line.trim());
  }
  const redirects=new Map(fs.readFileSync(path.join(__dirname,'_redirects'),'utf8').trim().split(/\r?\n/).map(line=>line.split(' ')));
  function serve(req,res){
    const route=req.url.split('?')[0].replace(/\.html$/,'');
    if(redirects.has(route)){
      res.writeHead(301,{Location:redirects.get(route)});res.end();return;
    }
    const pathname=route.slice(1)||'index';
    const file=route==='/404'?'404.html':pages.includes(pathname+'.html')?pathname+'.html':pathname;
    if(req.method==='POST'&&file==='api/demo-request'){
      req.resume();res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end('{"ok":true,"preview":true}');return;
    }
    if(!['GET','HEAD'].includes(req.method)||!files.has(file)){
      res.writeHead(404,{'Content-Type':types['.html']});
      res.end(req.method==='HEAD'?'':fs.readFileSync(path.join(__dirname,'404.html')));return
    }
    res.setHeader('Cache-Control','no-cache');
    for(const line of [...headers.get('/*'),...(headers.get(route)||[])]){const colon=line.indexOf(':');res.setHeader(line.slice(0,colon).trim(),line.slice(colon+1).trim())}
    res.setHeader('Content-Type',types[path.extname(file)]);
    if(req.method==='HEAD'){res.end();return}
    fs.createReadStream(path.join(__dirname,file)).on('error',()=>{res.statusCode=404;res.end()}).pipe(res);
  }
  for(const host of new Set(hosts)){
    const server=http.createServer(serve);
    server.on('error',e=>{console.error(host,e.code);process.exitCode=1});
    server.listen(port,host,()=>console.log(`http://${host}:${port}/`));
  }
})();
