/** Funzioni chiuse in una scatola che si interroga (3.18.0): le quattro funzioni di un bit di D. Deutsch, costanti e
 * bilanciate, il numero segreto di E. Bernstein e U. Vazirani, il periodo nascosto di D. Simon. Le ampiezze si calcolano con
 * la somma dei segni, i circuiti sono di circuiti.js. */
import { circuito, daTesto } from '../circuiti.js';
import { generatore } from '../probabilita.js';

/** La parità dei bit in comune fra due numeri: 0 oppure 1. */
export function paritaDi(x, y) {
    let c = x & y,
        p = 0;
    for (; c; c &= c - 1) p ^= 1;
    return p;
}
/** Le ampiezze dopo H su ogni qubit, la scatola che cambia i segni e ancora H su ogni qubit: una per ogni lettura y. */
export const dopoLeH = valori =>
    valori.map((_, y) => valori.reduce((s, f, x) => s + (paritaDi(x, y) ^ f ? -1 : 1), 0) / valori.length);
/** «costante», «bilanciata», oppure «altra» se la funzione non è nessuna delle due. */
export function naturaDi(valori) {
    const uni = valori.reduce((s, v) => s + v, 0);
    return uni === 0 || uni === valori.length ? 'costante' : 2 * uni === valori.length ? 'bilanciata' : 'altra';
}
/** Le domande che servono, nel caso peggiore, a chi interroga la scatola un ingresso alla volta e vuole la certezza. */
export const domandeCerte = n => 2 ** (n - 1) + 1;
/** Quanto spesso una funzione bilanciata dà `k` risposte uguali di fila a ingressi diversi, scelti a caso fra 2^n. */
export function tutteUguali(n, k) {
    const meta = 2 ** (n - 1);
    let p = 1;
    for (let j = 1; j < k; j++) p *= Math.max(0, meta - j) / (2 * meta - j);
    return p;
}

/** Le porte che calcolano le quattro funzioni di un bit: l'ingresso è il qubit 1, l'uscita il qubit 0. */
export const DI_UN_BIT = { '00': '', 11: 'X 0', '01': 'CNOT 1 0', 10: 'CNOT 1 0; X 0' };
/** Il circuito di Deutsch per la funzione con f(0) = `a` e f(1) = `b`; `scatola` dice quali porte appartengono a U_f. */
export function deutsch(a, b) {
    const prima = daTesto(2, 'X 0; H 1; H 0').porte,
        dentro = daTesto(2, DI_UN_BIT[`${a}${b}`]).porte,
        dopo = daTesto(2, 'H 1').porte,
        C = circuito(2, [...prima, ...dentro, ...dopo]);
    return { ...C, scatola: [prima.length, prima.length + dentro.length] };
}
/** Il circuito che scopre il numero segreto con una domanda: l'uscita è il qubit 0, il bit j del segreto sta sul qubit
 * j + 1. Con `rovescio` i CNOT fra due H sono scritti dall'altra parte, e il segreto si copia sui fili. */
export function circuitoSegreto(n, segreto, rovescio = false) {
    const fili = Array.from({ length: n }, (_, j) => j + 1),
        accesi = fili.filter(q => (segreto >> (q - 1)) & 1),
        h = q => ({ p: 'H', con: [], su: [q] }),
        x = { p: 'X', con: [], su: [0] };
    if (rovescio) return circuito(n + 1, [x, ...accesi.map(q => ({ p: 'X', con: [0], su: [q] })), h(0)]);
    return circuito(n + 1, [
        x,
        ...[0, ...fili].map(h),
        ...accesi.map(q => ({ p: 'X', con: [q], su: [0] })),
        ...fili.map(h)
    ]);
}

/** I numeri d'accordo con tutte le risposte ricevute: ognuna è una domanda x con la parità di x e del segreto. */
export const candidatiSegreto = (n, risposte) =>
    Array.from({ length: 2 ** n }, (_, a) => a).filter(a => risposte.every(([x, r]) => paritaDi(x, a) === r));

/** Una funzione su n bit che prende ogni valore due volte: in x e in x ⊕ a. I valori si distribuiscono a sorte. */
export function conPeriodo(n, a, seme = 1) {
    const N = 2 ** n,
        caso = generatore(seme),
        nomi = Array.from({ length: a ? N / 2 : N }, (_, k) => k),
        valori = new Array(N).fill(-1);
    for (let k = nomi.length - 1; k > 0; k--) {
        const j = Math.floor(caso() * (k + 1));
        [nomi[k], nomi[j]] = [nomi[j], nomi[k]];
    }
    let prossimo = 0;
    for (let x = 0; x < N; x++) if (valori[x] < 0) valori[x] = valori[x ^ a] = nomi[prossimo++];
    return valori;
}
/** Le letture possibili dell'algoritmo di Simon: i numeri che hanno con a un numero pari di bit in comune. */
export const letturePossibili = (n, a) => Array.from({ length: 2 ** n }, (_, y) => y).filter(y => paritaDi(y, a) === 0);
/** Righe di bit ridotte a gradini, sommando modulo 2: le righe indipendenti, dalla più alta. */
export function aGradini(righe) {
    let base = [];
    for (let r of righe) {
        for (const b of base) r = Math.min(r, r ^ b);
        if (!r) continue;
        base = base.map(b => Math.min(b, b ^ r));
        base.push(r);
    }
    return base.toSorted((u, v) => v - u);
}
/** I numeri diversi da zero che hanno parità zero con tutte le righe: i periodi ancora possibili. */
export const candidati = (n, righe) =>
    Array.from({ length: 2 ** n - 1 }, (_, k) => k + 1).filter(a => righe.every(y => paritaDi(a, y) === 0));
/** Quanto spesso `quante` letture bastano a trovare un periodo di n bit: servono n − 1 righe indipendenti. */
export function bastano(n, quante) {
    // prima[r]: probabilità di avere r righe indipendenti fra quelle lette
    let prima = [1, ...new Array(n - 1).fill(0)];
    for (let k = 0; k < quante; k++)
        prima = prima.map((p, r) => p * 2 ** (r - (n - 1)) + (r ? prima[r - 1] * (1 - 2 ** (r - 1 - (n - 1))) : 0));
    return prima[n - 1];
}
/** Le letture che servono in media: la riga r + 1 è nuova con probabilità 1 − 2^(r−n+1). */
export const lettureInMedia = n =>
    Array.from({ length: n - 1 }, (_, r) => 1 / (1 - 2 ** (r - (n - 1)))).reduce((s, v) => s + v, 0);
/** Le domande dopo le quali, interrogando a caso la funzione, due ingressi con lo stesso valore si sono incontrati con
 * probabilità almeno `quota`. */
export function scontro(n, quota = 0.5) {
    const N = 2 ** n;
    let nessuno = 1,
        k = 1;
    // dopo k valori diversi, k compagni su N − k ingressi rimasti li fanno ripetere
    while (1 - nessuno < quota) {
        nessuno *= 1 - k / (N - k);
        k++;
    }
    return k;
}
