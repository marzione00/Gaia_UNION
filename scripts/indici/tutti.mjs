/** Riscrive tutto ciò che si ricava dai sorgenti (npm run indici): gli indici che il sito legge in content/ e i documenti di
 * docs/generati/. Da lanciare dopo aver cambiato un contenuto o un modello; i test confrontano i file con il codice.
 *
 *     npm run indici             tutti
 *     npm run indici -- quiz     soltanto i generatori il cui nome contiene la parola
 *
 * Restano fuori le misure, che dipendono dal computer (scripts/documenti/arrivo.mjs, prestazioni.mjs e
 * prestazioni-mondi.mjs), e scripts/indici/varianti-navi.mjs, che corregge il codice. */
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const radice = path.resolve(import.meta.dirname, '../..');

/** Nell'ordine in cui servono: chi legge un indice viene dopo chi lo scrive. */
const GENERATORI = [
    'indici/percorsi-guidati',
    'indici/moduli',
    'indici/quiz',
    'indici/quiz-modelli',
    'indici/capitoli',
    'indici/spedizioni',
    'indici/strumenti',
    'indici/passaggi',
    'indici/approdi',
    'indici/catalogo-mondi',
    'indici/ricerca',
    'documenti/catalogo-navi',
    'documenti/esercizi-esempi',
    'documenti/fisica-pianeti',
    'documenti/biomi',
    'documenti/siti',
    'documenti/rari',
    'documenti/minori',
    'documenti/meteo',
    'documenti/varieta',
    'documenti/varieta-moduli'
];

const cambiati = () =>
    new Set(
        execFileSync('git', ['diff', '--name-only'], { cwd: radice, encoding: 'utf8' }).split('\n').filter(Boolean)
    );

const [parola = ''] = process.argv.slice(2),
    scelti = GENERATORI.filter(g => g.includes(parola)),
    prima = cambiati();
for (const generatore of scelti) {
    const inizio = Date.now();
    execFileSync(process.execPath, [`scripts/${generatore}.mjs`], {
        cwd: radice,
        stdio: ['ignore', 'pipe', 'inherit']
    });
    console.log(`${generatore.padEnd(26)} ${((Date.now() - inizio) / 1000).toFixed(1)} s`);
}
const nuovi = [...cambiati()].filter(f => !prima.has(f));
console.log(nuovi.length ? 'File cambiati:\n  ' + nuovi.join('\n  ') : 'Nessun file cambiato: tutto era aggiornato');
