/** Lambda calcolo (3.11.0): termini scritti come `\x. x y`, un passo di riduzione alla volta con diverse strategie, nomi
 * legati che si rinominano quando serve, numeri e scelte fatti di sole funzioni. Un termine è `{ x }` per un nome,
 * `{ x, corpo }` per una funzione, `{ f, a }` per una funzione applicata a un argomento. */

export const eNome = t => !('corpo' in t) && !('f' in t);
export const eFunzione = t => 'corpo' in t;
const PASSI = /\s*([\\λ.()]|[a-zA-Z][\w'′]*|\d+)/y;

/** Le abbreviazioni note: parole maiuscole che il lettore sostituisce con il loro termine. */
export const NOTI = {
    I: '\\x. x',
    K: '\\x y. x',
    S: '\\x y z. x z (y z)',
    VERO: '\\a b. a',
    FALSO: '\\a b. b',
    NON: '\\p. p FALSO VERO',
    E: '\\p q. p q FALSO',
    O: '\\p q. p VERO q',
    ZERO: '\\f x. x',
    SUCC: '\\n f x. f (n f x)',
    PIU: '\\m n f x. m f (n f x)',
    PER: '\\m n f. m (n f)',
    ALLA: '\\m n. n m',
    EZERO: '\\n. n (\\z. FALSO) VERO',
    COPPIA: '\\a b s. s a b',
    PRIMO: '\\p. p VERO',
    SECONDO: '\\p. p FALSO',
    OMEGA: '(\\x. x x) (\\x. x x)',
    Y: '\\f. (\\x. f (x x)) (\\x. f (x x))'
};
/** Le stesse abbreviazioni con il nome inglese. */
const INGLESI = {
    TRUE: 'VERO',
    FALSE: 'FALSO',
    NOT: 'NON',
    AND: 'E',
    OR: 'O',
    PLUS: 'PIU',
    TIMES: 'PER',
    POWER: 'ALLA',
    ISZERO: 'EZERO',
    PAIR: 'COPPIA',
    FIRST: 'PRIMO',
    SECOND: 'SECONDO'
};
/** Il testo di un'abbreviazione, in una delle due lingue; vuoto se la parola è un nome qualunque. */
export const abbreviazione = x => NOTI[x] ?? NOTI[INGLESI[x]];
/** Il numero n di Church: la funzione che ripete n volte quella ricevuta. */
export function numerale(n) {
    let corpo = { x: 'x' };
    for (let k = 0; k < n; k++) corpo = { f: { x: 'f' }, a: corpo };
    return { x: 'f', corpo: { x: 'x', corpo } };
}
/** Quale numero di Church è un termine in forma normale, o null. */
export function numeroDi(t) {
    if (!eFunzione(t) || !eFunzione(t.corpo) || t.x === t.corpo.x) return null;
    const { x: f, corpo } = t;
    let n = 0,
        dentro = corpo.corpo;
    while ('f' in dentro && eNome(dentro.f) && dentro.f.x === f) {
        n++;
        dentro = dentro.a;
    }
    return eNome(dentro) && dentro.x === corpo.x ? n : null;
}

/** Legge un termine: `\x y. t` vale `\x. \y. t`, le applicazioni si raggruppano a sinistra, i numeri e le abbreviazioni si
 * sostituiscono, a meno che una funzione più esterna usi lo stesso nome. */
export function leggiTermine(testo, noti = abbreviazione) {
    const s = [];
    PASSI.lastIndex = 0;
    while (PASSI.lastIndex < testo.trimEnd().length) {
        const da = PASSI.lastIndex,
            m = PASSI.exec(testo);
        if (!m) throw new Error(`simbolo inatteso: ${testo.slice(da).trim()[0]}`);
        s.push(m[1]);
    }
    let k = 0;
    const ultimo = () => k >= s.length || s[k] === ')';
    function termine(legati) {
        if (s[k] === '\\' || s[k] === 'λ') {
            k++;
            const nomi = [];
            while (/^[a-zA-Z]/.test(s[k] ?? '')) nomi.push(s[k++]);
            if (!nomi.length) throw new Error('dopo λ serve un nome');
            if (s[k++] !== '.') throw new Error('dopo i nomi serve un punto');
            return nomi.reduceRight((corpo, x) => ({ x, corpo }), termine([...legati, ...nomi]));
        }
        let t = semplice(legati);
        while (!ultimo()) t = { f: t, a: semplice(legati) };
        return t;
    }
    function semplice(legati) {
        const x = s[k];
        if (x === undefined || x === ')') throw new Error('il termine finisce troppo presto');
        if (x === '\\' || x === 'λ') return termine(legati);
        k++;
        if (x === '(') {
            const t = termine(legati);
            if (s[k++] !== ')') throw new Error('manca una parentesi chiusa');
            return t;
        }
        if (x === '.') throw new Error('punto fuori posto');
        if (/^\d/.test(x)) return numerale(Number(x));
        return noti(x) && !legati.includes(x) ? leggiTermine(noti(x), noti) : { x };
    }
    const t = termine([]);
    if (k < s.length) throw new Error(`di troppo: ${s[k]}`);
    return t;
}
/** Il termine come testo, con le sole parentesi necessarie. */
export function scriviTermine(t) {
    if (eNome(t)) return t.x;
    if (eFunzione(t)) {
        const nomi = [];
        for (; eFunzione(t); t = t.corpo) nomi.push(t.x);
        return `λ${nomi.join(' ')}. ${scriviTermine(t)}`;
    }
    const f = scriviTermine(t.f),
        a = scriviTermine(t.a);
    return `${eFunzione(t.f) ? `(${f})` : f} ${eNome(t.a) ? a : `(${a})`}`;
}
/** Quanti nodi ha l'albero del termine. */
export const grandezza = t =>
    eNome(t) ? 1 : eFunzione(t) ? 1 + grandezza(t.corpo) : 1 + grandezza(t.f) + grandezza(t.a);

/** I nomi liberi di un termine: quelli che nessuna funzione del termine introduce. */
export function liberi(t) {
    if (eNome(t)) return new Set([t.x]);
    if (eFunzione(t)) {
        const v = liberi(t.corpo);
        v.delete(t.x);
        return v;
    }
    return new Set([...liberi(t.f), ...liberi(t.a)]);
}
/** Un nome nuovo, vicino a quello di partenza: x, x', x''. */
function nuovo(x, vietati) {
    let y = x + '′';
    while (vietati.has(y)) y += '′';
    return y;
}
/** Mette `a` al posto delle x libere di t. Un nome legato che catturerebbe un nome libero di `a` cambia. */
export function sostituisci(t, x, a) {
    if (eNome(t)) return t.x === x ? a : t;
    if (!eFunzione(t)) return { f: sostituisci(t.f, x, a), a: sostituisci(t.a, x, a) };
    if (t.x === x || !liberi(t.corpo).has(x)) return t;
    const daEvitare = liberi(a);
    if (!daEvitare.has(t.x)) return { x: t.x, corpo: sostituisci(t.corpo, x, a) };
    const y = nuovo(t.x, new Set([...daEvitare, ...liberi(t.corpo)]));
    return { x: y, corpo: sostituisci(sostituisci(t.corpo, t.x, { x: y }), x, a) };
}
const eRiducibile = t => 'f' in t && eFunzione(t.f);
/** Dove agire: la strada, fatta di lettere f, a, c, fino all'applicazione da ridurre, o null. `fuori` prende la più esterna a
 * sinistra; `dentro` riduce prima gli argomenti; `valore` fa lo stesso ma si ferma davanti alle funzioni. */
export function dove(t, strategia = 'fuori') {
    if (eNome(t)) return null;
    if (eFunzione(t)) {
        const c = strategia === 'valore' ? null : dove(t.corpo, strategia);
        return c === null ? null : 'c' + c;
    }
    if (strategia === 'fuori' && eRiducibile(t)) return '';
    for (const ramo of ['f', 'a']) {
        const c = dove(t[ramo], strategia);
        if (c !== null) return ramo + c;
    }
    return eRiducibile(t) ? '' : null;
}
/** Il termine dopo la riduzione dell'applicazione che sta in fondo alla strada. */
export function riduciIn(t, strada) {
    if (!strada) return sostituisci(t.f.corpo, t.f.x, t.a);
    const [r, ...resto] = strada,
        via = resto.join('');
    if (r === 'c') return { x: t.x, corpo: riduciIn(t.corpo, via) };
    return r === 'f' ? { f: riduciIn(t.f, via), a: t.a } : { f: t.f, a: riduciIn(t.a, via) };
}
/** Tutti i passi fino alla forma normale, o fino a `massimo`; ognuno porta la strada della prossima riduzione. */
export function riduci(t, { strategia = 'fuori', massimo = 60, largo = 400 } = {}) {
    const passi = [];
    for (;;) {
        const strada = dove(t, strategia);
        passi.push({ t, strada });
        if (strada === null) return { passi, finito: true };
        if (passi.length > massimo || grandezza(t) > largo) return { passi, finito: false };
        t = riduciIn(t, strada);
    }
}
/** Lo stesso termine con i nomi legati numerati dall'esterno: due termini che cambiano solo i nomi diventano uguali. */
export function senzaNomi(t, legati = []) {
    if (eNome(t)) return legati.includes(t.x) ? String(legati.indexOf(t.x)) : t.x;
    if (eFunzione(t)) return `λ${senzaNomi(t.corpo, [t.x, ...legati])}`;
    return `(${senzaNomi(t.f, legati)} ${senzaNomi(t.a, legati)})`;
}
