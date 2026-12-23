import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
export const serve = (port) => new Promise((ok) => {
  const s = createServer(async (req, res) => {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (p.endsWith('/')) p += 'index.html';
    try { const b = await readFile(join('dist', p)); res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' }).end(b); }
    catch { res.writeHead(404, { 'content-type': types['.html'] }).end(await readFile('dist/404.html')); }
  }).listen(port, '127.0.0.1', () => ok(s));
});
if (import.meta.url === `file://${process.argv[1]}`) { await serve(4173); console.log('http://127.0.0.1:4173'); }
