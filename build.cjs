// Generate the landing page and compatibility redirects for the former pages.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { render, meta } = require('./assets/site.js');
const sources = ['site.css', 'copy.js', 'stories.js', 'workspace.js', 'demo.js', 'site.js'];
const hash = createHash('sha256');
for (const name of sources) hash.update(fs.readFileSync(path.join(__dirname,'assets',name)));
const revision = hash.digest('hex').slice(0,12);
const [title,description] = meta('hu');
const html = `<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#191c1b">
<title>Delvane AI — ${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="favicon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="stylesheet" href="assets/site.css?v=${revision}">
${sources.slice(1).map(file => `<script defer src="assets/${file}?v=${revision}"></script>`).join('\n')}
</head>
<body>
${render('hu')}
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname,'index.html'),html.replace(/[ \t]+$/gm,''));

const retired = { platform: 'product', approach: 'journey', owners: 'owners' };
for (const [page, section] of Object.entries(retired)) {
  fs.writeFileSync(path.join(__dirname,page + '.html'), `<!doctype html>
<html lang="hu"><meta charset="utf-8">
<title>Delvane AI</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<noscript><meta http-equiv="refresh" content="0;url=./#${section}"></noscript>
<script>location.replace('./' + location.search + '#${section}');</script>
<a href="./#${section}">Tovább a Delvane oldalára / Continue to Delvane</a>
</html>
`);
}
