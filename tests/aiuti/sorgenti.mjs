/** Lettura dei sorgenti nei test che controllano come le parti del sito sono collegate.
 *
 * Il confronto non dipende dall'impaginazione: spazi, a capo, virgole finali, punti e virgola prima di una graffa e zeri
 * davanti al punto decimale sono ignorati sia nel sorgente sia nel frammento cercato. Un frammento si scrive quindi come
 * si legge nel codice, su una riga sola.
 *
 * Una cartella vale tutti i suoi file, e un modulo vale anche le parti della cartella con il suo nome: `src/renderer.js`
 * comprende `src/renderer/`. Così spostare una funzione da un file all'altro non rompe nulla. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pezzi, visita } from '../../scripts/lingua/lettore.mjs';

export const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const leggi = p => fs.readFileSync(path.join(radice, p), 'utf8');

const PAROLA = '[\\p{L}\\p{N}_$]';
const SPAZI = new RegExp(`(?<!${PAROLA})\\s+|\\s+(?!${PAROLA})`, 'gu');
/** Un testo senza ciò che dipende dall'impaginazione. */
export const compatto = t =>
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
    /** Le frasi scritte per chi legge: i testi del codice che contengono almeno uno spazio fra due parole. */
    frasi() {
        const tutte = [];
        visita(pezzi(this.testo).pezzi, testo => tutte.push(testo));
        return tutte.filter(t => /\p{L}{2,} \p{L}{2,}/u.test(t));
    }
    /** Il testo di una funzione o di un metodo, cercato per nome: da dove comincia alla sua graffa finale. */
    funzione(nome) {
        const inizio = new RegExp(
                `^[ \\t]*(?:(?:export )?(?:async )?function ${nome}\\(|(?:export )?const ${nome} = |${nome}\\([^\\n]*\\) \\{$)`,
                'm'
            ).exec(this.testo),
            da = inizio?.index ?? -1;
        if (da < 0) throw new Error(`Nei sorgenti manca la funzione «${nome}»`);
        const rientro = /^[ \t]*/.exec(inizio[0])[0],
            fine = new RegExp(`\\n${rientro}[}\\])]+[;,]?(?=\\n|$)`).exec(this.testo.slice(da));
        return new Sorgente(this.testo.slice(da, fine ? da + fine.index + fine[0].length : undefined));
    }
}

const cartella = p => fs.existsSync(path.join(radice, p)) && fs.statSync(path.join(radice, p)).isDirectory();
const contenuto = p => fs.readdirSync(path.join(radice, p)).sort();
/** I file di un percorso: quelli della cartella, oppure il modulo con le sue parti. */
function file(p) {
    if (cartella(p)) return contenuto(p).flatMap(n => (cartella(p + '/' + n) ? file(p + '/' + n) : [p + '/' + n]));
    const parti = p.replace(/\.js$/, '');
    return parti !== p && cartella(parti) ? [p, ...file(parti)] : [p];
}

/** I sorgenti di uno o più file o cartelle, come un testo solo. */
export const sorgente = (...percorsi) =>
    new Sorgente(
        percorsi
            .flatMap(file)
            .filter(p => /\.(js|css|html)$/.test(p))
            .map(leggi)
            .join('\n')
    );
