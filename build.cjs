// Regenerate the four static entry points after editing content or markup.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { render, meta } = require('./assets/site.js');
const sources = ['site.css', 'copy.js', 'stories.js', 'workspace.js', 'site.js'];
const hash = createHash('sha256');
for (const name of sources) hash.update(fs.readFileSync(path.join(__dirname,'assets',name)));
const revision = hash.digest('hex').slice(0,12);

for (const page of ['index.html','platform.html','approach.html','owners.html']) {
  const [title,description] = meta(page,'hu');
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
${render(page,'hu')}
</body>
</html>
`;
  fs.writeFileSync(path.join(__dirname,page),html);
}
