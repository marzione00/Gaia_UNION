#!/usr/bin/env node
/** Traduzione dei capitoli del libro e dei moduli in inglese (3.0.0). Lo strumento separa i testi dalle formule: chi
 * traduce vede ogni riga una volta sola, con le formule ridotte a #1, #2…, e scrive soltanto le parole. La riscrittura
 * rimette formule, ancore, figure e rimandi al loro posto, con il punto decimale e le parole di lingue/en/formule.json.
 *
 *   node tools/capitoli_inglesi.mjs elenca libro/physics-02.md …      elenco numerato dei testi da tradurre
 *   node tools/capitoli_inglesi.mjs unisci traduzioni.txt             righe «## libro/physics-02.md» e «n<TAB>inglese»
 *   node tools/capitoli_inglesi.mjs controlla                         confronta i file inglesi con quelli italiani
 *
 * Un testo già tradotto in un altro capitolo non torna nell'elenco: la memoria si ricava dalle coppie di file già
 * presenti. «=» lascia una riga com'è. Fra elenca e unisci i numeri restano validi finché non si unisce altro. */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { comune, dizionariDi } from '../scripts/lingua/contenuti.mjs';
import { slug, parseChapter } from '../src/book/markdown.js';
import { splitModule } from '../src/moduli/moduli.js';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..') + '/';
const IT = R + 'content/',
    EN = R + 'lingue/en/contenuti/',
    LAVORO = path.join(os.tmpdir(), 'gaia-capitoli');
const P = JSON.parse(fs.readFileSync(R + 'lingue/en/formule.json', 'utf8'));
const TM = {};
const RE = /\$\$[^$]*\$\$|\$[^$]+\$|\{\{[\s\S]*?\}\}|(?<=\])\([^()\s]*(?:\([^()\s]*\))?[^()\s]*\)|`[^`]+`/g;
const mask = s => {
    const L = [];
    return [
        s.replace(RE, m => {
            L.push(m);
            return '#' + L.length;
        }),
        L
    ];
};
const sconosciute = new Set();
const formula = m =>
    /^[`(]|^\{\{/.test(m)
        ? m
        : m
              .replace(/(\d)\{,\}(?=\d)/g, '$1.')
              .replace(/(\d+)((?:\\,\d{3})+)(?!\d)/g, (x, a, b) => {
                  const n = a + b.replace(/\\,/g, '');
                  return n.length > 4 ? a + b.replace(/\\,/g, '{,}') : n;
              })
              .replace(
                  /\\(text|mathrm|textrm|textbf|mathit|textit|operatorname)\{((?:[^{}]|\\[a-z]+\{[^{}]*\})*)\}/g,
                  (x, k, t) => '\\' + k + '{' + frase(t) + '}'
              )
              .replace(/\\(mathrm|rm) ([a-zà-ÿ]{3,})(?![a-z])/g, (x, k, w) => '\\' + k + ' ' + (P[w] ?? w))
              .replace(
                  /\\un\{([^{}]*)\}/g,
                  (x, t) => '\\un{' + t.replace(/(?<!\\)\b[A-Za-zà-ÿ]{3,}/g, w => P[w] ?? w) + '}'
              )
              .replace(/\bUA\b/g, 'AU');
const frase = t => {
    const k = t.trim();
    if (P[k] !== undefined) return t.replace(k, P[k]);
    if ((k.match(/[A-Za-zà-ÿ]{3,}/g) || []).length > 1) sconosciute.add('FRASE ‹' + k + '›');
    return t.replace(/(?<![\\A-Za-zà-ÿ])[A-Za-zà-ÿ’']{2,}/g, w => {
        if (P[w] !== undefined) return P[w];
        if (w.length > 2 && !/[A-Z]/.test(w.slice(1))) sconosciute.add(w + ' ‹' + k + '›');
        return w;
    });
};
const ignote = () => [...sconosciute];
const parole = t => /[A-Za-zà-ÿ]{3,}/.test(mask(t)[0].replace(/#\d+/g, ' '));
/** Parole di una o due lettere: una riga che ha soltanto queste e formule non arriva a chi traduce. */
const BREVI = [
    [/(?<=\| *)da ([\d#−+][^|]*?) a (?=[\d#−+])/g, '$1 to '],
    [/^Si ha(?![\wà-ÿ])/, 'We have'],
    [/(?<![\wà-ÿ])[Ss]i ha(?![\wà-ÿ])/g, 'we have'],
    [/^Da(?= #)/, 'From'],
    [/^Se(?= #)/, 'If'],
    [/^È(?![\wà-ÿ])/, 'It is'],
    [/(?<![\wà-ÿ.])ed?(?![\wà-ÿ.])/g, 'and'],
    [/(?<![\wà-ÿ])o(?![\wà-ÿ])/g, 'or'],
    [/(?<![\wà-ÿ])se(?= #)/g, 'if'],
    [/(?<![\wà-ÿ])a(?= #)/g, 'at'],
    [/^da(?= \d)/, 'from'],
    [/(?<=^from [\d,.]+ )a(?= \d)/, 'to'],
    [/(?<![\wà-ÿ])sì(?![\wà-ÿ])/g, 'yes'],
    [/(?<![\wà-ÿ])è(?= #)/g, 'is']
];
/** I segni con cui l'elenco dice di che testo si tratta: chi traduce può lasciarli, nel file non entrano. */
const SEGNO = /^\[(?:tit|blocco|fig|sottotitolo|fonti|angolo)\] /;
const numeri = t =>
    t
        .replace(/(\d),(?=\d)/g, '$1.')
        .replace(/(\d{2,3}) (?=\d{3}(?!\d))/g, '$1,')
        .replace(/(?<=\| ?)(\d) (\d{3})(?= ?\|| [a-zµ])/g, '$1,$2')
        .replace(/(\d) %(?=\s|$)/g, '$1%');
/** Il capitolo come lista di pezzi: {pre, t, post, tipo} oppure testo già pronto. */
function pezzi(src, dizTit) {
    const l = src.split('\n'),
        out = [];
    let i = 0;
    const fisso = x => out.push({ x }),
        txt = (pre, t, post = '', k = '') => out.push(parole(t) ? { pre, t, post, k } : { x: pre + auto(t) + post });
    const auto = t => {
        if (/^\|(?:\s*[VF]\s*\|)+\s*$/.test(t)) return t.replace(/V/g, 'T');
        /* tavole di verità */ const [m, L] = mask(t);
        return numeri(BREVI.reduce((v, [r, e]) => v.replace(r, e), m)).replace(/#(\d+)/g, (x, i) => formula(L[i - 1]));
    };
    if (l[0] === '---') {
        fisso('---');
        i = 1;
        for (; l[i] !== '---'; i++) {
            const m = /^([\w-]+):\s*(.*)$/.exec(l[i]);
            if (m && /^(titolo|sottotitolo|volume|fonte|fonti|note|luogo-nota|concetti|angolo)$/.test(m[1])) {
                txt(m[1] + ': ', m[2], '', m[1]);
            } else fisso(l[i]);
        }
        fisso('---');
        i++;
    }
    for (; i < l.length; i++) {
        const r = l[i];
        let m;
        if (!r.trim() || r === ':::' || /^>>> /.test(r) || /^\|[\s:|-]+\|$/.test(r)) {
            fisso(r);
            continue;
        }
        if (r.trim().startsWith('$$')) {
            const b = [r];
            if (!(r.trim().length > 2 && r.trim().endsWith('$$'))) {
                do {
                    i++;
                    b.push(l[i]);
                } while (!l[i].trim().endsWith('$$'));
            }
            fisso(formula(b.join('\n')));
            continue;
        }
        if ((m = /^(#{2,3} )(.+?)(\s*\{#[\w-]+\})?\s*$/.exec(r))) {
            txt(m[1], m[2], m[3] || ' {#' + (slug(m[2]) || 'sezione') + '}', 'tit');
            continue;
        }
        if ((m = /^::: figura(.*)$/.exec(r))) {
            fisso(r);
            const b = [];
            while (l[i + 1] !== '---' && l[i + 1] !== ':::') b.push(l[++i]);
            out.push({ json: JSON.parse(b.join('\n')) });
            continue;
        }
        if ((m = /^(::: \w+)(\s+)(.+?)(\s*\[(?:base|medio|avanzato)\])?\s*$/.exec(r))) {
            txt(m[1] + m[2], m[3], m[4] || '', 'blocco');
            continue;
        }
        if (/^::: /.test(r)) {
            fisso(r);
            continue;
        }
        if ((m = /^(!\[)(.*)(\]\((?:\.\.\/\.\.\/libro\/)?fig\/.*)$/.exec(r))) {
            txt(m[1], m[2], m[3], 'did');
            continue;
        }
        if ((m = /^(\s*(?:- |\d+\. ))(.*)$/.exec(r))) {
            txt(m[1], m[2], '', 'voce');
            continue;
        }
        txt('', r);
    }
    return out;
}
/** Le scritte di una figura. */
const NO = new Set(['t', 'c', 'lc', 'a', 'fill', 'dash']);
function scritte(o, f, k = '') {
    if (Array.isArray(o)) return o.map(v => scritte(v, f, k));
    if (o && typeof o === 'object')
        return Object.fromEntries(
            Object.entries(o).map(([q, v]) => [q, NO.has(q) && typeof v !== 'object' ? v : scritte(v, f, q)])
        );
    return typeof o === 'string' && k !== 'c' ? f(o) : o;
}
const numFig = t => numeri(t).replace(/^sì$/, 'yes').replace(/^Sì$/, 'Yes');
const titoli = () => ({ ...comune(), ...dizionariDi('curriculum'), ...dizionariDi('moduli') });

/** Frasi che tornano in molti capitoli con numeri diversi. */
const sez = x =>
    x
        .replace(/e materiali delle sezioni/g, 'and materials from sections')
        .replace(/e materiali della sezione/g, 'and materials from section')
        .replace(/\bsezioni\b/g, 'sections')
        .replace(/\bsezione\b/g, 'section')
        .replace(/\be (?=\d)/g, 'and ')
        .replace(/\be (?=section)/g, 'and ');
const modello = t => {
    let m;
    if ((m = /^Dispensa di fisica, (sezion[ei] [\d., e]*(?:e materiali dell[ae] sezion[ei] )?[\d., e]*)$/.exec(t)))
        return 'Dispensa di fisica, ' + sez(m[1]);
    if (
        (m =
            /^Il testo, le formule, i diagrammi e gli esercizi di questo capitolo provengono dalla \*Dispensa di fisica\* del corso \(([^()]+)\), consultabile nel lettore della galassia\. Per la lettura sul sito sono cambiati l'impaginazione, i colori delle figure, la numerazione e la posizione di alcuni riquadri ed esercizi; la sezione iniziale è scritta per il pianeta di questa unità\.$/.exec(
                t
            )) &&
        !/[a-z]{4,}/.test(m[1].replace(/sezion[ei]|materiali|dell[ae]/g, ''))
    )
        return (
            'The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (' +
            sez(m[1]) +
            '), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.'
        );
    return undefined;
};
/** Etichette già tradotte («**Calcolo.** #1.»): la riga si compone da sola quando il resto sono formule e congiunzioni. */
let LAB = null;
const CONG = {
    e: 'and',
    quindi: 'so',
    dunque: 'hence',
    cioè: 'that is,',
    'da cui': 'from which',
    con: 'with',
    ed: 'and',
    poiché: 'since',
    ossia: 'that is,'
};
const etichetta = t => {
    if (!LAB) {
        LAB = new Map();
        for (const [a, b] of Object.entries(TM)) {
            const x = /^\*\*([^*]+)\*\*/.exec(a),
                y = /^\*\*([^*]+)\*\*/.exec(b);
            if (x && y && !x[1].includes('$') && !LAB.has(x[1])) LAB.set(x[1], y[1]);
        }
    }
    const m = /^\*\*([^*]+)\*\*(\s*)([\s\S]*)$/.exec(t);
    if (!m || !LAB.has(m[1])) return undefined;
    const [r, L] = mask(m[3]);
    if (!/^(?:#\d+|[\s.,;:()–]|\b(?:da cui|e|ed|quindi|dunque|cioè|con|ossia)(?![\wà-ÿ]))*$/.test(r)) return undefined;
    return (
        '**' +
        LAB.get(m[1]) +
        '**' +
        m[2] +
        r
            .replace(/da cui|[a-zà-ÿ]+/g, w => CONG[w] ?? w)
            .replace(/,,/g, ',')
            .replace(/#(\d+)/g, (x, i) => formula(L[i - 1]))
    );
};
const corta = s => (s.length > 46 ? s.slice(0, 42) + '…' : s);

/** La memoria: ogni capitolo già tradotto si affianca al suo originale, pezzo per pezzo. */
function coppie(f) {
    const righe = fs.readFileSync(EN + f, 'utf8').split('\n');
    let n = 0;
    const affianca = (a, b) => {
        if (Array.isArray(a)) a.forEach((v, i) => affianca(v, b[i]));
        else if (a && typeof a === 'object') for (const k of Object.keys(a)) affianca(a[k], b[k]);
        else if (typeof a === 'string' && parole(a)) TM[a] ??= b;
    };
    for (const p of pezzi(fs.readFileSync(IT + f, 'utf8'))) {
        if (p.x !== undefined) {
            n += p.x.split('\n').length;
            continue;
        }
        const r = righe[n++];
        if (p.json) affianca(p.json, JSON.parse(r));
        else TM[p.t] ??= r.slice(p.pre.length, r.length - p.post.length);
    }
}
const elencoMd = d =>
    !fs.existsSync(EN + d)
        ? []
        : fs
              .readdirSync(EN + d, { withFileTypes: true })
              .flatMap(e =>
                  e.isDirectory() ? elencoMd(d + '/' + e.name) : e.name.endsWith('.md') ? [d + '/' + e.name] : []
              );
export const tradotti = () => [...elencoMd('libro'), ...elencoMd('moduli')];
const T = titoli(),
    breve = k => k === 'titolo' || k === 'sottotitolo' || k === 'concetti';
const trova = (t, k) => TM[t] ?? modello(t) ?? etichetta(t) ?? (breve(k) ? T[t] : undefined);
const memoria = f => path.join(LAVORO, f.replace(/\W/g, '_') + '.json');
/** I testi di un capitolo ancora senza traduzione, nell'ordine in cui si leggono. */
function mancanti(f) {
    const visti = new Map(),
        metti = (t, k) => {
            if (!visti.has(t) && trova(t, k) === undefined) visti.set(t, k);
        };
    for (const p of pezzi(fs.readFileSync(IT + f, 'utf8'))) {
        if (p.json)
            scritte(p.json, s => {
                if (parole(s)) metti(s, 'fig');
                return s;
            });
        else if (p.k === 'concetti') p.t.split(/;\s*/).forEach(c => metti(c, 'concetti'));
        else if (p.t) metti(p.t, p.k);
    }
    return visti;
}
function elenca(file) {
    fs.mkdirSync(LAVORO, { recursive: true });
    for (const f of file) {
        const m = mancanti(f),
            testi = [...m.keys()];
        console.log('## ' + f);
        testi.forEach((t, n) => {
            const [s, L] = mask(t),
                k = m.get(t);
            console.log(
                n +
                    1 +
                    '\t' +
                    (k && k !== 'voce' ? `[${k}] ` : '') +
                    s.replace(/#(\d+)/g, (x, i) =>
                        L[i - 1][0] === '(' ? x : x + '‹' + corta(L[i - 1].replace(/^\$+|\$+$/g, '')) + '›'
                    )
            );
        });
        fs.writeFileSync(memoria(f), JSON.stringify(testi));
    }
    if (ignote().length)
        console.log('PAROLE NELLE FORMULE da aggiungere a lingue/en/formule.json: ' + ignote().join(' | '));
}
/** Il file inglese completo, oppure l'elenco di ciò che manca. */
function scrivi(f) {
    const manca = [],
        di = (t, k) => trova(t, k) ?? (manca.push(t), t);
    const out = pezzi(fs.readFileSync(IT + f, 'utf8'))
        .map(p =>
            p.x !== undefined
                ? p.x
                : p.json
                  ? JSON.stringify(scritte(p.json, s => (parole(s) ? di(s) : numFig(s))))
                  : p.pre +
                    (p.k === 'concetti'
                        ? p.t
                              .split(/;\s*/)
                              .map(c => T[c] ?? di(c))
                              .join('; ')
                        : di(p.t, p.k)) +
                    p.post
        )
        .join('\n');
    if (!manca.length) {
        fs.mkdirSync(path.dirname(EN + f), { recursive: true });
        fs.writeFileSync(EN + f, out);
    }
    return manca;
}
/** Che cosa non torna fra una riga italiana e la sua traduzione. */
function dubbi(n, mt, L, e) {
    const out = [],
        usate = [...e.matchAll(/#(\d+)/g)].map(x => +x[1]),
        conta = (t, r) => (t.match(r) || []).length;
    const manca = L.map((_, i) => i + 1).filter(i => !usate.includes(i));
    if (manca.length) out.push('mancano ' + manca.map(i => '#' + i).join(' '));
    if (usate.some(i => i > L.length)) out.push('formula in più');
    if (new Set(usate).size < usate.length) out.push('formula ripetuta');
    const num = t =>
            (t.replace(/#\d+/g, '').match(/\d+(?:[.,]\d+)*/g) || [])
                .map(x => x.replace(/[.,]/g, ''))
                .filter(x => x.length > 1),
        q = num(mt.replace(/(\d) (?=\d{3}(?!\d))/g, '$1')).filter(x => !num(e).includes(x));
    if (q.length) out.push('numeri ' + q.join(' '));
    if (/\d,\d(?!\d\d(?!\d))/.test(e)) out.push('virgola decimale');
    if (/[«»—]/.test(e)) out.push('segni italiani');
    if (e.length < mt.length * 0.5 || (mt.length > 60 && e.length > mt.length * 1.6))
        out.push(`lunghezza ${mt.length}/${e.length}`);
    for (const [k, r] of [
        ['grassetti', /\*\*/g],
        ['colonne', /\|/g],
        ['rimandi', /\]#/g]
    ])
        if (conta(mt, r) !== conta(e, r)) out.push(k);
    if (/\b(che|della|delle|degli|sono|questo|nella|anche)\b/.test(e)) out.push('italiano?');
    return out.map(x => `  ! ${n} ${x}`);
}
function unisci(file) {
    const B = {};
    let u = null;
    for (const r of fs.readFileSync(file, 'utf8').split('\n')) {
        if (!r.trim()) continue;
        const h = /^## (\S+\.md)$/.exec(r),
            k = /^(\d+)\t([\s\S]*)$/.exec(r);
        if (h) B[(u = h[1])] ||= {};
        else if (k) B[u][k[1]] = k[2].replace(SEGNO, '');
        else console.log('  riga non letta: ' + r.slice(0, 80));
    }
    for (const [f, S] of Object.entries(B)) {
        const N = JSON.parse(fs.readFileSync(memoria(f), 'utf8')),
            note = [];
        for (const [n, scritto] of Object.entries(S)) {
            const it = N[n - 1];
            if (it === undefined) {
                note.push(`  ! ${n} numero fuori elenco`);
                continue;
            }
            if (scritto === '=') {
                TM[it] = it;
                continue;
            }
            const [mt, L] = mask(it),
                e = scritto
                    .replace(/(^|[\s(\[*“/-])"(?=\S)/g, '$1“')
                    .replace(/"/g, '”')
                    .replace(/'/g, '’');
            note.push(...dubbi(n, mt, L, e));
            TM[it] = e.replace(/#(\d+)/g, (x, i) => formula(L[i - 1] ?? x));
        }
        const manca = scrivi(f);
        console.log(`${f}: ${Object.keys(S).length} righe, ne mancano ${manca.length}`);
        note.forEach(x => console.log(x));
    }
}
/** Stesse ancore, figure, esercizi, rimandi e numero di formule dell'originale: le differenze di ogni capitolo del libro.
 * Un modulo ha in più l'intestazione, i calcoli e i segnaposto {{…}} con i numeri del pianeta. */
export function differenze(f) {
    let a = fs.readFileSync(IT + f, 'utf8'),
        b = fs.readFileSync(EN + f, 'utf8');
    const out = [];
    if (f.startsWith('moduli/')) {
        const p = splitModule(a),
            q = splitModule(b),
            segni = t => (t.match(/\{\{[^{}]*\}\}/g) || []).sort(),
            fissi = ({ titolo, sottotitolo, fonti, concetti, angolo, ...m }) => [m, (concetti || '').split(';').length];
        if (JSON.stringify([p.calc, segni(a), fissi(p.meta)]) !== JSON.stringify([q.calc, segni(b), fissi(q.meta)]))
            out.push('intestazione o segnaposto');
        a = p.body;
        b = q.body;
    }
    const x = parseChapter(a),
        y = parseChapter(b);
    const pari = (k, p, q) => {
            if (JSON.stringify(p) !== JSON.stringify(q)) out.push(k);
        },
        formule = t => (t.match(/\$[^$]+\$/g) || []).length;
    pari(
        'ancore',
        x.toc.map(t => [t.id, t.level]),
        y.toc.map(t => [t.id, t.level])
    );
    pari('figure', x.figures.length, y.figures.length);
    pari('immagini', x.images, y.images);
    pari(
        'esercizi',
        x.exercises.map(e => [e.level, e.solution]),
        y.exercises.map(e => [e.level, e.solution])
    );
    pari('rimandi', [...x.links].sort(), [...y.links].sort());
    pari('formule', formule(a), formule(b));
    if (/\d\{,\}\d(?!\d\d)/.test(b)) out.push('virgola decimale in una formula');
    if (/(?:^|[ :#])\[(?:tit|blocco|fig|sottotitolo|fonti|angolo)\] /m.test(b))
        out.push('segno dell’elenco rimasto nel testo');
    return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const [, , c, ...a] = process.argv;
    tradotti().forEach(coppie);
    if (c === 'elenca') elenca(a);
    else if (c === 'unisci') a.forEach(unisci);
    else if (c === 'controlla') {
        let n = 0;
        for (const f of tradotti()) {
            const d = differenze(f);
            n++;
            if (d.length) console.log(f + ': ' + d.join(', '));
            const m = mancanti(f).size;
            if (m) console.log(`${f}: ${m} testi cambiati in italiano dopo la traduzione`);
        }
        console.log(n + ' testi confrontati');
    } else console.log('Uso: node tools/capitoli_inglesi.mjs elenca|unisci|controlla');
}
