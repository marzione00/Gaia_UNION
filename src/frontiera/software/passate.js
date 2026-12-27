/** Le passate che migliorano un tratto di codice senza salti (3.12.0), e la distribuzione dei nomi fra i registri. Ogni passata
 * riceve righe con una sola operazione e ne restituisce altre che danno gli stessi risultati. */
import { opera } from './compila.js';

const numero = p => p.v !== undefined,
    uguale = (a, b) => a.n === b.n && a.v === b.v,
    usa = r => [r.a, r.b].filter(p => p?.n !== undefined).map(p => p.n);

/** Calcola subito le operazioni fra due numeri già scritti. Una divisione per zero resta dov'è. */
function piega(righe) {
    return righe.map(r => {
        if (!r.segno || !numero(r.a) || !numero(r.b)) return r;
        if (['/', '//', '%'].includes(r.segno) && r.b.v === 0) return r;
        return { d: r.d, segno: null, a: { v: opera(r.segno, r.a.v, r.b.v) } };
    });
}
/** Sostituisce un nome con ciò che vale: un numero, oppure il nome da cui è stato copiato, finché nessuno dei due cambia. */
function propaga(righe) {
    const vale = new Map(),
        di = p => (p?.n !== undefined && vale.has(p.n) ? vale.get(p.n) : p);
    return righe.map(r => {
        const nuova = r.segno ? { ...r, a: di(r.a), b: di(r.b) } : { ...r, a: di(r.a) };
        vale.delete(r.d);
        for (const [n, p] of vale) if (p.n === r.d) vale.delete(n);
        if (!nuova.segno && nuova.a.n !== r.d) vale.set(r.d, nuova.a);
        return nuova;
    });
}
/** Le uguaglianze dell'algebra: x + 0, x * 1, x * 0, x - x, e il raddoppio come somma. */
function semplifica(righe) {
    const e = (p, v) => numero(p) && p.v === v;
    return righe.map(r => {
        const copia = a => ({ d: r.d, segno: null, a });
        if (r.segno === '+') return e(r.b, 0) ? copia(r.a) : e(r.a, 0) ? copia(r.b) : r;
        if (r.segno === '-') return e(r.b, 0) ? copia(r.a) : uguale(r.a, r.b) ? copia({ v: 0 }) : r;
        if (r.segno === '//') return e(r.b, 1) ? copia(r.a) : r;
        if (r.segno !== '*') return r;
        if (e(r.a, 0) || e(r.b, 0)) return copia({ v: 0 });
        if (e(r.b, 1)) return copia(r.a);
        if (e(r.a, 1)) return copia(r.b);
        const altro = e(r.b, 2) ? r.a : e(r.a, 2) ? r.b : null;
        return altro ? { d: r.d, segno: '+', a: altro, b: altro } : r;
    });
}
const SCAMBIA = ['+', '*'],
    scritto = p => (numero(p) ? `#${p.v}` : p.n),
    /** Un'operazione come chiave: per somma e prodotto l'ordine è indifferente. */
    chiave = r => {
        const v = [scritto(r.a), scritto(r.b)];
        return `${r.segno} ${(SCAMBIA.includes(r.segno) ? v.sort() : v).join(' ')}`;
    };
/** Un calcolo già fatto si riprende, se da allora nessuno dei suoi ingressi è cambiato e il risultato è ancora al suo posto. */
function riprendi(righe) {
    const fatti = new Map();
    return righe.map(r => {
        const c = r.segno && chiave(r),
            gia = c && fatti.get(c),
            nuova = gia ? { d: r.d, segno: null, a: { n: gia.d } } : r;
        for (const [k, f] of fatti) if (f.d === r.d || usa(f).includes(r.d)) fatti.delete(k);
        if (c && !gia && !usa(r).includes(r.d)) fatti.set(c, r);
        return nuova;
    });
}
/** Dal fondo alla cima: una riga resta se qualcuno, dopo, legge ciò che scrive. */
function pota(righe, escono) {
    return righe.filter((_, k) => vivi(righe, escono)[k + 1].has(righe[k].d));
}
export const PASSATE = { propaga, piega, semplifica, riprendi, pota };
/** I nomi vivi prima di ogni riga e, in fondo, dopo l'ultima. */
export function vivi(righe, escono) {
    const V = [new Set(escono)];
    for (const r of righe.toReversed()) {
        const s = new Set(V[0]);
        s.delete(r.d);
        usa(r).forEach(n => s.add(n));
        V.unshift(s);
    }
    return V;
}
/** Applica una passata; `pota` va ripetuta finché toglie qualcosa. */
export function passata(nome, righe, escono) {
    let ora = PASSATE[nome](righe, escono);
    if (nome === 'pota') for (let n = -1; n !== ora.length;) [n, ora] = [ora.length, pota(ora, escono)];
    return ora;
}
/** Tutte le passate, un giro dopo l'altro, finché niente cambia. */
export function finoInFondo(righe, escono) {
    let ora = righe;
    for (let prima = ''; prima !== JSON.stringify(ora);) {
        prima = JSON.stringify(ora);
        for (const nome of Object.keys(PASSATE)) ora = passata(nome, ora, escono);
    }
    return ora;
}
/** I valori finali dei nomi, eseguendo le righe. */
export function eseguiTratto(righe, valori) {
    const v = { ...valori },
        di = p => (numero(p) ? p.v : v[p.n]);
    for (const r of righe) v[r.d] = r.segno ? opera(r.segno, di(r.a), di(r.b)) : di(r.a);
    return v;
}
export const operazioni = righe => righe.filter(r => r.segno).length;

/** Chi non può stare nello stesso registro: due nomi vivi nello stesso momento. Una riga che scrive un nome lo separa da tutti
 * quelli vivi subito dopo. */
export function interferenze(righe, escono) {
    const V = vivi(righe, escono),
        nomi = [...new Set([...V[0], ...righe.flatMap(r => [...usa(r), r.d])])],
        archi = new Set(),
        lega = (a, b) => a !== b && archi.add([a, b].sort().join(' '));
    for (const a of V[0]) for (const b of V[0]) lega(a, b);
    righe.forEach((r, k) => V[k + 1].forEach(b => lega(r.d, b)));
    return { nomi, archi: [...archi].map(x => x.split(' ')), vivi: V };
}
/** Colora il grafo con k registri: si mettono da parte i nodi con meno di k vicini, uno alla volta; quando mancano, si mette da
 * parte quello con più vicini, sperando. Poi si riprendono al contrario. `passi` racconta la strada. */
export function registri({ nomi, archi }, k) {
    const vicini = Object.fromEntries(nomi.map(n => [n, new Set()]));
    for (const [a, b] of archi) {
        vicini[a].add(b);
        vicini[b].add(a);
    }
    const resta = new Set(nomi),
        grado = n => [...vicini[n]].filter(m => resta.has(m)).length,
        fila = [],
        passi = [];
    while (resta.size) {
        const facile = [...resta].find(n => grado(n) < k),
            n = facile ?? [...resta].reduce((a, b) => (grado(b) > grado(a) ? b : a));
        passi.push({ fa: 'togli', n, grado: grado(n), sperando: !facile });
        resta.delete(n);
        fila.push(n);
    }
    const colore = {};
    for (const n of fila.toReversed()) {
        const presi = new Set([...vicini[n]].map(m => colore[m])),
            c = Array.from({ length: k }, (_, i) => i).find(i => !presi.has(i));
        colore[n] = c ?? null;
        passi.push({ fa: 'colora', n, c: c ?? null });
    }
    return { colore, passi, inMemoria: nomi.filter(n => colore[n] === null) };
}
