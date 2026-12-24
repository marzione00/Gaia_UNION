/** I contenuti dell'edizione inglese (3.0.0). Un JSON si traduce con i dizionari della sua cartella in
 * lingue/en/contenuti (italiano → inglese, `null` per lasciare il testo com'è); un testo Markdown ha la sua versione
 * intera nella stessa posizione. comune.json traduce titoli e nomi, i campi di TITOLI, dovunque compaiano.
 * Ciò che manca entra in italiano con il segno `italiano` (unità, lezioni, banche, capitoli, moduli): chi lo mostra
 * aggiunge l'avviso di src/lingua.js. */
import fs from 'node:fs';
import path from 'node:path';
import { radice } from './estrai.mjs';
import { parseChapter } from '../../src/book/markdown.js';
import { plainTitle } from '../../src/book/reader.js';
import { splitModule, calculate, fill, planetVars } from '../../src/moduli/moduli.js';
const LING = path.join(radice, 'lingue/en/contenuti');
const cammina = d =>
    fs
        .readdirSync(path.join(radice, d), { withFileTypes: true })
        .flatMap(e => (e.isDirectory() ? cammina(d + '/' + e.name) : [d + '/' + e.name]))
        .sort();
const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
export const comune = () => (fs.existsSync(path.join(LING, 'comune.json')) ? json(path.join(LING, 'comune.json')) : {});
/** I dizionari di una cartella valgono insieme per i suoi file: il fascio dei corsi ripete i testi delle unità. */
export function dizionariDi(cartella) {
    const d = path.join(LING, cartella),
        out = {};
    if (!fs.existsSync(d)) return out;
    for (const f of fs.readdirSync(d)) if (f.endsWith('.json')) Object.assign(out, json(path.join(d, f)));
    return out;
}
/** Campi che portano titoli e nomi: li traduce anche il dizionario comune. */
export const TITOLI = new Set([
    'title',
    'titolo',
    'label',
    'name',
    'area',
    'unitTitle',
    'styleName',
    'events',
    'volume',
    'description',
    'descrizione',
    'sections',
    'tags',
    'status',
    'editorialNote',
    'note',
    'coverage',
    'phenomenon',
    'authors',
    'prerequisites',
    'scope'
]);
/** Campi che il programma confronta o ritrova: restano in italiano, e a mostrarli pensa parola() (src/lingua.js). I
 * concetti delle banche sono anche le chiavi della padronanza nel diario, comune alle due edizioni. */
export const INTERNI = new Set([
    'id',
    'unit',
    'discipline',
    'disciplina',
    'sezioni',
    'concepts',
    'file',
    'kind',
    'type',
    'tipo',
    'livello',
    'category',
    'impronta'
]);
export const testo = o => /[a-zà-ÿ]{3,} [a-zà-ÿ]{2,}/i.test(o) && !/^(https?:|assets\/|content\/)/.test(o);
/** Un valore senza parole prende da solo la scrittura inglese: punto decimale, virgola ogni tre cifre. Le formule
 * delle banche e quelle in LaTeX restano com'erano. */
export const numeri = o => o.replace(/(?<=\d),(?=\d)/g, '.').replace(/(?<=\d) (?=\d{3}(?!\d))/g, ',');
export function traduciValori(o, dizio, com = {}, conto = { si: 0, no: 0 }, chiave = '') {
    if (Array.isArray(o)) return o.map(v => traduciValori(v, dizio, com, conto, chiave));
    if (o && typeof o === 'object')
        return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, traduciValori(v, dizio, com, conto, k)]));
    if (typeof o !== 'string' || INTERNI.has(chiave)) return o;
    const d = o in dizio ? dizio : TITOLI.has(chiave) && o in com ? com : null;
    if (d) {
        conto.si++;
        return d[o] ?? o;
    }
    if (testo(o)) {
        conto.no++;
        return o;
    }
    return /[a-zà-ÿ]{4,}|^(https?:|assets\/|content\/)|[\\*]|(pow|max|min|abs|exp)\(/i.test(o) ? o : numeri(o);
}
/** I nomi dei parametri e le formule di un modello restano quelli della banca italiana, anche quando un parametro si
 * chiama come una parola del dizionario (`giorni`, `energia`). */
const conFormule = (t, o) => ({
    ...t,
    templates: t.templates.map((x, i) => {
        const { vars, guards, answer, check, distractors } = o.templates[i];
        return {
            ...x,
            vars,
            ...(guards && { guards }),
            answer,
            check,
            ...(x.distractors && { distractors: x.distractors.map((y, j) => ({ ...y, value: distractors[j].value })) })
        };
    })
});
/** Un'unità, una lezione, una banca: tradotta quando i suoi testi lo sono tutti, altrimenti porta il segno. */
function voce(o, dizio, com, conto) {
    const c = { si: 0, no: 0 },
        t = traduciValori(o, dizio, com, c);
    conto.si += c.si;
    conto.no += c.no;
    return c.no ? { ...t, italiano: true } : t;
}
/** La carta di un pianeta dal suo testo inglese, con i numeri e i nomi al loro posto, come scripts/indici/moduli.mjs fa per
 * quella italiana. */
export function cartaInglese(u, { indice, pianeta, colonia, villaggio }) {
    const f = path.join(LING, 'moduli', u, 'carta.md');
    if (!fs.existsSync(f)) return null;
    const { meta, calc, body } = splitModule(fs.readFileSync(f, 'utf8')),
        vars = planetVars(indice, { pianeta, colonia, villaggio }),
        pieno = t => fill(t, calculate(calc, vars.num), vars.text, true);
    return {
        angolo: pieno(meta.angolo),
        filo: pieno(body)
            .split(/\n\s*\n/)
            .map(p => p.replace(/\s+/g, ' ').trim())
            .filter(Boolean)
    };
}
export function traduciContenuti(base) {
    const resoconto = {},
        com = comune(),
        perCartella = new Map(),
        tradotto = p => fs.existsSync(path.join(LING, p.slice('content/'.length)));
    const intero = d => {
        if (!perCartella.has(d)) perCartella.set(d, dizionariDi(d));
        return perCartella.get(d);
    };
    const banche = new Set();
    /** I file che riuniscono molte voci mettono il segno a ciascuna. */
    const SPECIALI = {
        'content/curriculum/bundle.json': (o, d, c) => ({
            ...traduciValori({ ...o, courses: [] }, d, com, c),
            courses: o.courses.map(x => voce(x, d, com, c))
        }),
        'content/libro/index.json': (o, d, c) => {
            const t = traduciValori(o, d, com, c);
            return { ...t, capitoli: t.capitoli.map(x => (tradotto(x.file) ? x : { ...x, italiano: true })) };
        },
        'content/moduli/index.json': (o, d, c) => {
            const t = traduciValori(o, d, com, c);
            for (const [u, p] of Object.entries(t.pianeti)) {
                p.moduli = p.moduli.map((m, i) => ({
                    ...m,
                    chiavi: o.pianeti[u].moduli[i].concetti,
                    ...(tradotto(m.file) ? {} : { italiano: true })
                }));
                p.carta = cartaInglese(u, o.pianeti[u]) || p.carta;
            }
            return t;
        },
        // I sottotitoli servono alla ricerca della biblioteca: in inglese entrano quelli dei moduli tradotti.
        'content/moduli/ricerca.json': o => {
            const file = Object.fromEntries(
                Object.entries(json(path.join(radice, 'content/moduli/index.json')).pianeti).flatMap(([u, p]) =>
                    p.moduli.map(m => [u + '/' + m.id, m.file])
                )
            );
            return {
                ...o,
                sottotitoli: Object.fromEntries(
                    Object.keys(o.sottotitoli)
                        .filter(k => tradotto(file[k]))
                        .map(k => [
                            k,
                            splitModule(fs.readFileSync(path.join(LING, file[k].slice('content/'.length)), 'utf8')).meta
                                .sottotitolo
                        ])
                )
            };
        },
        // Le sezioni di un capitolo tradotto si rileggono dal testo inglese; luoghi e specie hanno il loro dizionario.
        'content/ricerca/indice.json': (o, d, c) => {
            const file = Object.fromEntries(
                json(path.join(radice, 'content/libro/index.json')).capitoli.map(x => [x.unit, x.file])
            );
            return {
                ...o,
                capitoli: Object.fromEntries(
                    Object.entries(o.capitoli).map(([u, s]) => [
                        u,
                        tradotto(file[u])
                            ? parseChapter(fs.readFileSync(path.join(LING, file[u].slice('content/'.length)), 'utf8'))
                                  .toc.filter(t => t.level <= 3)
                                  .map(t => [t.id, plainTitle(t.title), t.level])
                            : s
                    ])
                ),
                pianeti: traduciValori(o.pianeti, d, {}, c)
            };
        }
    };
    const file = cammina('content'),
        ultimo = 'content/quiz-modelli/index.json';
    for (const f of [...file.filter(x => x !== ultimo), ultimo]) {
        const rel = f.slice('content/'.length),
            dir = path.dirname(rel),
            dest = path.join(base, f),
            gruppo = rel.split('/')[0];
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        const r = (resoconto[gruppo] ||= { tradotti: 0, italiani: 0 });
        if (f.endsWith('.json')) {
            const conto = { si: 0, no: 0 },
                o = json(path.join(radice, f)),
                d = intero(dir);
            let t = SPECIALI[f]
                ? SPECIALI[f](o, d, conto)
                : /^content\/(curriculum|lessons|missions|quizzes|quiz-modelli)\//.test(f) &&
                    !Array.isArray(o) &&
                    f !== ultimo
                  ? voce(o, d, com, conto)
                  : traduciValori(o, d, com, conto);
            if (t.templates) t = conFormule(t, o);
            if (gruppo === 'quiz-modelli' && f !== ultimo && t.italiano) banche.add(f);
            if (f === ultimo)
                t = { ...t, banche: t.banche.map(b => (banche.has(b.path) ? { ...b, italiano: true } : b)) };
            r.tradotti += conto.si;
            r.italiani += conto.no;
            fs.writeFileSync(dest, JSON.stringify(t));
        } else if (tradotto(f)) {
            r.tradotti++;
            fs.copyFileSync(path.join(LING, rel), dest);
        } else {
            if (f.endsWith('.md')) r.italiani++;
            fs.copyFileSync(path.join(radice, f), dest);
        }
    }
    return resoconto;
}
