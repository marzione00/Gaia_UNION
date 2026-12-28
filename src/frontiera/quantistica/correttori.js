/** Codici che correggono errori quantistici (3.19.0): tre copie di un bit scritte in un'ampiezza, i nove qubit di P. Shor, i
 * sette di A. Steane, la superficie di A. Kitaev con il suo decodificatore. Gli errori sono elenchi di bit: 1 dove una X (o una
 * Z) ha colpito il qubit. Un codice guarda soltanto le parità. */
import { generatore } from '../probabilita.js';

const parita = (errori, quali) => quali.reduce((s, i) => s ^ errori[i], 0),
    scambia = (errori, quale) => errori.map((v, i) => (i === quale ? 1 - v : v)),
    scelte = (n, k) => {
        let s = 1;
        for (let i = 0; i < k; i++) s = (s * (n - i)) / (i + 1);
        return s;
    };
/** Quanto spesso la maggioranza di n copie sbaglia, se ognuna si rovescia con probabilità p. */
export function maggioranza(n, p) {
    let s = 0;
    for (let k = (n + 1) / 2; k <= n; k++) s += scelte(n, k) * p ** k * (1 - p) ** (n - k);
    return s;
}

/** Tre qubit, numerati da destra: le due domande sono «2 e 1 sono uguali?» e «1 e 0 sono uguali?». `errori[i]` riguarda il
 * qubit i. */
export const DOMANDE_TRE = [
    [2, 1],
    [1, 0]
];
export function correggiTre(errori) {
    const sindrome = DOMANDE_TRE.map(d => parita(errori, d)),
        colpevole = { 10: 2, 11: 1, '01': 0 }[sindrome.join('')] ?? null,
        dopo = colpevole === null ? [...errori] : scambia(errori, colpevole);
    return { sindrome, colpevole, dopo, giusto: dopo.every(v => !v) };
}

const BLOCCHI = [
    [8, 7, 6],
    [5, 4, 3],
    [2, 1, 0]
];
/** I nove qubit di Shor, a blocchi di tre da sinistra. Le X si cercano con due parità in ogni blocco, le Z con due domande che
 * confrontano i segni di blocchi vicini. Restituisce le risposte, la correzione e che cosa resta sul qubit protetto. */
export function correggiNove(X, Z) {
    const dentro = BLOCCHI.map(([a, b, c]) => [X[a] ^ X[b], X[b] ^ X[c]]),
        segni = BLOCCHI.map(b => parita(Z, b)),
        fuori = [segni[0] ^ segni[1], segni[1] ^ segni[2]],
        quale = s => ({ 10: 0, 11: 1, '01': 2 })[s.join('')] ?? null,
        colpiti = dentro.map((s, k) => (quale(s) === null ? null : BLOCCHI[k][quale(s)])),
        blocco = quale(fuori);
    let x = [...X];
    for (const i of colpiti) if (i !== null) x = scambia(x, i);
    // una X su tutto un blocco ne cambia il segno: tre blocchi ribaltati in numero dispari fanno una Z sul qubit protetto
    const giri = BLOCCHI.filter(b => x[b[0]]).length % 2,
        resto = segni.map((s, k) => (k === blocco ? 1 - s : s)),
        scambi = resto[0];
    return {
        dentro,
        fuori,
        colpiti,
        blocco,
        resta: ['', 'Z', 'X', 'Y'][2 * scambi + giri],
        giusto: !giri && !scambi
    };
}

/** I sette qubit di Steane si numerano da 1 a 7. Ogni domanda è una riga del codice di Hamming: i posti che hanno 1 in una
 * certa cifra binaria. Le tre risposte, lette come cifre, sono il numero del qubit colpito. */
export const DOMANDE_SETTE = [
    [4, 5, 6, 7],
    [2, 3, 6, 7],
    [1, 3, 5, 7]
];
/** `errori[k]` riguarda il qubit k + 1. */
export function correggiSette(errori) {
    const sindrome = DOMANDE_SETTE.map(d =>
            parita(
                errori,
                d.map(k => k - 1)
            )
        ),
        colpevole = 4 * sindrome[0] + 2 * sindrome[1] + sindrome[2] || null,
        dopo = colpevole ? scambia(errori, colpevole - 1) : [...errori],
        pari = dopo.reduce((s, v) => s + v, 0) % 2 === 0;
    // ciò che resta è una parola di Hamming: di peso pari è una domanda, che lo stato non sente; di peso dispari cambia il bit
    return { sindrome, colpevole, dopo, giusto: pari };
}

/** Una superficie di d × d qubit. Le domande che scoprono le X stanno negli angoli fra le caselle: `posti` ne dà riga e
 * colonna, `vicini` i qubit. Una X accende le domande che la toccano; una fila di X si vede soltanto dai due capi, e può
 * finire senza traccia sul bordo di sopra o di sotto. */
export function superficie(d) {
    const tutti = { x: [], z: [] };
    for (let i = 0; i <= d; i++)
        for (let j = 0; j <= d; j++) {
            const pari = (i + j) % 2 === 0,
                dentro = i > 0 && i < d && j > 0 && j < d,
                fianco = (j === 0 || j === d) && i > 0 && i < d,
                testa = (i === 0 || i === d) && j > 0 && j < d;
            if (!(dentro || (fianco && pari) || (testa && !pari))) continue;
            const vicini = [
                [i - 1, j - 1],
                [i - 1, j],
                [i, j - 1],
                [i, j]
            ]
                .filter(([r, c]) => r >= 0 && c >= 0 && r < d && c < d)
                .map(([r, c]) => r * d + c);
            tutti[pari ? 'z' : 'x'].push({ i, j, vicini });
        }
    const S = { d, domande: tutti.z, altre: tutti.x };
    S.strade = strade(S);
    return S;
}
/** Le strade più corte da ogni domanda verso le altre e verso i due bordi. Una strada è un elenco di qubit. */
function strade({ d, domande }) {
    const bordo = domande.length,
        // ogni qubit collega le domande che lo toccano; se è una sola, l'altro capo è il bordo
        archi = Array.from({ length: d * d }, (_, q) => {
            const chi = domande.flatMap((D, k) => (D.vicini.includes(q) ? [k] : []));
            return chi.length === 2 ? chi : [chi[0], bordo];
        });
    return domande.map((_, da) => {
        const via = new Array(bordo + 1).fill(null);
        via[da] = [];
        for (let fila = [da]; fila.length;) {
            const poi = [];
            for (const k of fila) {
                if (k === bordo) continue;
                for (const q of domande[k].vicini) {
                    const altra = archi[q][0] === k ? archi[q][1] : archi[q][0];
                    if (via[altra]) continue;
                    via[altra] = [...via[k], q];
                    poi.push(altra);
                }
            }
            fila = poi;
        }
        return via;
    });
}
/** Le domande accese. */
export const accese = (S, errori) => S.domande.flatMap((D, k) => (parita(errori, D.vicini) ? [k] : []));
/** Abbina le domande accese, a due a due oppure con il bordo, con meno qubit possibile. Fino a sedici prova ogni modo; oltre
 * prende ogni volta la coppia più vicina. Restituisce coppie [k, l], con l = −1 per il bordo. */
export function abbina(S, luci) {
    const bordo = S.domande.length,
        costo = (a, b) => S.strade[luci[a]][b < 0 ? bordo : luci[b]].length,
        n = luci.length;
    if (n > 16) return abbinaInFretta(S, luci);
    const pieno = (1 << n) - 1,
        meglio = new Int16Array(pieno + 1).fill(-1),
        scelta = new Int8Array(pieno + 1);
    const cerca = fatte => {
        if (fatte === pieno) return 0;
        if (meglio[fatte] >= 0) return meglio[fatte];
        let a = 0;
        while (fatte & (1 << a)) a++;
        let minimo = costo(a, -1) + cerca(fatte | (1 << a)),
            con = -1;
        for (let b = a + 1; b < n; b++) {
            if (fatte & (1 << b)) continue;
            const c = costo(a, b) + cerca(fatte | (1 << a) | (1 << b));
            if (c < minimo) [minimo, con] = [c, b];
        }
        meglio[fatte] = minimo;
        scelta[fatte] = con;
        return minimo;
    };
    cerca(0);
    const coppie = [];
    for (let fatte = 0; fatte !== pieno;) {
        let a = 0;
        while (fatte & (1 << a)) a++;
        const b = scelta[fatte];
        coppie.push([luci[a], b < 0 ? -1 : luci[b]]);
        fatte |= (1 << a) | (b < 0 ? 0 : 1 << b);
    }
    return coppie;
}
function abbinaInFretta(S, luci) {
    const bordo = S.domande.length,
        prove = luci.flatMap((k, a) => [
            [S.strade[k][bordo].length, k, -1],
            ...luci.slice(a + 1).map(l => [S.strade[k][l].length, k, l])
        ]),
        prese = new Set(),
        coppie = [];
    for (const [, k, l] of prove.sort((u, v) => u[0] - v[0])) {
        if (prese.has(k) || prese.has(l)) continue;
        prese.add(k);
        if (l >= 0) prese.add(l);
        coppie.push([k, l]);
    }
    return coppie;
}
/** Dalle X agli occhi del decodificatore: domande accese, coppie, qubit da ribaltare, e se alla fine il qubit protetto è
 * rimasto com'era. Si guarda la parità di una riga intera: è ciò che una colonna di X cambierebbe. */
export function correggiSuperficie(S, errori) {
    const luci = accese(S, errori),
        coppie = abbina(S, luci),
        rimedio = new Array(S.d * S.d).fill(0);
    for (const [k, l] of coppie) for (const q of S.strade[k][l < 0 ? S.domande.length : l]) rimedio[q] ^= 1;
    const resto = errori.map((v, q) => v ^ rimedio[q]);
    return { luci, coppie, rimedio, giusto: resto.slice(0, S.d).reduce((s, v) => s ^ v, 0) === 0 };
}
/** Molte prove con errori a caso: quante volte il qubit protetto si è rovesciato. */
export function provaSuperficie(S, p, prove, seme = 1) {
    const caso = generatore(seme);
    let guasti = 0;
    for (let k = 0; k < prove; k++) {
        const errori = Array.from({ length: S.d * S.d }, () => (caso() < p ? 1 : 0));
        if (!correggiSuperficie(S, errori).giusto) guasti++;
    }
    return guasti;
}
/** I qubit di una superficie di distanza d: quelli dei dati e quelli che fanno le domande. */
export const qubitSuperficie = d => 2 * d * d - 1;
/** L'errore a ogni giro quando la distanza cresce: da un valore noto si divide per `passo` ogni due unità. */
export const erroreA = (d, { noto = 1.43e-3, distanza = 7, passo = 2.14 } = {}) => noto / passo ** ((d - distanza) / 2);
/** La distanza dispari più piccola che porta sotto un errore voluto. */
export function distanzaPer(voluto, legge) {
    let d = 3;
    while (erroreA(d, legge) > voluto && d < 199) d += 2;
    return d;
}
