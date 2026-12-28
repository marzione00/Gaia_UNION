/** Dai fattori al periodo e ritorno, l'algoritmo di P. Shor (3.18.0): potenze che si ripetono, il pettine che resta dopo una
 * lettura, le frazioni continue che ne ricavano il periodo, e il conto di che cosa serve per una chiave vera. */
import { mcd, ordine, potenza } from '../discreta/modulare.js';
import { generatore } from '../probabilita.js';

/** a^e modulo n, il solo risultato. */
export const eleva = (a, e, n) => potenza(a, e, n).valore;
const mcm = (a, b) => (a / mcd(a, b)) * b;

/** Che cosa dice il periodo r delle potenze di a modulo n: i fattori, oppure il motivo per cui il tentativo fallisce. */
export function daPeriodo(n, a) {
    const comune = mcd(a, n);
    if (comune > 1) return { r: null, comune, fattori: [comune, n / comune], motivo: 'comune' };
    const r = ordine(a, n);
    if (r % 2) return { r, comune, fattori: null, motivo: 'dispari' };
    const meta = eleva(a, r / 2, n);
    if (meta === n - 1) return { r, comune, meta, fattori: null, motivo: 'menouno' };
    return { r, comune, meta, fattori: [mcd(meta - 1, n), mcd(meta + 1, n)], motivo: null };
}
/** La quota di basi, fra quelle senza fattori comuni con n, che portano ai fattori. */
export function basiBuone(n) {
    let [buone, tutte] = [0, 0];
    for (let a = 1; a < n; a++) {
        if (mcd(a, n) > 1) continue;
        tutte++;
        if (daPeriodo(n, a).fattori) buone++;
    }
    return { buone, tutte, quota: buone / tutte };
}

/** La probabilità di leggere y dopo la trasformata, se il primo registro ha Q posti e il pettine ha passo r e parte da
 * `inizio`. La somma è geometrica, e il punto di partenza non conta che attraverso il numero di denti. */
export function quotaPicco(Q, r, y, inizio = 0) {
    const denti = Math.ceil((Q - inizio) / r),
        t = (Math.PI * ((r * y) % Q)) / Q,
        s = Math.sin(t);
    return Math.abs(s) < 1e-12 ? denti / Q : Math.sin(denti * t) ** 2 / (denti * Q * s * s);
}
export const quotePicchi = (Q, r, inizio = 0) => Array.from({ length: Q }, (_, y) => quotaPicco(Q, r, y, inizio));
/** Una lettura estratta a sorte da un elenco di probabilità; `caso` dà numeri fra 0 e 1. */
export function estrai(quote, caso) {
    let u = caso(),
        y = 0;
    while (y < quote.length - 1 && u >= quote[y]) u -= quote[y++];
    return y;
}
/** Una lettura del primo registro, con il pettine che parte da un punto a caso. */
export const lettura = (Q, r, caso) => estrai(quotePicchi(Q, r, Math.floor(caso() * r)), caso);

/** Le frazioni continue di y/Q: a ogni riga la parte intera, e la frazione ridotta che se ne ottiene fermandosi lì. */
export function ridotte(y, Q) {
    const righe = [];
    let [a, b] = [y, Q],
        [p0, q0, p1, q1] = [0, 1, 1, 0];
    while (b) {
        const c = Math.floor(a / b);
        [a, b] = [b, a - c * b];
        [p0, q0, p1, q1] = [p1, q1, c * p1 + p0, c * q1 + q0];
        righe.push({ c, p: p1, q: q1 });
    }
    return righe;
}
/** Il candidato che una lettura propone: l'ultima ridotta con denominatore minore di n. `vero` dice se è un periodo, e
 * `multiplo` il primo multiplo, fino a otto volte, che lo diventa. */
export function candidatoDa(y, Q, n, a) {
    const righe = ridotte(y, Q),
        scelta = righe.filter(v => v.q < n).at(-1),
        q = scelta.q,
        giusto = k => eleva(a, k, n) === 1,
        multiplo = Array.from({ length: 8 }, (_, k) => (k + 1) * q).find(giusto) ?? null;
    return { righe, scelta, q, vero: giusto(q), multiplo };
}
/** Un tentativo completo: la base a, le letture, i candidati, fino ai fattori o al fallimento. Due letture sfortunate si
 * aiutano: il periodo è un multiplo di tutti i denominatori trovati, quindi si prova il loro minimo comune multiplo. */
export function tentativo(n, a, seme = 1, letture = 6) {
    const Q = 2 ** Math.ceil(2 * Math.log2(n)),
        caso = generatore(seme),
        r = ordine(a, n),
        via = [];
    let insieme = 1;
    for (let k = 0; k < letture; k++) {
        const y = lettura(Q, r, caso),
            c = candidatoDa(y, Q, n, a);
        insieme = mcm(insieme, c.q);
        const trovato = c.multiplo ?? (eleva(a, insieme, n) === 1 ? insieme : null);
        via.push({ y, q: c.q, insieme, trovato });
        if (trovato) break;
    }
    return { Q, r, via, esito: via.at(-1).trovato ? daPeriodo(n, a) : null };
}

/** Le stime di C. Gidney e M. Ekerå per una chiave RSA di n bit: qubit logici e porte Toffoli. */
export const costoPeriodo = bit => ({
    qubit: 3 * bit + 0.002 * bit * Math.log2(bit),
    toffoli: 0.3 * bit ** 3 + 0.0005 * bit ** 3 * Math.log2(bit)
});
/** Il lavoro del crivello dei campi di numeri, il miglior metodo ordinario noto, rispetto a una chiave di `base` bit. */
export function costoCrivello(bit, base = 829) {
    const L = b => {
        const l = b * Math.LN2;
        return Math.cbrt(64 / 9) * Math.cbrt(l) * Math.cbrt(Math.log(l)) ** 2;
    };
    return Math.exp(L(bit) - L(base));
}
