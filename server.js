// Локальный просмотр лендинга: node server.js → http://localhost:8080
const http = require('http'), fs = require('fs'), path = require('path');
const port = 8080;
const types = {'.html':'text/html; charset=utf-8', '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2'};

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  // отдаём только страницу и файлы из assets
  const name = url === '/' || url === '/index.html' ? 'index.html' : /^\/assets\/[\w.-]+$/.test(url) ? url.slice(1) : null;
  if (!name) { res.writeHead(404); return res.end(); }
  fs.readFile(path.join(__dirname, name), (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, {'Content-Type': types[path.extname(name)] || 'application/octet-stream', 'Cache-Control': 'no-store'});
    res.end(data);
  });
}).listen(port, 'localhost', () => console.log(`Лендинг открыт: http://localhost:${port}`));
