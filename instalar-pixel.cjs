const fs = require('node:fs');
const file = 'index.html';
const page = fs.readFileSync(file, 'utf8');
if (page.includes('/museu-meta.js')) process.exit(0);
if (!/<\/head>/i.test(page)) throw Error('Falta </head> no index.html');
if (/fbevents\.js|fbq\s*\(\s*['"]init/i.test(page)) throw Error('Confira o Pixel já instalado antes de adicionar outro.');
fs.writeFileSync(file, page.replace(/<\/head>/i, '<script defer src="/museu-meta.js"></script>\n</head>'));
