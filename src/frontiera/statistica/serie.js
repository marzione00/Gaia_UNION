/** Dati in ordine di tempo (3.13.0): tendenza, stagione e resto, autocorrelazione, serie con memoria, previsioni con il loro
 * errore, correlazioni fra serie che vagano. */
import { phi } from '../probabilita.js';
import { correlazione, media, retta, somma } from './descrivi.js';
import { zDi } from './distribuzioni.js';
import { estraiNormale, generatore } from './estrai.js';

/** La media mobile centrata su `k` valori; con k pari i due estremi pesano la metà. Fuori dai bordi null. */
export function mobile(y, k) {
    const m = Math.floor(k / 2);
    return y.map((_, i) => {
        if (i < m || i + m >= y.length) return null;
        const v = y.slice(i - m, i + m + 1);
        return k % 2 ? media(v) : (somma(v) - (v[0] + v.at(-1)) / 2) / k;
    });
}
/** y = tendenza + stagione + resto. La stagione è la media degli scarti dalla tendenza nello stesso posto del ciclo. */
export function scomponi(y, periodo) {
    const tendenza = mobile(y, periodo),
        grezze = Array.from({ length: periodo }, (_, s) =>
            media(y.flatMap((v, i) => (i % periodo === s && tendenza[i] !== null ? [v - tendenza[i]] : [])))
        ),
        centro = media(grezze),
        ciclo = grezze.map(g => g - centro),
        stagione = y.map((_, i) => ciclo[i % periodo]);
    return {
        tendenza,
        ciclo,
        stagione,
        resto: y.map((v, i) => (tendenza[i] === null ? null : v - tendenza[i] - stagione[i]))
    };
}
/** Quanto la serie somiglia a sé stessa spostata di 0, 1, …, L passi. */
export function autocorrelazione(y, L) {
    const m = media(y),
        c0 = somma(y.map(v => (v - m) ** 2));
    return Array.from({ length: L + 1 }, (_, h) => somma(y.slice(h).map((v, i) => (v - m) * (y[i] - m))) / c0);
}
/** x' = memoria · x + deriva + scossa. Con memoria 1 è una passeggiata a caso; altrimenti si parte già a regime. */
export function genera({ memoria, n, scossa = 1, deriva = 0, partenza, seme = 1 }) {
    const r = generatore(seme),
        x = [
            partenza ??
                (Math.abs(memoria) < 1
                    ? deriva / (1 - memoria) + (estraiNormale(r) * scossa) / Math.sqrt(1 - memoria ** 2)
                    : 0)
        ];
    while (x.length < n) x.push(memoria * x.at(-1) + deriva + scossa * estraiNormale(r));
    return x;
}
export const differenze = (y, k = 1) => y.slice(k).map((v, i) => v - y[i]);
/** Quante osservazioni indipendenti valgono n osservazioni con quella memoria, per stimare la media. */
export const valgono = (n, memoria) => (n * (1 - memoria)) / (1 + memoria);
/** La memoria stimata con i minimi quadrati di ogni valore sul precedente. */
export function adattaMemoria(y) {
    const [deriva, memoria] = retta(y.slice(0, -1), y.slice(1)),
        residui = y.slice(1).map((v, i) => v - deriva - memoria * y[i]);
    return { deriva, memoria, scossa: Math.sqrt(somma(residui.map(e => e * e)) / (y.length - 3)), residui };
}
/** I prossimi h valori di una serie con memoria: la previsione torna verso la media, la fascia si allarga fino a un limite. */
export function continua({ deriva, memoria, scossa }, ultimo, h, livello = 0.95) {
    let x = ultimo,
        v = 0;
    return Array.from({ length: h }, () => {
        x = deriva + memoria * x;
        v = scossa ** 2 + memoria ** 2 * v;
        return { y: x, raggio: zDi(livello) * Math.sqrt(v) };
    });
}

/** I metodi che prevedono il valore seguente. Ognuno riceve la serie fino a oggi e restituisce i prossimi h valori. */
export const METODI = {
    ultimo: (y, h) => new Array(h).fill(y.at(-1)),
    stesso: (y, h, { periodo }) => Array.from({ length: h }, (_, k) => y[y.length - periodo + (k % periodo)]),
    media: (y, h) => new Array(h).fill(media(y)),
    /** Lisciamento esponenziale: il livello si sposta di una quota `alfa` dell'ultimo errore. */
    liscio(y, h, { alfa }) {
        let l = y[0];
        for (const v of y.slice(1)) l += alfa * (v - l);
        return new Array(h).fill(l);
    },
    /** Livello, pendenza e stagione aggiornati a ogni passo (Holt e Winters). */
    stagioni(y, h, { alfa, periodo, beta = 0.1, gamma = 0.2 }) {
        let l = media(y.slice(0, periodo)),
            b = (media(y.slice(periodo, 2 * periodo)) - l) / periodo;
        const s = y.slice(0, periodo).map(v => v - l);
        for (let i = periodo; i < y.length; i++) {
            const prima = l,
                k = i % periodo;
            l = alfa * (y[i] - s[k]) + (1 - alfa) * (l + b);
            b = beta * (l - prima) + (1 - beta) * b;
            s[k] = gamma * (y[i] - l) + (1 - gamma) * s[k];
        }
        return Array.from({ length: h }, (_, k) => l + (k + 1) * b + s[(y.length + k) % periodo]);
    }
};
/** Prevedere ogni valore da `inizio` in poi con i soli dati precedenti: le previsioni e l'errore assoluto medio. */
export function mettiAllaProva(metodo, y, inizio, opzioni = {}) {
    const previsti = y.slice(inizio).map((_, k) => METODI[metodo](y.slice(0, inizio + k), 1, opzioni)[0]);
    return { previsti, errore: media(previsti.map((p, k) => Math.abs(p - y[inizio + k]))) };
}

/** Coppie di serie nate senza alcun legame: la correlazione di ogni coppia, dei valori e delle loro variazioni. */
export function senzaLegame({ memoria, n, quante, seme = 1 }) {
    return Array.from({ length: quante }, (_, k) => {
        const [a, b] = [0, 1].map(j => genera({ memoria, n, seme: seme * 10000 + 2 * k + j }));
        return { a, b, r: correlazione(a, b), variazioni: correlazione(differenze(a), differenze(b)) };
    });
}
/** Il p che si leggerebbe credendo indipendenti gli n dati di una correlazione. */
export const pIngenuo = (r, n) => 2 * phi(-Math.abs(Math.atanh(r)) * Math.sqrt(n - 3));
