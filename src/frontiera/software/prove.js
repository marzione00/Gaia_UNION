/** Provare un programma (3.12.0): quali righe e quali strade le prove percorrono, quali errori messi apposta scoprono, e come un
 * caso che fallisce si riduce fino al più piccolo. I programmi sono funzioni del piccolo Python. */
import { eseguiPassi } from '../algoritmi/esegui.js';
import { leggiProgramma } from '../algoritmi/leggi.js';
import { caso } from '../algoritmi/ordina.js';

const PRONTO = 'esito',
    VALE = 'vale';
/** Il nome della prima funzione definita nel codice. */
export const funzioneDi = codice => leggiProgramma(codice.join('\n')).find(s => s.fa === 'definisce').nome;
const mostra = (v, oggetti) => ('id' in v ? `[${oggetti[v.id].v.map(x => mostra(x, oggetti)).join(', ')}]` : v.s);
/** Esegue la funzione con gli argomenti scritti come testo. L'esito è un testo; un programma che si ferma dà `guasto`. */
export function esegui(codice, argomenti, massimo = 600) {
    const righe = [...codice, `${PRONTO} = ${funzioneDi(codice)}(${argomenti})`],
        C = eseguiPassi(righe, { massimo });
    if (C.guasto) return { esito: `si ferma: ${C.guasto.motivo}`, guasto: true, passi: C.passi };
    if (C.sospesa) return { esito: 'non finisce', guasto: true, passi: C.passi };
    const ultimo = C.passi.at(-1),
        [, v] = ultimo.cornici[0].variabili.find(([n]) => n === PRONTO);
    return { esito: mostra(v, ultimo.oggetti), guasto: false, passi: C.passi };
}
/** I bivi di un programma: per ogni riga con una scelta o un ciclo, la prima riga del suo corpo. */
function bivi(istruzioni, via = {}) {
    for (const s of istruzioni) {
        if (['sceglie', 'finche', 'percorre'].includes(s.fa)) via[s.riga] = s.corpo[0].riga;
        for (const b of [s.corpo, s.altrimenti]) if (b) bivi(b, via);
    }
    return via;
}
const agisce = (istruzioni, via = []) => {
    for (const s of istruzioni) {
        if (s.fa !== 'definisce') via.push(s.riga);
        for (const b of [s.corpo, s.altrimenti]) if (b) agisce(b, via);
    }
    return via;
};
/** Che cosa toccano le prove: le righe della funzione e, per ogni bivio, le due uscite. */
export function copertura(codice, prove) {
    const albero = leggiProgramma(codice.join('\n')),
        B = bivi(albero),
        righe = [...new Set(agisce(albero))],
        fatte = new Set(),
        rami = new Set();
    for (const p of prove) {
        const { passi } = esegui(codice, p);
        passi.forEach((x, k) => {
            if (x.cornici.length < 2) return;
            fatte.add(x.riga);
            const dopo = passi[k + 1];
            if (!(x.riga in B) || 'ritorno' in x || !dopo) return;
            const entra = dopo.riga === B[x.riga] && !('ritorno' in dopo) && dopo.cornici.length === x.cornici.length;
            rami.add(`${x.riga} ${entra ? '+' : '-'}`);
        });
    }
    const uscite = Object.keys(B).flatMap(r => [`${r} +`, `${r} -`]);
    return { righe, fatte: righe.filter(r => fatte.has(r)), uscite, prese: uscite.filter(u => rami.has(u)) };
}
/** Errori piccoli messi apposta: un segno scambiato, un numero spostato di uno; uno per ogni punto in cui si può fare. */
const SCAMBI = [
    [/<=/g, '<'],
    [/>=/g, '>'],
    [/<(?!=)/g, '<='],
    [/>(?!=)/g, '>='],
    [/==/g, '!='],
    [/!=/g, '=='],
    [/ \+ /g, ' - '],
    [/ - /g, ' + '],
    [/ \* /g, ' + '],
    [/ and /g, ' or '],
    [/ or /g, ' and '],
    [/\b\d+\b/g, n => String(Number(n) + 1)]
];
export function mutanti(codice) {
    const cambia = (r, m, a) =>
        r.slice(0, m.index) + (typeof a === 'string' ? a : a(m[0])) + r.slice(m.index + m[0].length);
    return codice.flatMap((r, k) =>
        /^\s*def /.test(r)
            ? []
            : SCAMBI.flatMap(([da, a]) => [...r.matchAll(da)].map(m => ({ riga: k + 1, testo: cambia(r, m, a) })))
    );
}
/** Quali mutanti le prove scoprono: basta una prova che dia un esito diverso da quello del programma di partenza. */
export function scoperti(codice, prove, lista = mutanti(codice)) {
    const giusti = prove.map(p => esegui(codice, p).esito);
    return lista.map(m => {
        const suo = codice.map((r, k) => (k + 1 === m.riga ? m.testo : r)),
            k = prove.findIndex((p, i) => esegui(suo, p).esito !== giusti[i]);
        return { ...m, prova: k < 0 ? null : k };
    });
}

/** Una proprietà scritta nel piccolo Python: `v` è il caso, `esito` (o `result`) ciò che la funzione restituisce. */
export function fallisce(codice, proprieta, v) {
    const testo = `[${v.join(', ')}]`,
        righe = [
            ...codice,
            `v = ${testo}`,
            `${PRONTO} = ${funzioneDi(codice)}(${testo})`,
            `result = ${PRONTO}`,
            `${VALE} = ${proprieta}`
        ],
        C = eseguiPassi(righe, { massimo: 900 });
    if (C.guasto?.riga === righe.length) throw new Error(`la proprietà non si calcola: ${C.guasto.motivo}`);
    if (C.guasto || C.sospesa) return true;
    return C.passi.at(-1).cornici[0].variabili.find(([n]) => n === VALE)[1].s !== 'True';
}
/** Casi tirati a sorte, uno dopo l'altro, finché uno fallisce: elenchi da 0 a `lungo` numeri fra −20 e 20. */
export function cerca(codice, proprieta, { seme = 1, lungo = 9, quanti = 200 } = {}) {
    const tira = caso(seme),
        provati = [];
    for (let k = 0; k < quanti; k++) {
        const v = Array.from({ length: Math.floor(tira() * (lungo + 1)) }, () => Math.floor(tira() * 41) - 20),
            male = fallisce(codice, proprieta, v);
        provati.push({ v, male });
        if (male) return { provati, trovato: v };
    }
    return { provati, trovato: null };
}
/** Rimpicciolisce un caso che fallisce: prima toglie pezzi sempre più corti, poi avvicina
 * ogni numero a zero, finché un giro intero lascia tutto com'è. Restituisce i
 * tentativi, con il caso ancora in piedi dopo ciascuno. */
export function riduci(male, inizio) {
    const tentativi = [];
    let ora = inizio;
    const prova = (v, come) => {
        const ok = male(v);
        if (ok) ora = v;
        tentativi.push({ v, come, male: ok, ora });
        return ok;
    };
    for (let lungo = Math.ceil(ora.length / 2); lungo >= 1; lungo = lungo > 1 ? Math.floor(lungo / 2) : 0) {
        let k = 0;
        while (k < ora.length && ora.length) {
            const senza = [...ora.slice(0, k), ...ora.slice(k + lungo)];
            if (!prova(senza, 'togli')) k += lungo;
        }
    }
    for (let prima = null; prima !== ora;) {
        prima = ora;
        for (let k = 0; k < ora.length; k++) {
            const con = x => ora.map((y, j) => (j === k ? x : y));
            if (ora[k] === 0 || prova(con(0), 'avvicina')) continue;
            for (;;) {
                const x = ora[k];
                if (Math.abs(x) > 1 && prova(con(Math.trunc(x / 2)), 'avvicina')) continue;
                if (Math.abs(x) > 1 && prova(con(x - Math.sign(x)), 'avvicina')) continue;
                if (x < 0 && prova(con(-x), 'avvicina')) continue;
                break;
            }
        }
    }
    return { tentativi, minimo: ora };
}
