/** Controlla la distribuzione servita via HTTP (npm run test:http, dopo npm run build): ogni pagina, pacchetto e contenuto
 * arriva intero e con il tipo giusto, nelle due lingue, e un indirizzo sbagliato risponde 404. */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { avvia } from '../serve.mjs';
import { ESSENZIALI } from './sito-pubblicato.mjs';
import { proteggi } from '../pubblica/politica.mjs';

const dist = path.resolve(import.meta.dirname, '../../dist'),
    TIPI = {
        '.js': /^text\/javascript\b/,
        '.json': /^application\/json\b/,
        '.html': /^text\/html\b/,
        '.css': /^text\/css\b/,
        '.md': /^text\/markdown\b/
    },
    /** Le immagini e i PDF sono migliaia: della loro presenza si occupa npm run check, qui se ne prova una parte. */
    UNO_OGNI = 40;

const tutti = fs
        .readdirSync(dist, { recursive: true, withFileTypes: true })
        .filter(f => f.isFile() && !f.name.endsWith('.map'))
        .map(f => path.relative(dist, path.join(f.parentPath, f.name)).split(path.sep).join('/'))
        .sort(),
    daProvare = tutti.filter((f, i) => path.extname(f) in TIPI || i % UNO_OGNI === 0);

for (const file of ESSENZIALI) assert.ok(tutti.includes(file), 'manca dalla distribuzione: ' + file);

/** Ogni pagina pubblicata porta la politica di sicurezza, calcolata sugli script che contiene davvero. */
const POLITICA = /<meta http-equiv="Content-Security-Policy" content="[^"]+">/g,
    pagine = tutti.filter(f => f.endsWith('.html') && !f.startsWith('vendor/'));
assert.equal(pagine.length, 4, 'pagine: ' + pagine);
for (const pagina of pagine) {
    const testo = fs.readFileSync(path.join(dist, pagina), 'utf8');
    assert.equal(testo.match(POLITICA)?.length, 1, pagina + ': una sola politica');
    assert.ok(proteggi(testo.replace(POLITICA, '')) === testo, pagina + ': la politica non corrisponde alla pagina');
}

/** Ciò che una pagina apre dev'essere fra i file che annuncia, con lo stesso indirizzo: altrimenti il browser lo scarica
 * due volte. */
for (const pagina of ['index.html', 'leggera.html', 'en/index.html', 'en/leggera.html']) {
    const testo = fs.readFileSync(path.join(dist, pagina), 'utf8'),
        indirizzi = marca => [...testo.matchAll(marca)].map(m => m[1]),
        annunciati = indirizzi(/<link rel="modulepreload" href="([^"]+)"/g),
        aperti = indirizzi(/<script type="module" src="([^"]+)"/g);
    assert.ok(aperti.length, pagina + ': nessun modulo');
    for (const modulo of aperti) assert.ok(annunciati.includes(modulo), `${pagina} apre ${modulo} senza annunciarlo`);
}

const server = await avvia(dist);
try {
    const chiedi = file => fetch(`http://127.0.0.1:${server.porta}/${encodeURI(file)}`);
    for (const file of daProvare) {
        const risposta = await chiedi(file),
            dati = Buffer.from(await risposta.arrayBuffer());
        assert.equal(risposta.status, 200, file);
        assert.match(risposta.headers.get('content-type'), TIPI[path.extname(file)] || /./, file);
        assert.ok(dati.equals(fs.readFileSync(path.join(dist, file))), `${file}: arriva diverso`);
    }
    assert.equal((await chiedi('manca.json')).status, 404);
    console.log(`Distribuzione: ${daProvare.length + 1} indirizzi provati su ${tutti.length} file`);
} finally {
    server.close();
    server.closeAllConnections();
}
