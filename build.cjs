// Regenerate the four static entry points after editing content or markup.
const fs = require('node:fs');
const path = require('node:path');
const {render,meta} = require('./assets/site.js');
for (const page of ['index.html','platform.html','approach.html','owners.html']) {
  const [title,description] = meta(page,'hu');
  const html = `<!doctype html>
<html lang="hu"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#151917"><title>Delvane AI — ${title}</title>
<meta name="description" content="${description}"><link rel="icon" href="favicon.png"><link rel="manifest" href="site.webmanifest">
<link rel="stylesheet" href="assets/site.css"><script defer src="assets/copy.js"></script><script defer src="assets/workspace.js"></script><script defer src="assets/site.js"></script>
</head><body>${render(page,'hu')}</body></html>\n`;
  fs.writeFileSync(path.join(__dirname,page),html);
}
