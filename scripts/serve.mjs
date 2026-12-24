/** Un server per vedere il sito dal proprio computer: `npm start` mostra i sorgenti così come sono scritti, con --dist la
 * distribuzione costruita da `npm run build`. La porta si sceglie con PORT (8000 se non si dice altro). */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TIPI = {
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.map': 'application/json; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.pdf': 'application/pdf',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp'
};

/** Il file che risponde a un indirizzo; null se porta fuori dalla cartella del sito. */
async function fileRichiesto(cartella, indirizzo) {
    const file = resolve(cartella, '.' + decodeURIComponent(new URL(indirizzo, 'http://localhost').pathname));
    if (file !== cartella && !file.startsWith(cartella + sep)) return null;
    return (await stat(file)).isDirectory() ? resolve(file, 'index.html') : file;
}

/** Avvia il server su una cartella e aspetta che sia pronto. Con porta 0 ne prende una libera: si legge da `.porta`. */
export async function avvia(cartella, porta = 0) {
    const radice = resolve(cartella);
    const server = createServer(async (richiesta, risposta) => {
        try {
            const file = await fileRichiesto(radice, richiesta.url);
            if (!file) return risposta.writeHead(403).end();
            const dati = await readFile(file);
            risposta.writeHead(200, {
                'Content-Type': TIPI[extname(file)] || 'application/octet-stream',
                'Cache-Control': 'no-cache',
                'X-Content-Type-Options': 'nosniff'
            });
            risposta.end(dati);
        } catch {
            risposta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Risorsa non trovata');
        }
    });
    await new Promise((pronto, errore) => server.once('error', errore).listen(porta, '127.0.0.1', pronto));
    return Object.assign(server, { porta: server.address().port });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const { porta } = await avvia(process.argv.includes('--dist') ? 'dist' : '.', Number(process.env.PORT || 8000));
    console.log(`GAIA: http://localhost:${porta}`);
}
