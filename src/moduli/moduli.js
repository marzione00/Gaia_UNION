/** Teaching modules of the planets (1.82.0). Each planet holds modules of many kinds, written as files in the
 * dialect of the book (src/book/markdown.js) under content/moduli/<unit>/, with a front matter that gives the
 * kind, the level, the minutes, the places of the zone where the module stands and the calculations made with
 * the numbers of the planet. Pure functions: the numbers, the placeholders, the counts and the places, used by
 * the app (src/moduli/vista.js), by scripts/indici/moduli.mjs and by the tests.
 *
 *   ---
 *   id: m03
 *   titolo: …
 *   tipo: esperimento                 one of TYPES
 *   livello: base | applica | approfondisci
 *   minuti: 25
 *   luogo: minore:cippo, sito:osservatorio   kinds of place, in order of preference (anchorModules)
 *   concetti: periodo; frequenza       concepts of the map of the planet the module treats
 *   fonti: …                           sources, separated by semicolons
 *   c-L: 1.2                           calculation: a number or an expression of the variables of the planet
 *   c-T: 2*pi*sqrt(L/g)                and of the calculations above it
 *   ---
 *   text with {{T}} (three significant digits), {{T|2}} (two decimals) or {{pianeta}} (names)
 */
import { planetPhysics } from '../worlds/planet-physics.js';
import { planetGenomes } from '../worlds/surface.js';
import { inglese } from '../lingua.js';

/** The six families and the 24 kinds of module, each with its name and what it does. */
export const FAMILIES = Object.freeze({
    spiegare: 'Spiegare',
    calcolare: 'Calcolare',
    misurare: 'Osservare e misurare',
    ragionare: 'Ragionare',
    raccontare: 'Raccontare',
    applicare: 'Applicare e collegare'
});
export const TYPES = Object.freeze({
    capitolo: {
        family: 'spiegare',
        name: 'Capitolo di campo',
        about: 'Spiegazione lunga di un nucleo dell’unità, dal fenomeno alla legge'
    },
    analogia: {
        family: 'spiegare',
        name: 'Analogia guidata',
        about: 'Un’immagine familiare, dove regge e dove smette di funzionare'
    },
    glossario: {
        family: 'spiegare',
        name: 'Glossario ragionato',
        about: 'Le parole dell’unità, ciascuna con il suo uso e i suoi equivoci'
    },
    sintesi: { family: 'spiegare', name: 'Sintesi', about: 'Formule, unità, grandezze e mappa dei concetti' },
    esempio: {
        family: 'calcolare',
        name: 'Esempio svolto',
        about: 'Un calcolo con i numeri del pianeta, passo per passo'
    },
    problemi: {
        family: 'calcolare',
        name: 'Banca di problemi',
        about: 'Problemi su tre livelli con le soluzioni complete'
    },
    stima: { family: 'calcolare', name: 'Stima di Fermi', about: 'Ordini di grandezza con ipotesi dichiarate' },
    dimostrazione: {
        family: 'calcolare',
        name: 'Dimostrazione',
        about: 'Una relazione dell’unità ricavata con ogni passaggio giustificato'
    },
    esperimento: {
        family: 'misurare',
        name: 'Esperimento sul campo',
        about: 'Una misura nella zona e il confronto con la teoria'
    },
    dati: {
        family: 'misurare',
        name: 'Lettura di dati',
        about: 'Tabelle e grafici della colonia, con incertezze e cautele'
    },
    progetto: {
        family: 'misurare',
        name: 'Progetto di misura',
        about: 'Come si progetta una misura e se ne stima l’incertezza'
    },
    laboratorio: {
        family: 'misurare',
        name: 'Laboratorio rapido',
        about: 'Una prova con pochi parametri e una domanda precisa'
    },
    errore: {
        family: 'ragionare',
        name: 'Errore del colono',
        about: 'Un ragionamento sbagliato, la sua plausibilità e la correzione'
    },
    dialogo: {
        family: 'ragionare',
        name: 'Dialogo',
        about: 'Due o tre voci discutono; il lettore giudica gli argomenti'
    },
    limiti: { family: 'ragionare', name: 'Modello e limiti', about: 'Dove un’approssimazione regge e dove cede' },
    aperta: { family: 'ragionare', name: 'Questione aperta', about: 'Un problema ancora discusso nella ricerca' },
    scoperta: { family: 'raccontare', name: 'Storia di una scoperta', about: 'Persone, strumenti e dati originali' },
    diario: {
        family: 'raccontare',
        name: 'Diario del primo equipaggio',
        about: 'Giorni di lavoro sul pianeta, con i loro problemi'
    },
    strumento: {
        family: 'raccontare',
        name: 'Biografia di uno strumento',
        about: 'Come uno strumento è nato, è cambiato e misura'
    },
    cronaca: {
        family: 'raccontare',
        name: 'Cronaca della colonia',
        about: 'Un fatto della colonia letto con la scienza dell’unità'
    },
    caso: {
        family: 'applicare',
        name: 'Caso della colonia',
        about: 'Un problema di progetto con vincoli reali e più soluzioni'
    },
    ponte: { family: 'applicare', name: 'Ponte fra discipline', about: 'Lo stesso fenomeno visto da altre discipline' },
    societa: { family: 'applicare', name: 'Scienza e società', about: 'Scelte, rischi e responsabilità' },
    relazione: {
        family: 'applicare',
        name: 'Relazione di campo',
        about: 'Una consegna di scrittura scientifica con la griglia di valutazione'
    }
});
export const LEVELS = Object.freeze({ base: 'Base', applica: 'Applica', approfondisci: 'Approfondisci' });
/** Kinds of place a module may stand at: sites (sito:), rare places (raro:), minor places (minore:), the colony,
 * the village of the natives and the base of the stations. */
export const PLACE_PREFIXES = Object.freeze(['sito', 'raro', 'minore']);

/** Front matter and body of a module file. */
export function splitModule(source) {
    const lines = String(source).replace(/\r\n?/g, '\n').split('\n'),
        meta = {},
        calc = [];
    if (lines[0] !== '---') throw Error('Modulo senza intestazione');
    let i = 1;
    for (; i < lines.length && lines[i] !== '---'; i++) {
        const m = lines[i].match(/^([\w-]+):\s*(.*)$/);
        if (!m) throw Error(`Riga ${i + 1} dell’intestazione non valida`);
        if (m[1].startsWith('c-')) calc.push([m[1].slice(2), m[2].trim()]);
        else meta[m[1]] = m[2].trim();
    }
    if (i >= lines.length) throw Error('Intestazione non chiusa');
    return { meta, calc, body: lines.slice(i + 1).join('\n') };
}

/** Value of an arithmetic expression with + − * / ^, parentheses, numbers, the variables of `vars` and a few
 * functions. A small parser, so module files never run code. */
const FUNCTIONS = {
    sqrt: Math.sqrt,
    ln: Math.log,
    log10: Math.log10,
    log2: Math.log2,
    exp: Math.exp,
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    abs: Math.abs,
    min: Math.min,
    max: Math.max,
    round: Math.round,
    floor: Math.floor,
    ceil: Math.ceil,
    pow: Math.pow,
    cbrt: Math.cbrt
};
export function evaluate(expr, vars = {}) {
    const tokens = String(expr).match(/\d+(?:\.\d+)?(?:e[+-]?\d+)?|[A-Za-z_][\w]*|\*\*|[-+*/^(),]|\S/g) || [];
    let k = 0;
    const peek = () => tokens[k],
        take = t => {
            if (tokens[k] !== t) throw Error(`Atteso «${t}» in «${expr}»`);
            k++;
        };
    const primary = () => {
        const t = tokens[k++];
        if (t === undefined) throw Error(`Espressione incompleta: «${expr}»`);
        if (t === '(') {
            const v = sum();
            take(')');
            return v;
        }
        if (t === '-') return -power();
        if (t === '+') return power();
        if (/^\d/.test(t)) return Number(t);
        if (/^[A-Za-z_]/.test(t)) {
            if (peek() === '(') {
                k++;
                const args = [];
                if (peek() !== ')') {
                    args.push(sum());
                    while (peek() === ',') {
                        k++;
                        args.push(sum());
                    }
                }
                take(')');
                const f = FUNCTIONS[t];
                if (!f) throw Error(`Funzione sconosciuta «${t}»`);
                return f(...args);
            }
            if (t === 'pi') return Math.PI;
            if (t === 'e' && !(t in vars)) return Math.E;
            if (!(t in vars) || typeof vars[t] !== 'number') throw Error(`Variabile sconosciuta «${t}» in «${expr}»`);
            return vars[t];
        }
        throw Error(`Simbolo inatteso «${t}» in «${expr}»`);
    };
    const power = () => {
        const b = primary();
        if (peek() === '^' || peek() === '**') {
            k++;
            return b ** unary();
        }
        return b;
    };
    const unary = () => (peek() === '-' ? (k++, -unary()) : power());
    const product = () => {
        let v = unary();
        while (peek() === '*' || peek() === '/') v = tokens[k++] === '*' ? v * unary() : v / unary();
        return v;
    };
    const sum = () => {
        let v = product();
        while (peek() === '+' || peek() === '-') v = tokens[k++] === '+' ? v + product() : v - product();
        return v;
    };
    const v = sum();
    if (k < tokens.length) throw Error(`Simbolo in più «${tokens[k]}» in «${expr}»`);
    return v;
}

const G0 = 9.80665;
/** Variables of planet `index` for the calculations: the physical card (src/worlds/planet-physics.js) in SI units
 * and in the units of the card, and the names used in the texts. */
export function planetVars(index, names = {}) {
    const p = planetPhysics()[index],
        genome = planetGenomes()[index];
    if (!p) throw Error('Pianeta sconosciuto: ' + index);
    const num = {
        g: p.gravity * G0,
        gRel: p.gravity,
        g0: G0,
        pBar: p.pressure,
        pPa: p.pressure * 1e5,
        T: p.ts,
        Tc: p.ts - 273.15,
        Teq: p.teq,
        R: p.radius * 6371,
        RRel: p.radius,
        M: p.mass * 5.972e24,
        MRel: p.mass,
        vesc: p.escape,
        a: p.a,
        year: p.period,
        flux: p.flux,
        S: p.flux * 1361,
        albedo: p.albedo,
        greenhouse: p.greenhouse,
        co2: p.co2Share,
        teff: p.star.teff,
        Lstar: p.star.luminosity,
        Mstar: p.star.mass,
        Rstar: p.star.radius,
        // Hours of the day of the landing site, as the sky of the surface counts them (src/worlds/ecosystem.js).
        dayH: (24 * genome.day.length) / 177.3,
        tilt: genome.day.tilt,
        Gn: 6.674e-11
    };
    return {
        num,
        text: {
            pianeta: names.pianeta || '',
            colonia: names.colonia || '',
            villaggio: names.villaggio || '',
            stella: p.star.spt,
            area: p.area
        }
    };
}
/** Names of the planet used in the texts (planetVars().text): a calculation with one of these names would be
 * shown as the name, never as its number (1.105.0). */
export const TEXT_NAMES = Object.freeze(['pianeta', 'colonia', 'villaggio', 'stella', 'area']);
/** The calculations of a module, in order: each may use the variables of the planet and the ones above it. */
export function calculate(calc, vars) {
    const out = { ...vars };
    for (const [name, expr] of calc) {
        if (!/^[A-Za-z_]\w*$/.test(name)) throw Error(`Nome di calcolo non valido «${name}»`);
        if (name in vars) throw Error(`Il calcolo «${name}» ha il nome di una variabile del pianeta`);
        if (TEXT_NAMES.includes(name)) throw Error(`Il calcolo «${name}» ha il nome di un testo del pianeta`);
        const v = evaluate(expr, out);
        if (!Number.isFinite(v)) throw Error(`Calcolo «${name}» non finito: ${expr}`);
        out[name] = v;
    }
    return out;
}
/** A number in Italian: `digits` decimals, or three significant digits by default (zeros at the end dropped, scientific notation
 * below 0,001 and from ten million); groups of three digits from
 * 10 000 up. Inside a formula the comma and the thin space are written for TeX. The English edition has a decimal
 * point and a comma every three digits (3.0.0). */
export function formatNumber(v, digits = null, tex = false, en = inglese) {
    let s;
    // Very small and very large numbers in scientific notation, with three significant digits.
    const a0 = Math.abs(v);
    // From 10^21 toFixed writes JavaScript's exponent notation: such numbers go to scientific notation even with
    // a given number of decimals (1.105.0).
    if (a0 !== 0 && ((digits === null && (a0 < 1e-3 || a0 >= 1e7)) || a0 >= 1e21)) {
        const e = Math.floor(Math.log10(a0)),
            m = formatNumber(v / 10 ** e, null, tex, en),
            sup = String(e)
                .replace(/-/g, '⁻')
                .replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
        return tex ? `${m}\\cdot 10^{${e}}` : `${m} · 10${sup}`;
    }
    // By default three significant digits, without the zeros at the end of the decimals.
    if (digits === null) {
        const a = Math.abs(v),
            d = a === 0 ? 0 : Math.max(0, 2 - Math.floor(Math.log10(a)));
        s = v.toFixed(Math.min(d, 6));
        if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    } else s = v.toFixed(digits);
    if (s.startsWith('-0') && Number(s) === 0) s = s.slice(1);
    let [int, dec] = s.split('.');
    const neg = int.startsWith('-');
    if (neg) int = int.slice(1);
    if (int.length > 4) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, en ? (tex ? '{,}' : ',') : tex ? '\\,' : ' ');
    return (neg ? (tex ? '-' : '−') : '') + int + (dec ? (en ? '.' : tex ? '{,}' : ',') + dec : '');
}
/** The text with its placeholders filled: {{nome}} or {{nome|decimali}}; names of the planet as they are. */
export function fill(body, values, text = {}, en = inglese) {
    let missing = null;
    const out = String(body)
        .split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g)
        .map((part, k) =>
            part.replace(/\{\{\s*([A-Za-z_]\w*)(?:\|(\d))?\s*\}\}/g, (_, name, d) => {
                if (name in text && typeof text[name] === 'string') return text[name];
                if (typeof values[name] !== 'number') {
                    missing ||= name;
                    return '?';
                }
                return formatNumber(values[name], d === undefined ? null : Number(d), k % 2 === 1, en);
            })
        )
        .join('');
    if (missing) throw Error(`Segnaposto sconosciuto «${missing}»`);
    // A colony whose name begins with «Colonia» is not called «la colonia Colonia …» (1.105.0).
    const colony = typeof text.colonia === 'string' && /^Colonia\s/.test(text.colonia) ? text.colonia : '';
    if (!colony) return out;
    const [prima, ...dopo] = out.split(colony);
    return dopo.reduce(
        (t, x) => t.replace(en ? /\b(?:[Tt]he )?[Cc]olony $/ : /\b[Cc]olonia $/, '') + colony + x,
        prima
    );
}
/** Words of a text without its formulas, as the book counts them. */
export const wordsOf = s =>
    (
        String(s)
            .replace(/\$\$[\s\S]*?\$\$|\$[^$]+\$/g, ' ')
            .match(/[\p{L}\p{N}]+/gu) || []
    ).length;
/** Words of a module body in its exercises (the self-assessment) and in all. */
export function countWords(body) {
    const lines = String(body).split('\n');
    let all = 0,
        exercise = 0,
        block = null;
    for (const l of lines) {
        const open = l.match(/^::: (\w+)(.*)$/);
        if (open) {
            block = open[1] === 'figura' ? 'spec' : open[1];
            const w = wordsOf(open[1] === 'figura' ? '' : open[2].replace(/\[(base|medio|avanzato)\]/, ''));
            all += w;
            if (block === 'esercizio') exercise += w;
            continue;
        }
        if (/^:::\s*$/.test(l)) {
            block = null;
            continue;
        }
        if (block === 'spec') {
            if (l.trim() === '---') block = 'didascalia';
            continue;
        }
        if (/^>>> soluzione/.test(l)) continue;
        const w = wordsOf(
            l
                .replace(/\{#[\w-]+\}/g, '')
                .replace(/^#{2,3} /, '')
                .replace(/^!\[(.*)\]\(.*\)\s*$/, '$1')
        );
        all += w;
        if (block === 'esercizio') exercise += w;
    }
    return { all, exercise };
}
/** The module of a file, checked: its fields, its calculations with the numbers of the planet and its text. */
export function readModule(source, vars) {
    const { meta, calc, body } = splitModule(source),
        t = TYPES[meta.tipo];
    for (const k of ['id', 'titolo', 'tipo', 'livello', 'minuti', 'luogo', 'concetti', 'fonti'])
        if (!meta[k]) throw Error(`Campo «${k}» mancante`);
    if (!/^m\d{2}$/.test(meta.id)) throw Error(`Identificativo non valido «${meta.id}»`);
    if (!t) throw Error(`Tipo sconosciuto «${meta.tipo}»`);
    if (!LEVELS[meta.livello]) throw Error(`Livello sconosciuto «${meta.livello}»`);
    const places = meta.luogo
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    for (const p of places)
        if (!/^(sito|raro|minore):[a-z-]+$|^(colonia|villaggio|base)$/.test(p)) throw Error(`Luogo non valido «${p}»`);
    const values = calculate(calc, vars.num),
        text = fill(body, values, vars.text),
        words = countWords(text);
    // Title, subtitle and sources may name the planet or use its numbers, like the text.
    const own = s => fill(s, values, vars.text);
    return {
        id: meta.id,
        title: own(meta.titolo),
        type: meta.tipo,
        family: t.family,
        level: meta.livello,
        minutes: Number(meta.minuti),
        places,
        concepts: meta.concetti
            .split(';')
            .map(s => s.trim())
            .filter(Boolean),
        sources: own(meta.fonti)
            .split(';')
            .map(s => s.trim())
            .filter(Boolean),
        subtitle: own(meta.sottotitolo || ''),
        calc,
        values,
        text,
        words: words.all,
        exercise: words.exercise
    };
}
/** The source of a module as the reader shows it: placeholders filled and the line of the kind, level and time on
 * top, in the front matter of the book. */
export function moduleChapter(source, vars, info = {}) {
    const m = readModule(source, vars),
        t = TYPES[m.type];
    const head = [
        '---',
        `titolo: ${m.title}`,
        `volume: ${FAMILIES[t.family]} · ${t.name} · ${LEVELS[m.level]}${info.place ? ' · ' + info.place : ''}`,
        m.subtitle ? `sottotitolo: ${m.subtitle}` : '',
        `fonte: ${m.sources.join('; ')}`,
        '---'
    ].filter(Boolean);
    return head.join('\n') + '\n' + m.text;
}

/** The places of the zone of surface `s` where its modules stand: for each module, in order, the first kind of its
 * list that has a free place, and of that kind the place nearest to the base; a module whose kinds are all taken
 * stands at the base. Returns { [id]: { type, index, name } }, type 'site', 'rare', 'find', 'settlement' or 'base'. */
export function anchorModules(s, modules) {
    const used = new Set(),
        out = {},
        base = s.pad ? [s.pad.x, s.pad.z] : [0, 0];
    const lists = { sito: ['site', s.sites || []], raro: ['rare', s.rares || []], minore: ['find', s.finds || []] };
    const dist = (x, z) => Math.hypot(x - base[0], z - base[1]);
    for (const m of modules) {
        let hit = null;
        for (const want of m.places) {
            if (want === 'base') {
                hit = { type: 'base', index: 0, name: 'Base delle stazioni' };
                break;
            }
            if (want === 'colonia' || want === 'villaggio') {
                const k = (s.settlements || []).findIndex((t, j) => t.kind === want && !used.has('settlement:' + j));
                if (k >= 0) {
                    hit = { type: 'settlement', index: k, name: s.settlements[k].name };
                    break;
                }
                continue;
            }
            const [prefix, kind] = want.split(':'),
                [type, list] = lists[prefix];
            let best = -1,
                d0 = Infinity;
            list.forEach((x, k) => {
                if (x.kind !== kind || used.has(type + ':' + k)) return;
                const d = dist(x.x, x.z);
                if (d < d0) {
                    d0 = d;
                    best = k;
                }
            });
            if (best >= 0) {
                hit = { type, index: best, name: list[best].name };
                break;
            }
        }
        hit ||= { type: 'base', index: 0, name: 'Base delle stazioni' };
        if (hit.type !== 'base') used.add(hit.type + ':' + hit.index);
        out[m.id] = hit;
    }
    return out;
}
