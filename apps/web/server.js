const http = require('http');
const fs = require('fs');
const i = process.argv.indexOf('--port');
const port = Number(i > 0 ? process.argv[i + 1] : process.env.PORT || 3000);
const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return null; } };
const tail = (f) => { const t = read(f); return t === null ? null : t.trim().split('\n').slice(-3); };
http.createServer((req, res) => {
  if (req.url === '/healthz') { res.end('ok'); return; }
  if (req.url === '/keep' && req.method === 'POST') { fs.appendFileSync('/data/keep.txt', new Date().toISOString() + '\n'); res.end('kept'); return; }
  if (req.url !== '/') { res.statusCode = 404; res.end('not found'); return; }
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({
    app: 'cloudploy-matrix-monorepo', built: (read(__dirname + '/built.txt') || '').trim(), args: process.argv.slice(2), port,
    keep: tail('/data/keep.txt'), worker: tail('/data/worker.txt'), cron: tail('/data/cron.txt'),
  }, null, 2));
}).listen(port, '0.0.0.0', () => console.log('listening on', port));
