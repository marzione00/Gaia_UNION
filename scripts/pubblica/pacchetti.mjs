/** Unisce i moduli di src/ in pochi file da pubblicare, con esbuild.
 *
 * I sorgenti restano divisi in centinaia di piccoli moduli, comodi da leggere; il browser ne riceverebbe altrettante
 * richieste. Qui ogni ingresso del sito (scripts/controlli/moduli.mjs) diventa un file con il suo stesso nome, e ciò che
 * due ingressi hanno in comune, o che si carica quando serve, va in un pezzo a parte. I file stanno tutti nella stessa
 * cartella e portano con sé la mappa verso i sorgenti: gli strumenti del browser mostrano il codice com'è scritto. */
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { INGRESSI } from '../controlli/moduli.mjs';

/** Un lavoro in sottofondo si apre da un indirizzo relativo al modulo: qui tutti i file sono nella stessa cartella. */
const lavoriNellaStessaCartella = {
    name: 'lavori-nella-stessa-cartella',
    setup({ onLoad }) {
        onLoad({ filter: /\.js$/ }, ({ path: file }) => {
            const testo = fs.readFileSync(file, 'utf8');
            if (!testo.includes('import.meta.url')) return null;
            return {
                contents: testo.replace(
                    /new URL\('[^']*?([\w-]+\.js)', import\.meta\.url\)/g,
                    "new URL('./$1', import.meta.url)"
                ),
                loader: 'js'
            };
        });
    }
};

/** I file che un ingresso carica subito, sé stesso compreso. */
function caricatiSubito(uscite, ingresso) {
    const visti = new Set([ingresso]);
    for (const file of visti)
        for (const { path: altro, kind } of uscite[file].imports) if (kind === 'import-statement') visti.add(altro);
    return [...visti];
}

/** Scrive in <destinazione> i pacchetti dei moduli di <cartella>/src. Restituisce, per ogni ingresso, i nomi dei file che
 * la pagina carica all'apertura. */
export async function impacchetta(cartella, destinazione) {
    const { metafile, warnings } = await build({
        absWorkingDir: cartella,
        entryPoints: Object.fromEntries(INGRESSI.map(f => [path.basename(f, '.js'), f])),
        outdir: destinazione,
        entryNames: '[name]',
        chunkNames: '[name]-[hash]',
        bundle: true,
        splitting: true,
        format: 'esm',
        target: 'es2022',
        charset: 'utf8',
        minify: true,
        sourcemap: 'linked',
        legalComments: 'none',
        metafile: true,
        logLevel: 'warning',
        plugins: [lavoriNellaStessaCartella]
    });
    if (warnings.length) throw Error('esbuild segnala qualcosa nel codice da pubblicare: vedi sopra');
    const uscite = Object.fromEntries(Object.entries(metafile.outputs).filter(([f]) => f.endsWith('.js')));
    return Object.fromEntries(
        Object.entries(uscite)
            .filter(([, { entryPoint }]) => INGRESSI.includes(entryPoint))
            .map(([file, { entryPoint }]) => [entryPoint, caricatiSubito(uscite, file).map(f => path.basename(f))])
    );
}
