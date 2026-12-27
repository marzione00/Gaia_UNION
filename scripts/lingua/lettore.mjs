/** Legge i testi di un file JavaScript senza dipendenze (3.0.0): trova le stringhe e i modelli fra accenti gravi, anche
 * annidati, saltando commenti ed espressioni regolari, e li riscrive tradotti lasciando il resto com'è.
 * La chiave di un modello mette un numero al posto di ogni espressione: `Tappa ${k + 1} di ${n}` è «Tappa {0} di {1}». */
import { onOneLine } from '../../src/ui/html.js';

const PAROLA = /[\p{L}\p{N}_$]/u;
const PRIMA_DI_REGEX = new Set([
    'return',
    'typeof',
    'case',
    'in',
    'of',
    'delete',
    'void',
    'throw',
    'new',
    'else',
    'do',
    'await',
    'yield',
    'instanceof'
]);
const FUGHE = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' };
const suUnaRiga = parti => onOneLine(parti.join('\0')).split('\0');
/** Il valore di un testo scritto con le barre inverse. */
export function valore(grezzo) {
    return grezzo.replace(
        /\\(?:u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2})|(\r\n|[\s\S]))/g,
        (_, a, b, c, d) =>
            a || b || c
                ? String.fromCodePoint(parseInt(a || b || c, 16))
                : d === '\n' || d === '\r\n'
                  ? ''
                  : (FUGHE[d] ?? d)
    );
}
/** Divide il codice in pezzi: { tipo: 'codice' | 'stringa' | 'modello', da, a, … }. Un modello porta le proprie parti
 * di testo e, per ogni espressione, i pezzi che contiene. */
export function pezzi(s, da = 0, chiusa = null) {
    const out = [];
    let i = da,
        inizio = da,
        ultimo = '',
        parola = '',
        profondita = 0;
    const pila = [];
    const codice = fine => {
        if (fine > inizio) out.push({ tipo: 'codice', da: inizio, a: fine });
    };
    const segna = (c, p = '') => {
        ultimo = c;
        parola = p;
    };
    while (i < s.length) {
        const c = s[i];
        if (c === '/' && s[i + 1] === '/') {
            while (i < s.length && s[i] !== '\n') i++;
            continue;
        }
        if (c === '/' && s[i + 1] === '*') {
            i = s.indexOf('*/', i + 2) + 2;
            if (i < 2) throw Error('Commento aperto');
            continue;
        }
        if (/\s/.test(c)) {
            i++;
            continue;
        }
        if (c === "'" || c === '"') {
            let j = i + 1;
            while (s[j] !== c) {
                if (s[j] === '\\') j++;
                if (j >= s.length || (s[j] === '\n' && s[j - 1] !== '\\')) throw Error('Stringa aperta a ' + i);
                j++;
            }
            codice(i);
            out.push({ tipo: 'stringa', da: i, a: j + 1, testo: valore(s.slice(i + 1, j)) });
            i = inizio = j + 1;
            segna('x');
            continue;
        }
        if (c === '`') {
            const parti = [],
                espressioni = [];
            let j = i + 1,
                p = j;
            while (s[j] !== '`') {
                if (j >= s.length) throw Error('Modello aperto a ' + i);
                if (s[j] === '\\') {
                    j += 2;
                    continue;
                }
                if (s[j] === '$' && s[j + 1] === '{') {
                    parti.push(s.slice(p, j));
                    const e = pezzi(s, j + 2, '}');
                    espressioni.push({ da: j + 2, a: e.fine, pezzi: e.pezzi });
                    j = p = e.fine + 1;
                    continue;
                }
                j++;
            }
            parti.push(s.slice(p, j));
            codice(i);
            // La marcatura su più righe vale come se fosse su una sola (src/ui/html.js).
            const testi = s.slice(i - 4, i) === 'html' ? suUnaRiga(parti.map(valore)) : parti.map(valore);
            out.push({ tipo: 'modello', da: i, a: j + 1, parti: testi, espressioni });
            i = inizio = j + 1;
            segna('x');
            continue;
        }
        if (c === '/') {
            // Divisione dopo un valore, espressione regolare altrove. Dopo «)» decide la parola prima della parentesi.
            const regex =
                ultimo === 'r' ||
                !ultimo ||
                '(,=:[!&|?{};+-*%~^<>'.includes(ultimo) ||
                (ultimo === 'p' && PRIMA_DI_REGEX.has(parola));
            if (regex) {
                let j = i + 1,
                    classe = false;
                while (s[j] !== '/' || classe) {
                    if (s[j] === '\\') j++;
                    else if (s[j] === '[') classe = true;
                    else if (s[j] === ']') classe = false;
                    else if (s[j] === '\n' || j >= s.length) throw Error('Espressione regolare aperta a ' + i);
                    j++;
                }
                j++;
                while (/[a-z]/i.test(s[j] || '')) j++;
                i = j;
                segna('x');
                continue;
            }
            i++;
            segna('/');
            ultimo = '*';
            continue;
        }
        if (PAROLA.test(c)) {
            let j = i;
            while (j < s.length && PAROLA.test(s[j])) j++;
            segna('p', s.slice(i, j));
            i = j;
            continue;
        }
        if (c === '(') {
            pila.push(parola && ultimo === 'p' ? parola : '');
            segna('(');
            i++;
            continue;
        }
        if (c === ')') {
            const p = pila.pop();
            segna(['if', 'while', 'for', 'with'].includes(p) ? 'r' : ')');
            i++;
            continue;
        }
        if (c === '{') {
            profondita++;
            segna('{');
            i++;
            continue;
        }
        if (c === '}') {
            if (chiusa === '}' && !profondita) {
                codice(i);
                return { pezzi: out, fine: i };
            }
            profondita--;
            segna('}');
            i++;
            continue;
        }
        // Dopo un valore «++» e «--» lasciano un valore, quindi la barra che segue divide.
        if ((c === '+' || c === '-') && s[i + 1] === c) {
            if (!'px)]'.includes(ultimo) || !ultimo) segna(c);
            i += 2;
            continue;
        }
        segna(c);
        i++;
    }
    if (chiusa) throw Error('Espressione aperta');
    codice(s.length);
    return { pezzi: out, fine: s.length };
}
export const chiaveModello = p => p.parti.map((t, k) => t + (k < p.espressioni.length ? `{${k}}` : '')).join('');
/** Visita ogni testo, nell'ordine del codice, anche dentro le espressioni dei modelli. */
export function visita(lista, f, dentro = false) {
    for (const p of lista) {
        if (p.tipo === 'stringa') f(p.testo, p, dentro);
        else if (p.tipo === 'modello') {
            f(chiaveModello(p), p, dentro);
            for (const e of p.espressioni) visita(e.pezzi, f, true);
        }
    }
}
/** La prima voce di una coppia dentro `conti([…])`, cioè il nome di un numero mostrato da un laboratorio. */
function voceDiConto(s, da) {
    const inizio = s.lastIndexOf('conti([', da);
    if (inizio < 0 || !/\[$/.test(s.slice(inizio, da).trimEnd())) return false;
    let aperte = 0;
    for (const c of s.slice(inizio + 'conti('.length, da)) aperte += (c === '[') - (c === ']');
    return aperte === 2;
}
/** Una parola sola in minuscolo può essere un testo («stazione», «stazioni») o il nome di una cosa del programma. È un
 * testo quando sta dentro un modello, accanto a un «+», in un ramo di «? :» o nel campo che porta un nome da mostrare, e
 * nessuno la confronta o la usa come indice. */
export function parolaMostrata(s, p, dentro) {
    if (p.tipo !== 'stringa' || !/^[a-zà-ÿ’' ]{2,}$/.test(p.testo)) return false;
    const prima = s.slice(Math.max(0, p.da - 90), p.da).trimEnd(),
        dopo = s.slice(p.a, p.a + 8).trimStart();
    // il nome di un cursore, di un bottone, di una casella
    if (/\b(corsa|pulsante|casella|scelta)\($/.test(prima)) return true;
    // la voce di un conto, la scritta di un disegno, un nome in un elenco di nomi, il ripiego di un elenco vuoto
    if (
        voceDiConto(s, p.da) ||
        /\bsv\(\s*'text',\s*\{[^{}]*\},$/.test(s.slice(Math.max(0, p.da - 240), p.da).trimEnd())
    )
        return true;
    if (/\bnomi\s*:[^:;{}]*\[[^\]]*$/.test(prima) || /\.join\([^()]*\)\s*(\|\||:)$/.test(prima)) return true;
    if (/([=!]=|\bcase|\bin|\[|\(|,|\{)$/.test(prima) || /^([=!]=|in\b)/.test(dopo)) return false;
    if (dentro || /\+$/.test(prima) || /^\+/.test(dopo) || /\?$/.test(prima)) return true;
    return (
        /\?[^{};?]*:$/.test(prima) ||
        /\b(name|label|nome|title|titolo|electron|shape|era|verb|word|unit)\s*:$/.test(prima)
    );
}
const inStringa = t =>
    "'" +
    t
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r')
        .replace(/\0/g, '\\0')
        .replace(/\u2028/g, '\\u2028') +
    "'";
const inModello = t => t.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
/** Riscrive il codice: `traduci(chiave, pezzo)` dà il testo nuovo oppure null per lasciarlo com'è. */
export function riscrivi(s, traduci, lista = pezzi(s).pezzi, dentro = false) {
    return lista
        .map(p => {
            if (p.tipo === 'codice') return s.slice(p.da, p.a);
            if (p.tipo === 'stringa') {
                const t = traduci(p.testo, p, dentro);
                return t === null || t === undefined ? s.slice(p.da, p.a) : inStringa(t);
            }
            const t = traduci(chiaveModello(p), p, dentro),
                espr = p.espressioni.map(e => riscrivi(s, traduci, e.pezzi, true));
            if (t === null || t === undefined) {
                let k = 0,
                    out = '',
                    at = p.da;
                for (const e of p.espressioni) {
                    out += s.slice(at, e.da) + espr[k++];
                    at = e.a;
                }
                return out + s.slice(at, p.a);
            }
            return (
                '`' +
                t
                    .split(/(\{\d+\})/)
                    .map(q => {
                        const m = /^\{(\d+)\}$/.exec(q);
                        if (!m) return inModello(q);
                        if (!(m[1] in espr)) throw Error('Segnaposto sconosciuto in: ' + t);
                        return '${' + espr[m[1]] + '}';
                    })
                    .join('') +
                '`'
            );
        })
        .join('');
}
