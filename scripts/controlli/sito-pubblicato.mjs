/** Controlla il sito appena pubblicato (lo chiama .github/workflows/pages.yml):
 *
 *     node scripts/controlli/sito-pubblicato.mjs https://… [commit atteso]
 *
 * Ogni file essenziale deve rispondere, i corsi devono esserci tutti, versione e commit devono essere quelli nuovi. Le
 * pagine impiegano qualche secondo ad aggiornarsi: ogni richiesta si ripete finché non riesce, per un minuto. */
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const TENTATIVI = 7,
    ATTESA = 10_000;

/** Ciò che, se manca, lascia il sito vuoto. */
export const ESSENZIALI = [
    'build-info.json',
    'index.html',
    'leggera.html',
    ...['app.js', 'avvio.js', 'leggera.js'].map(f => 'src/' + f),
    ...['star-worker.js', 'craft-worker.js', 'zone-worker.js'].map(f => 'src/' + f),
    'content/catalogue.json',
    ...['index', 'bundle', 'sources', 'paths', 'math-c01', 'physics-01'].map(f => `content/curriculum/${f}.json`),
    'content/frontiera/index.json',
    'assets/glyph-atlas.png',
    'assets/scenes/manifest.json',
    'vendor/mathjax/tex-svg.js',
    ...['index.html', 'leggera.html', 'src/app.js', 'src/leggera.js', 'content/catalogue.json'].map(f => 'en/' + f),
    'LICENSE',
    'LICENSE.md',
    'THIRD_PARTY_NOTICES.md'
];

/** Ripete una prova finché non riesce; se non riesce mai, l'ultimo errore ferma tutto. */
async function insisti(prova) {
    for (let k = 1; ; k++)
        try {
            return await prova();
        } catch (e) {
            if (k === TENTATIVI) throw e;
            await new Promise(r => setTimeout(r, ATTESA));
        }
}

async function controllaSito(sito, commit) {
    const chiedi = async file => {
        const risposta = await fetch(new URL(file, sito));
        assert.equal(risposta.status, 200, file);
        return risposta;
    };
    for (const file of ESSENZIALI) await insisti(() => chiedi(file));
    await insisti(async () => {
        const { courses, paths, sources } = await (await chiedi('content/curriculum/bundle.json')).json();
        assert.deepEqual([courses.length, paths.length], [125, 7], 'corsi e percorsi');
        assert.ok(sources.length, 'fonti');
    });
    return insisti(async () => {
        const costruzione = await (await chiedi('build-info.json?commit=' + commit)).json();
        assert.match(costruzione.version, /^\d+\.\d+\.\d+$/);
        if (commit) assert.equal(costruzione.commit, commit, 'commit pubblicato');
        return costruzione.version;
    });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const [, , sito, commit = ''] = process.argv,
        versione = await controllaSito(sito.replace(/\/*$/, '/'), commit);
    console.log(`Sito verificato: ${sito}, versione ${versione}, ${ESSENZIALI.length} file essenziali`);
}
