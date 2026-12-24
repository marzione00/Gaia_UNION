import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve(process.argv.includes('--dist') ? 'dist' : '.'),
    port = Number(process.env.PORT || 8000);
const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
    '.css': 'text/css; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8'
};
createServer(async (req, res) => {
    try {
        const url = new URL(req.url, 'http://localhost');
        const target = resolve(root, '.' + decodeURIComponent(url.pathname));
        if (target !== root && !target.startsWith(root + sep)) {
            res.writeHead(403).end();
            return;
        }
        let file = target;
        if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
        const data = await readFile(file);
        res.writeHead(200, {
            'Content-Type': types[extname(file)] || 'application/octet-stream',
            'Cache-Control': 'no-cache',
            'X-Content-Type-Options': 'nosniff'
        });
        res.end(data);
    } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Risorsa non trovata');
    }
}).listen(port, '127.0.0.1', () => console.log(`GAIA: http://localhost:${port}`));
