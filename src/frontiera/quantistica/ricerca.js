/** La ricerca di L. Grover (3.18.0): le ampiezze dopo ogni mezzo passo, la rotazione nel piano, il numero giusto di passi,
 * che cosa fare quando le soluzioni sono ignote, una formula trasformata in scatola, e quando conviene davvero. */
import { circuito } from '../circuiti.js';
import { generatore } from '../probabilita.js';

/** L'angolo fra lo stato uniforme e gli stati sbagliati, in radianti: sin²θ è la quota di soluzioni. */
export const angoloRicerca = (N, buoni) => Math.asin(Math.sqrt(buoni / N));
/** La probabilità di leggere una soluzione dopo k passi. */
export const riuscita = (N, buoni, k) => (buoni ? Math.sin((2 * k + 1) * angoloRicerca(N, buoni)) ** 2 : 0);
/** Il primo massimo: i passi dopo i quali conviene leggere. */
export const passiGiusti = (N, buoni) => Math.max(0, Math.round(Math.PI / (4 * angoloRicerca(N, buoni)) - 0.5));
/** Le ampiezze, reali, dall'inizio: a ogni passo prima si cambia segno alle soluzioni, poi ci si ribalta attorno alla
 * media. Ogni voce dice il gesto, le ampiezze che ne escono e la media attorno a cui si è lavorato. */
export function ampiezzeRicerca(N, soluzioni, passi) {
    const e = new Set(soluzioni),
        media = a => a.reduce((s, v) => s + v, 0) / N,
        via = [{ gesto: 'partenza', ampiezze: new Array(N).fill(1 / Math.sqrt(N)), media: 1 / Math.sqrt(N) }];
    for (let k = 0; k < passi; k++) {
        const segnate = via.at(-1).ampiezze.map((v, i) => (e.has(i) ? -v : v)),
            m = media(segnate);
        via.push({ gesto: 'segno', ampiezze: segnate, media: m });
        via.push({ gesto: 'media', ampiezze: segnate.map(v => 2 * m - v), media: m });
    }
    return via;
}
/** Le domande in media quando il numero di soluzioni è ignoto, con i tetti che crescono di 6/5 (M. Boyer, G. Brassard,
 * P. Høyer, A. Tapp). Il conto è esatto: si sommano i casi in cui si arriva a ogni tentativo. */
export function senzaSapere(N, buoni) {
    const L = 6 / 5;
    let tetto = 1,
        vivi = 1,
        domande = 0;
    for (let giro = 0; giro < 400 && vivi > 1e-12; giro++) {
        const quanti = Math.ceil(tetto),
            bene = Array.from({ length: quanti }, (_, k) => riuscita(N, buoni, k)).reduce((s, v) => s + v, 0) / quanti;
        // k passi interrogano la scatola k volte, e una volta in più per controllare la lettura
        domande += vivi * ((quanti - 1) / 2 + 1);
        vivi *= 1 - bene;
        tetto = Math.min(L * tetto, Math.sqrt(N));
    }
    return domande;
}
/** Una corsa di quel procedimento: i passi tentati e la lettura di ogni volta, fino alla soluzione. */
export function corsaSenzaSapere(N, buoni, seme = 1) {
    const caso = generatore(seme),
        via = [];
    for (let tetto = 1; via.length < 200; tetto = Math.min((6 / 5) * tetto, Math.sqrt(N))) {
        const k = Math.floor(caso() * Math.ceil(tetto)),
            bene = caso() < riuscita(N, buoni, k);
        via.push({ passi: k, bene });
        if (bene) break;
    }
    return via;
}

const X = q => ({ p: 'X', con: [], su: [q] }),
    H = q => ({ p: 'H', con: [], su: [q] }),
    /** Un segno meno sulla sola configurazione tutta accesa. */
    meno = fili => ({ p: 'Z', con: fili.slice(0, -1), su: fili.slice(-1) });
/** Le porte che cambiano segno a una sola configurazione dei qubit elencati, dal meno significativo. */
export const segnaUna = (fili, quale) => {
    const spenti = fili.filter((_, j) => !((quale >> j) & 1));
    return [...spenti.map(X), meno(fili), ...spenti.map(X)];
};
/** Il ribaltamento attorno alla media: H, un segno su tutto spento, H. A meno di un segno comune. */
export const ribalta = fili => [...fili.map(H), ...segnaUna(fili, 0), ...fili.map(H)];
/** Il circuito intero su n qubit: H su tutti, poi k passi. */
export function circuitoRicerca(n, soluzioni, k) {
    const fili = Array.from({ length: n }, (_, q) => q),
        passo = [...soluzioni.flatMap(s => segnaUna(fili, s)), ...ribalta(fili)];
    return circuito(n, [...fili.map(H), ...Array.from({ length: k }, () => passo).flat()]);
}

/** Una formula fatta di clausole, come «a ¬b», cioè a oppure non b: le lettere sono a, b, c, … e a è il qubit più alto. */
export const leggiClausole = (clausole, n) =>
    clausole.map(t =>
        t.split(/\s+/).map(v => {
            const nega = v.startsWith('¬'),
                q = n - 1 - (v.at(-1).charCodeAt(0) - 97);
            if (!(q >= 0 && q < n)) throw Error('Lettera fuori dalla formula: ' + v);
            return { q, nega };
        })
    );
export const soddisfatta = (F, x) => F.every(c => c.some(({ q, nega }) => Boolean((x >> q) & 1) !== nega));
export const soluzioniDi = (F, n) => Array.from({ length: 2 ** n }, (_, x) => x).filter(x => soddisfatta(F, x));
/** La formula come scatola: un qubit di servizio per clausola, un segno se sono tutte vere, e tutto si disfa. Le variabili
 * stanno sui qubit alti; `parti` dice dove finiscono calcolo e segno. */
export function circuitoClausole(F, n) {
    const m = F.length,
        calcola = F.flatMap((c, j) => {
            // una clausola è falsa solo se tutte le sue lettere lo sono: il servizio parte da 1 e in quel caso si spegne
            const giu = c.filter(l => !l.nega).map(l => X(l.q + m));
            return [X(j), ...giu, { p: 'X', con: c.map(l => l.q + m), su: [j] }, ...giu];
        }),
        segno = [meno(Array.from({ length: m }, (_, j) => j))],
        porte = [...calcola, ...segno, ...calcola.toReversed()];
    return { ...circuito(n + m, porte), parti: [calcola.length, calcola.length + segno.length] };
}

/** Il numero di casi oltre il quale la ricerca quantistica finisce prima. `classiche` e `quantistiche` sono le domande al
 * secondo delle due macchine; in media quella ordinaria ne fa N/2, l'altra π/4·√N. */
export function pareggio(classiche, quantistiche) {
    const N = ((Math.PI / 2) * (classiche / quantistiche)) ** 2;
    return { N, secondi: N / 2 / classiche };
}
export const tempi = (N, classiche, quantistiche) => ({
    ordinario: N / 2 / classiche,
    quantistico: ((Math.PI / 4) * Math.sqrt(N)) / quantistiche
});
