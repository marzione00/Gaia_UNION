/** Programmi dimostrati corretti (3.11.0): dalla proprietà finale si risale riga per riga fino a ciò che deve valere
 * all'inizio. I programmi sono righe del piccolo Python: assegnazioni, if ed else, un while con la sua proprietà. */
import { conto, uguali as stesso } from '../algoritmi/valori.js';
import { leggiEspressione, leggiProgramma } from '../algoritmi/leggi.js';

const FORZA = {
    scelta: 0,
    or: 1,
    and: 2,
    not: 3,
    confronto: 4,
    '+': 5,
    '-': 5,
    '*': 6,
    '//': 6,
    '%': 6,
    meno: 7,
    '**': 8
};
const forza = e => (e.op === 'conto' ? FORZA[e.segno] : (FORZA[e.op] ?? 9));
/** L'espressione come testo, con le parentesi dove servono. */
export function scriviEspressione(e) {
    const con = (x, minimo) => (forza(x) < minimo ? `(${scriviEspressione(x)})` : scriviEspressione(x));
    switch (e.op) {
        case 'valore':
            return e.v === true ? 'vero' : e.v === false ? 'falso' : String(e.v);
        case 'nome':
            return e.nome;
        case 'meno':
            return `-${con(e.a, 7)}`;
        case 'conto':
            return `${con(e.a, FORZA[e.segno])} ${e.segno} ${con(e.b, FORZA[e.segno] + 1)}`;
        case 'confronto':
            return e.v.map((x, k) => `${k ? ` ${e.segni[k - 1]} ` : ''}${con(x, 5)}`).join('');
        case 'not':
            return `not ${con(e.a, 4)}`;
        case 'and':
        case 'or':
            return `${con(e.a, FORZA[e.op])} ${e.op} ${con(e.b, FORZA[e.op])}`;
    }
    throw new Error('questa espressione non si può usare in una prova');
}
/** Mette `con` al posto del nome x. */
export function alPostoDi(e, x, con) {
    if (e.op === 'nome') return e.nome === x ? con : e;
    if (e.op === 'valore') return e;
    const via = { ...e };
    for (const k of ['a', 'b']) if (via[k]) via[k] = alPostoDi(via[k], x, con);
    if (e.op === 'confronto') via.v = e.v.map(y => alPostoDi(y, x, con));
    return via;
}
const numero = v => ({ op: 'valore', v: BigInt(v) }),
    CONFRONTA = {
        '==': (a, b) => stesso(a, b),
        '!=': (a, b) => !stesso(a, b),
        '<': (a, b) => a < b,
        '<=': (a, b) => a <= b,
        '>': (a, b) => a > b,
        '>=': (a, b) => a >= b
    };
/** Il valore dell'espressione con i valori dati ai nomi. */
export function calcola(e, valori) {
    switch (e.op) {
        case 'valore':
            return e.v;
        case 'nome':
            if (!(e.nome in valori)) throw new Error(`manca il valore di ${e.nome}`);
            return valori[e.nome];
        case 'meno':
            return -calcola(e.a, valori);
        case 'conto':
            return conto(e.segno, calcola(e.a, valori), calcola(e.b, valori));
        case 'confronto': {
            const v = e.v.map(x => calcola(x, valori));
            return e.segni.every((s, k) => CONFRONTA[s](v[k], v[k + 1]));
        }
        case 'not':
            return !calcola(e.a, valori);
        case 'and':
            return calcola(e.a, valori) && calcola(e.b, valori);
        case 'or':
            return calcola(e.a, valori) || calcola(e.b, valori);
    }
    throw new Error('questa espressione non si può usare in una prova');
}
const VERO = { op: 'valore', v: true },
    FALSO = { op: 'valore', v: false },
    ROVESCIO = { '==': '!=', '!=': '==', '<': '>=', '>=': '<', '>': '<=', '<=': '>' };
const e2 = (a, b) =>
        a.v === false || b.v === false ? FALSO : a.v === true ? b : b.v === true ? a : { op: 'and', a, b },
    o2 = (a, b) => (a.v === true || b.v === true ? VERO : a.v === false ? b : b.v === false ? a : { op: 'or', a, b }),
    non = a =>
        a.op === 'valore'
            ? a.v
                ? FALSO
                : VERO
            : a.op === 'confronto' && a.segni.length === 1
              ? { ...a, segni: [ROVESCIO[a.segni[0]]] }
              : { op: 'not', a };
/** Un'espressione come somma di prodotti: ogni voce è un prodotto di pezzi con il suo numero davanti. */
function somma(e) {
    const via = new Map(),
        metti = (pezzi, k) => {
            const nome = pezzi.map(scriviEspressione).sort().join(' * '),
                c = via.get(nome);
            via.set(nome, { pezzi: c?.pezzi ?? pezzi, k: (c?.k ?? 0n) + k });
        };
    if (e.op === 'valore' && typeof e.v === 'bigint') metti([], e.v);
    else if (e.op === 'meno') for (const { pezzi, k } of somma(e.a)) metti(pezzi, -k);
    else if (e.op === 'conto' && '+-'.includes(e.segno)) {
        for (const { pezzi, k } of somma(e.a)) metti(pezzi, k);
        for (const { pezzi, k } of somma(e.b)) metti(pezzi, e.segno === '-' ? -k : k);
    } else if (e.op === 'conto' && e.segno === '*')
        for (const a of somma(e.a)) for (const b of somma(e.b)) metti([...a.pezzi, ...b.pezzi], a.k * b.k);
    else metti([e.op === 'conto' ? { ...e, a: riordina(e.a), b: riordina(e.b) } : e], 1n);
    return [...via.values()].filter(x => x.k);
}
/** Svolge prodotti e somme e raccoglie i termini uguali: `x + 1 - 1` diventa `x`, un confronto fra uguali diventa vero. */
export function riordina(e) {
    if (e.op === 'confronto') {
        const v = e.v.map(riordina),
            pari = v.length === 2 && scriviEspressione(v[0]) === scriviEspressione(v[1]);
        return pari ? (['==', '<=', '>='].includes(e.segni[0]) ? VERO : FALSO) : { ...e, v };
    }
    if (e.op === 'and' || e.op === 'or') {
        const [a, b] = [riordina(e.a), riordina(e.b)];
        if (scriviEspressione(a) === scriviEspressione(b)) return a;
        return e.op === 'and' ? e2(a, b) : o2(a, b);
    }
    if (e.op === 'not') return non(riordina(e.a));
    if (!['conto', 'meno'].includes(e.op)) return e;
    const conto2 = (segno, a, b) => ({ op: 'conto', segno, a, b }),
        voci = somma(e),
        // i numeri soli in fondo, e se si può un termine positivo per primo
        fila = [...voci.filter(x => x.pezzi.length), ...voci.filter(x => !x.pezzi.length)],
        primo = fila.findIndex(x => x.k > 0n);
    if (!fila.length) return numero(0);
    if (primo > 0) fila.unshift(...fila.splice(primo, 1));
    return fila.reduce((via, { pezzi, k }) => {
        const m = k < 0n ? -k : k,
            fattori = m === 1n && pezzi.length ? pezzi : [numero(m), ...pezzi],
            pezzo = fattori.reduce((a, b) => conto2('*', a, b));
        if (!via) return k < 0n ? { op: 'meno', a: pezzo } : pezzo;
        return conto2(k < 0n ? '-' : '+', via, pezzo);
    }, null);
}

/** L'ultima riga di un'istruzione, compreso ciò che contiene. */
const ultimaRiga = s => Math.max(s.riga, ...[...(s.corpo ?? []), ...(s.altrimenti ?? [])].map(ultimaRiga));

/** Risale il programma dalla proprietà finale. Restituisce una nota per ogni riga (che cosa deve valere prima di eseguirla),
 * la condizione iniziale e, se c'è un ciclo, gli obblighi `prima → dopo` da controllare e la riga in cui il giro finisce. */
export function risaliProgramma(codice, fine, invariante = null) {
    const note = {},
        obblighi = [],
        giri = [],
        promessa = invariante && leggiEspressione(invariante);
    const blocco = (B, dopo) => B.toReversed().reduce((d, s) => (note[s.riga] = riga(s, d)), dopo);
    function riga(s, dopo) {
        if (s.fa === 'assegna' && s.a.op === 'nome') return riordina(alPostoDi(dopo, s.a.nome, s.e));
        if (s.fa === 'aggiorna' && s.a.op === 'nome')
            return riordina(alPostoDi(dopo, s.a.nome, { op: 'conto', segno: s.segno, a: s.a, b: s.e }));
        if (s.fa === 'nulla') return dopo;
        if (s.fa === 'sceglie')
            return riordina(o2(e2(s.se, blocco(s.corpo, dopo)), e2(non(s.se), blocco(s.altrimenti, dopo))));
        if (s.fa === 'finche') {
            if (!promessa) throw new Error('per un ciclo serve una proprietà che resta vera');
            const giro = blocco(s.corpo, promessa);
            giri.push(ultimaRiga(s));
            obblighi.push(
                { nome: 'giro', prima: e2(promessa, s.se), dopo: giro },
                { nome: 'uscita', prima: e2(promessa, non(s.se)), dopo }
            );
            return promessa;
        }
        throw new Error(`riga ${s.riga}: una prova accetta assegnazioni, if e while`);
    }
    const inizio = blocco(leggiProgramma([].concat(codice).join('\n')), leggiEspressione(fine));
    return { note, inizio, obblighi, giri, promessa };
}
/** I nomi che compaiono in un'espressione. */
export function nomiIn(e, via = new Set()) {
    if (e.op === 'nome') via.add(e.nome);
    for (const x of [e.a, e.b, ...(e.op === 'confronto' ? e.v : [])]) if (x) nomiIn(x, via);
    return via;
}
/** Cerca valori interi fra −raggio e raggio per cui la prima proprietà vale e la seconda no; null se non ne trova. */
export function controesempio(prima, dopo, raggio = 6) {
    const nomi = [...new Set([...nomiIn(prima), ...nomiIn(dopo)])],
        lato = 2 * raggio + 1;
    for (let m = 0; m < lato ** nomi.length; m++) {
        const valori = {};
        let r = m;
        for (const n of nomi) {
            const v = r % lato;
            // prima i valori vicini a zero: 0, 1, −1, 2, −2
            valori[n] = BigInt(v % 2 ? (v + 1) / 2 : -v / 2);
            r = Math.floor(r / lato);
        }
        try {
            if (calcola(prima, valori) && !calcola(dopo, valori)) return valori;
        } catch {
            // un conto impossibile, come una divisione per zero, non dice nulla su questi valori
        }
    }
    return null;
}
