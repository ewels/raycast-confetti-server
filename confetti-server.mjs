// confetti-server.mjs
import http from 'http';
import { exec } from 'child_process';

const PORT = 3019;

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/confetti') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const data = body ? JSON.parse(body) : {};
      if (data.type === 'mega') {
        for (let i = 0; i < 200; i++) setTimeout(() => exec('open raycast://confetti'), i * 10);
      } else {
        exec('open raycast://confetti');
      }
      res.writeHead(200);
      res.end('🎉\n');
    });
  } else {
    res.writeHead(404);
    res.end();
  }
}).listen(PORT, '0.0.0.0', () => {
  console.log(`Confetti webhook listening on http://0.0.0.0:${PORT}/confetti`);
});
