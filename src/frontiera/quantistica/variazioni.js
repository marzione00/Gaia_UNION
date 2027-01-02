/** Metodi variazionali (3.22.0): un circuito con angoli da regolare, l'energia che ne esce, la derivata ricavata da due
 * misure, la ricerca del taglio massimo di un grafo, il rumore tolto prolungando una curva. */
import { applica, circuito, finale, probabilita } from '../circuiti.js';
import { generatore } from '../probabilita.js';
import { energiaDi } from './catene.js';

/** Il circuito a due angoli per una catena di due spin: una coppia intrecciata, poi lo stesso giro su tutti e due. */
export const circuitoDue = ([a, b]) =>
    circuito(2, [
        { p: 'RY', su: [0], con: [], a },
        { p: 'X', su: [1], con: [0] },
        { p: 'RY', su: [0], con: [], a: b },
        { p: 'RY', su: [1], con: [], a: b }
    ]);
/** Quale angolo comanda ciascuna porta di `circuitoDue`; null se la porta è fissa. */
export const COMANDI_DUE = [0, null, 1, 1];
/** La sua energia in formula, per la catena −J ZZ − h(X₀ + X₁). */
export const paesaggio = ({ J, h }, [a, b]) =>
    -J * (Math.cos(b) ** 2 + Math.sin(a) * Math.sin(b) ** 2) - 2 * h * Math.cos(a) * Math.sin(b);

/** La derivata di un valore medio rispetto a ogni angolo. Ogni porta con quell'angolo si sposta di un quarto di giro avanti e
 * uno indietro: metà della differenza è il suo contributo esatto. */
export function derivate(C, comandi, valore) {
    const quanti = 1 + Math.max(...comandi.map(k => k ?? -1)),
        esce = new Array(quanti).fill(0),
        con = (i, di) =>
            valore(finale({ n: C.n, porte: C.porte.map((g, j) => (j === i ? { ...g, a: g.a + di } : g)) }));
    comandi.forEach((k, i) => {
        if (k !== null) esce[k] += (con(i, Math.PI / 2) - con(i, -Math.PI / 2)) / 2;
    });
    return esce;
}
/** L'energia stimata con `colpi` esecuzioni per ogni base di misura. Le parole di sole Z si leggono insieme, quelle di sole X
 * pure, dopo una H su ogni qubit. */
export function energiaStimata(H, s, colpi, caso) {
    let totale = 0;
    for (const lettera of 'ZX') {
        const parole = H.filter(({ parola }) => parola.includes(lettera));
        if (!parole.length) continue;
        let t = s;
        if (lettera === 'X') for (let q = 0; q < s.n; q++) t = applica(t, { p: 'H', su: [q], con: [] });
        const p = probabilita(t),
            valore = p.map((_, i) =>
                parole.reduce(
                    (v, { a, parola }) =>
                        v + a * [...parola].reduce((z, l, k) => (l !== 'I' && (i >> (s.n - 1 - k)) & 1 ? -z : z), 1),
                    0
                )
            );
        let somma = 0;
        for (let k = 0; k < colpi; k++) {
            let r = caso(),
                i = 0;
            while (i < p.length - 1 && r >= p[i]) r -= p[i++];
            somma += valore[i];
        }
        totale += somma / colpi;
    }
    return totale;
}
/** La discesa lungo il gradiente sul paesaggio a due angoli: tutti i posti toccati. Con `colpi` zero le misure sono esatte. */
export function discesaDue(H, inizio, { passo = 0.2, quanti = 40, colpi = 0, seme = 1 } = {}) {
    const caso = generatore(seme),
        valore = s => (colpi ? energiaStimata(H, s, colpi, caso) : energiaDi(H, s)),
        posti = [[...inizio]];
    for (let k = 0; k < quanti; k++) {
        const qui = posti.at(-1),
            g = derivate(circuitoDue(qui), COMANDI_DUE, valore);
        posti.push(qui.map((v, j) => v - passo * g[j]));
    }
    return posti;
}

/** Quanti archi taglia ogni divisione dei nodi in due gruppi; il bit di un nodo dice in che gruppo sta. */
export const tagli = (n, archi) =>
    Uint8Array.from({ length: 2 ** n }, (_, x) => archi.reduce((s, [a, b]) => s + (((x >> a) ^ (x >> b)) & 1), 0));
/** Lo stato di QAOA: tutte le divisioni insieme, poi a turno una fase proporzionale al taglio e un giro di ogni qubit. */
export function statoQaoa(n, T, gamma, beta) {
    const N = 2 ** n,
        re = new Float64Array(N).fill(1 / Math.sqrt(N)),
        im = new Float64Array(N);
    gamma.forEach((g, k) => {
        for (let x = 0; x < N; x++) {
            const [c, s] = [Math.cos(g * T[x]), -Math.sin(g * T[x])],
                a = re[x];
            re[x] = a * c - im[x] * s;
            im[x] = a * s + im[x] * c;
        }
        const [c, s] = [Math.cos(beta[k]), Math.sin(beta[k])];
        for (let bit = 1; bit < N; bit *= 2)
            for (let x = 0; x < N; x++) {
                if (x & bit) continue;
                const y = x | bit,
                    [a, b, d, e] = [re[x], im[x], re[y], im[y]];
                re[x] = c * a + s * e;
                im[x] = c * b - s * d;
                re[y] = c * d + s * b;
                im[y] = c * e - s * a;
            }
    });
    return { n, re, im };
}
/** Quanti archi taglia in media una lettura. */
export const taglioMedio = ({ re, im }, T) => re.reduce((s, a, x) => s + (a * a + im[x] * im[x]) * T[x], 0);
/** Gli angoli migliori per `strati` strati: una griglia per il primo, poi si aggiunge uno strato alla volta partendo dai
 * valori di prima, distesi, e si sale lungo il gradiente. */
export function miglioraQaoa(n, archi, strati) {
    const T = tagli(n, archi),
        vale = v => taglioMedio(statoQaoa(n, T, v.slice(0, v.length / 2), v.slice(v.length / 2)), T);
    let meglio = [0, 0];
    for (let i = 1; i < 32; i++)
        for (let j = 1; j < 16; j++) {
            const v = [(i * Math.PI) / 32, (j * Math.PI) / 32];
            if (vale(v) > vale(meglio) + 1e-12) meglio = v;
        }
    meglio = sali(vale, meglio);
    for (let p = 1; p < strati; p++) {
        const stendi = u =>
            Array.from({ length: p + 1 }, (_, i) => (i / p) * (u[i - 1] ?? 0) + ((p - i) / p) * (u[i] ?? 0));
        meglio = sali(vale, [...stendi(meglio.slice(0, p)), ...stendi(meglio.slice(p))]);
    }
    return { gamma: meglio.slice(0, strati), beta: meglio.slice(strati), media: vale(meglio) };
}
/** Salita lungo il gradiente con un passo che cresce quando riesce e si dimezza quando fallisce. */
function sali(vale, inizio, giri = 160) {
    let qui = inizio,
        alto = vale(qui),
        passo = 0.1;
    for (let k = 0; k < giri && passo > 1e-7; k++) {
        const g = qui.map((_, j) => {
                const di = e => vale(qui.map((v, i) => (i === j ? v + e : v)));
                return (di(1e-4) - di(-1e-4)) / 2e-4;
            }),
            nuovo = qui.map((v, j) => v + passo * g[j]),
            a = vale(nuovo);
        if (a > alto) [qui, alto, passo] = [nuovo, a, passo * 1.6];
        else passo /= 2;
    }
    return qui;
}

/** Un valore medio letto da una macchina con rumore: ogni porta lo accorcia un poco, e con le porte ripetute di più. */
export const smorzato = (vero, guasto, porte, volte = 1) => vero * (1 - guasto) ** (porte * volte);
/** Il valore a rumore zero, prolungando i punti `[quante volte il rumore, valore]`. `retta` e `parabola` passano vicino o per i
 * punti, `esponenziale` suppone che con molto rumore resti zero. */
export function prolunga(punti, modo) {
    if (modo === 'esponenziale') {
        const segno = Math.sign(punti[0][1]) || 1;
        return (
            segno *
            Math.exp(
                prolunga(
                    punti.map(([x, y]) => [x, Math.log(Math.max(1e-12, segno * y))]),
                    'retta'
                )
            )
        );
    }
    return punti.reduce(
        (s, [, y], i) =>
            s +
            y *
                pesiProlunga(
                    punti.map(([x]) => x),
                    modo
                )[i],
        0
    );
}
/** Quanto conta ogni punto nel valore a rumore zero. La somma dei quadrati dice di quanto cresce la varianza. */
export function pesiProlunga(volte, modo) {
    if (modo === 'parabola')
        return volte.map((x, i) => volte.reduce((p, z, j) => (j === i ? p : (p * z) / (z - x)), 1));
    const m = volte.reduce((a, b) => a + b, 0) / volte.length,
        q = volte.reduce((s, x) => s + (x - m) ** 2, 0);
    return volte.map(x => 1 / volte.length - (m * (x - m)) / q);
}
/** La varianza della derivata per angoli scelti a caso: con un costo che guarda tutti i qubit insieme crolla, con la media di
 * costi che ne guardano uno solo cala piano (M. Cerezo e altri, 2021). */
export const varianzaDerivata = n => ({ insieme: (1 / 8) * (3 / 8) ** (n - 1), unoPerUno: 1 / (8 * n * n) });
