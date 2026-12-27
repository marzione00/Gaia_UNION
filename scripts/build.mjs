/** Costruisce in dist/ il sito da pubblicare (npm run build), senza scaricare niente:
 *
 * 1. copia le pagine, i fogli di stile, i contenuti, le immagini, i documenti e le licenze;
 * 2. scrive l'edizione inglese in dist/en (scripts/lingua/costruisci.mjs);
 * 3. unisce i moduli delle due edizioni in pochi file (scripts/pubblica/pacchetti.mjs) e dice alle pagine quali
 *    caricare per primi;
 * 4. scrive in ogni pagina la sua politica di sicurezza (scripts/pubblica/politica.mjs). */
import fs from 'node:fs';
import path from 'node:path';
import { costruisci } from './lingua/costruisci.mjs';
import { impacchetta } from './pubblica/pacchetti.mjs';
import { proteggi } from './pubblica/politica.mjs';

const radice = path.resolve(import.meta.dirname, '..'),
    dist = path.join(radice, 'dist');

const DA_COPIARE = [
    'index.html',
    'leggera.html',
    'content',
    'assets',
    'materials',
    'vendor/mathjax',
    // Le licenze del progetto e gli avvisi per ciò che il sito mostra.
    'LICENSE',
    'LICENSE.md',
    'THIRD_PARTY_NOTICES.md',
    'docs/licenses',
    'sources/nasa/LEGGIMI.md',
    'sources/nasa/sources.json',
    'sources/nasa/mars-tiles.json'
];

/** I moduli che ogni pagina apre, nell'ordine in cui servono. */
const PAGINE = {
    'index.html': ['src/avvio.js', 'src/app.js'],
    'leggera.html': ['src/leggera.js']
};

/** Annuncia alla pagina i file che caricherà, così il browser li chiede tutti insieme. */
function annuncia(pagina, moduli) {
    const annunci = moduli.map(f => `<link rel="modulepreload" href="src/${f}">`).join('');
    fs.writeFileSync(
        pagina,
        fs.readFileSync(pagina, 'utf8').replace('</head>', () => annunci + '</head>')
    );
}

/** Pubblica il codice di un'edizione: i pacchetti dei moduli e, nelle pagine, l'annuncio di quelli da caricare. */
async function pubblicaCodice(sorgenti, edizione) {
    const subito = await impacchetta(sorgenti, path.join(edizione, 'src'));
    for (const [pagina, ingressi] of Object.entries(PAGINE))
        annuncia(path.join(edizione, pagina), [...new Set(ingressi.flatMap(f => subito[f]))]);
}

fs.rmSync(dist, { recursive: true, force: true });
for (const voce of DA_COPIARE) fs.cpSync(path.join(radice, voce), path.join(dist, voce), { recursive: true });
for (const foglio of fs.readdirSync(path.join(radice, 'src'), { recursive: true }).filter(f => f.endsWith('.css')))
    fs.cpSync(path.join(radice, 'src', foglio), path.join(dist, 'src', foglio));

const inglese = path.join(dist, 'en'),
    { mancano } = costruisci(dist);
if (mancano.length)
    throw Error('Testi del codice senza traduzione inglese:\n' + mancano.map(([f, t]) => `  ${f}: «${t}»`).join('\n'));

// Il codice tradotto passa da una cartella provvisoria: in dist/en/src resta soltanto ciò che si pubblica.
// Il suo nome entra nelle impronte dei file: è sempre lo stesso, così due costruzioni uguali danno gli stessi file.
const tradotti = path.join(radice, '.costruzione');
fs.rmSync(tradotti, { recursive: true, force: true });
fs.mkdirSync(tradotti);
try {
    fs.renameSync(path.join(inglese, 'src'), path.join(tradotti, 'src'));
    fs.cpSync(path.join(dist, 'src'), path.join(inglese, 'src'), { recursive: true });
    await pubblicaCodice(radice, dist);
    await pubblicaCodice(tradotti, inglese);
} finally {
    fs.rmSync(tradotti, { recursive: true, force: true });
}

for (const edizione of [dist, inglese])
    for (const nome of Object.keys(PAGINE)) {
        const pagina = path.join(edizione, nome);
        fs.writeFileSync(pagina, proteggi(fs.readFileSync(pagina, 'utf8')));
    }

fs.writeFileSync(path.join(dist, '.nojekyll'), '');
fs.writeFileSync(
    path.join(dist, 'build-info.json'),
    JSON.stringify(
        {
            version: JSON.parse(fs.readFileSync(path.join(radice, 'package.json'), 'utf8')).version,
            commit: process.env.GITHUB_SHA || 'local'
        },
        null,
        2
    ) + '\n'
);
console.log('Sito costruito in dist/');
