/** Costruisce l'edizione inglese in <dest>/en (3.0.0): il codice con i testi dei dizionari di lingue/en/codice, le due
 * pagine, i contenuti tradotti. Ciò che manca di traduzione resta in italiano e lo dice.
 * node scripts/lingua/costruisci.mjs [cartella]. Lo chiama anche scripts/build.mjs. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { riscrivi, parolaMostrata } from './lettore.mjs';
import { REGOLE, virgolette } from './regole.mjs';
import { radice, sorgenti, dizionario, mostrabile, DUE_LINGUE } from './estrai.mjs';
import { traduciContenuti } from './contenuti.mjs';
const leggi = p => fs.readFileSync(path.join(radice, p), 'utf8');
export const SENZA_DIZIONARIO = new Set(['src/lingua.js']);
/** Tabelle di caratteri: qui «“» e «”» sono voci da cercare, e le virgolette basse restano dove sono. */
const TABELLE = new Set(['src/quiz/metriche.js']);
/** Il codice inglese di un sorgente. `segnala(chiave)` riceve i testi da mostrare che il dizionario non conosce. */
export function codiceInglese(file, segnala = () => {}, conta = null) {
    let s = leggi(file);
    if (file === 'src/lingua.js') {
        const testi = Object.entries(dizionario(file)),
            metti = (a, b) => {
                if (!s.includes(a)) throw Error('src/lingua.js: manca ' + a);
                s = s.replace(a, () => b);
            };
        metti("LINGUA = 'it'", "LINGUA = 'en'");
        metti("SALITA = ''", "SALITA = '../'");
        metti('PAROLE = {}', 'PAROLE = ' + leggi('lingue/en/parole.json').trim());
        for (const [it, en] of testi) if (en) metti(`'${it}'`, JSON.stringify(en));
        return s;
    }
    REGOLE.forEach((r, i) => {
        s = s.replace(r.cerca, () => {
            if (conta) conta[i]++;
            return r.metti;
        });
    });
    const d = dizionario(file);
    return riscrivi(s, (t, p, dentro) => {
        const parola = parolaMostrata(s, p, dentro),
            confronto =
                /([=!]=|\bcase|[\w$)\]]\s*\[)\s*$/.test(s.slice(Math.max(0, p.da - 12), p.da)) ||
                /^\s*[=!]=/.test(s.slice(p.a, p.a + 6));
        if ('!' + t in d) {
            if (!confronto) return d['!' + t];
            // la stessa parola, tradotta dove si scrive e ferma dove si confronta, non si riconoscerebbe più
            if (d['!' + t] !== t) throw Error(`${file}: «${t}» si legge e si confronta: servono due nomi`);
        }
        if (t in d && (parola || mostrabile(t))) return d[t] === null ? null : d[t];
        if (mostrabile(t) || parola) segnala(t);
        return /[«»]/.test(t) && !/[A-Za-zÀ-ÿ]/.test(t) && !TABELLE.has(file) ? virgolette(t) : null;
    });
}
export function paginaInglese(nome) {
    let s = leggi(nome);
    const d = JSON.parse(leggi('lingue/en/pagine.json'))[nome];
    for (const [it, en] of Object.entries(d)) {
        if (!s.includes(it)) throw Error(`${nome}: testo assente dalla pagina: ${it}`);
        s = s.replaceAll(it, en);
    }
    return s;
}
export function costruisci(dest) {
    const base = path.join(dest, 'en'),
        mancano = [],
        conta = REGOLE.map(() => 0);
    fs.rmSync(base, { recursive: true, force: true });
    const scrivi = (p, t) => {
        const f = path.join(base, p);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        fs.writeFileSync(f, t);
    };
    for (const f of sorgenti())
        scrivi(
            f,
            codiceInglese(f, t => mancano.push([f, t]), conta)
        );
    REGOLE.forEach((r, i) => {
        if (conta[i] < r.almeno) throw Error(`Regola ${r.cerca}: ${conta[i]} volte invece di almeno ${r.almeno}`);
    });
    for (const f of DUE_LINGUE) scrivi(f, leggi(f));
    for (const f of ['index.html', 'leggera.html']) scrivi(f, paginaInglese(f));
    const contenuti = traduciContenuti(base);
    return { mancano, contenuti };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const r = costruisci(path.resolve(process.argv[2] || 'dist'));
    console.log(`Edizione inglese: ${r.mancano.length} testi del codice senza traduzione.`);
    r.mancano.slice(0, 20).forEach(([f, t]) => console.log(`  ${f}: ${t.slice(0, 90)}`));
    console.log(JSON.stringify(r.contenuti));
}
