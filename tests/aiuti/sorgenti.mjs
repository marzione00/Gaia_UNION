/** Lettura dei sorgenti nei test che controllano come le parti del sito sono collegate.
 *
 * Il confronto non dipende dall'impaginazione: spazi, a capo, virgole finali, punti e virgola prima di una graffa e zeri
 * davanti al punto decimale sono ignorati sia nel sorgente sia nel frammento cercato. Un frammento si scrive quindi come si legge nel codice, su una
 * riga sola. Una cartella vale tutti i suoi file, così spostare una funzione da un modulo all'altro non rompe nulla. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const leggi = p => fs.readFileSync(path.join(radice, p), 'utf8');

const PAROLA = '[\\p{L}\\p{N}_$]';
const SPAZI = new RegExp(`(?<!${PAROLA})\\s+|\\s+(?!${PAROLA})`, 'gu');
const compatto = t =>
    t
        .replace(SPAZI, '')
        .replace(/\s+/g, ' ')
        .replace(/[;,](?=[}\])]|$)/g, '')
        .replace(/(?<![\w.)\]])\.(?=\d)/g, '0.')
        .replace(/"/g, "'");

/** Un'espressione regolare scritta su una riga, letta senza badare agli spazi. */
const espressione = r => new RegExp(r.source.replace(/\\s[*+]/g, '').replace(SPAZI, ''), r.flags);

class Sorgente {
    constructor(testo) {
        this.testo = testo;
        this.compatto = compatto(testo);
    }
    /** Se il codice contiene il frammento, una stringa o un'espressione regolare. */
    includes(frammento) {
        return frammento instanceof RegExp
            ? espressione(frammento).test(this.compatto)
            : this.compatto.includes(compatto(frammento));
    }
}

const file = p =>
    fs.statSync(path.join(radice, p)).isDirectory()
        ? fs
              .readdirSync(path.join(radice, p))
              .sort()
              .flatMap(n => file(p + '/' + n))
        : [p];

/** I sorgenti di uno o più file o cartelle, come un testo solo. */
export const sorgente = (...percorsi) =>
    new Sorgente(
        percorsi
            .flatMap(file)
            .filter(p => /\.(js|css|html)$/.test(p))
            .map(leggi)
            .join('\n')
    );
