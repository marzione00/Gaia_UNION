/** La memoria cache (3.9.0): un indirizzo diviso in tre parti, una cache che si riempie accesso dopo accesso, le ragioni
 * di ogni mancato. */

/** Le tre parti di un indirizzo: il blocco cercato, l'insieme in cui cercarlo, il byte dentro il blocco. */
export function scomponi(indirizzo, { blocco, insiemi }) {
    const numero = Math.floor(indirizzo / blocco);
    return { scarto: indirizzo % blocco, insieme: numero % insiemi, etichetta: Math.floor(numero / insiemi), numero };
}
/** Quanti bit ha ciascuna parte, con indirizzi di `bit` bit. */
export function campi({ blocco, insiemi }, bit) {
    const s = Math.log2(insiemi),
        b = Math.log2(blocco);
    return { etichetta: bit - s - b, insieme: s, scarto: b };
}

/** Segue una fila di indirizzi. `vie` è quanti blocchi stanno in un insieme; `politica` dice chi esce, `lru` il meno usato di
 * recente e `fifo` il più vecchio. Un mancato è `obbligatorio` alla prima visita del blocco, `capacita` se mancherebbe
 * anche in una cache della stessa grandezza senza insiemi, `conflitto` altrimenti. */
export function segui(indirizzi, { blocco, insiemi, vie, politica = 'lru' }) {
    const cache = Array.from({ length: insiemi }, () => []),
        visti = new Set(),
        intera = [],
        passi = [];
    let presi = 0;
    indirizzi.forEach((indirizzo, k) => {
        const parti = scomponi(indirizzo, { blocco, insiemi }),
            posto = cache[parti.insieme],
            trovato = posto.findIndex(x => x.etichetta === parti.etichetta),
            nellIntera = intera.indexOf(parti.numero);
        let esito = 'preso',
            esce = null,
            via = trovato;
        if (trovato < 0) {
            esito = !visti.has(parti.numero) ? 'obbligatorio' : nellIntera < 0 ? 'capacita' : 'conflitto';
            via = posto.length;
            if (posto.length === vie) {
                const campo = politica === 'fifo' ? 'entrato' : 'usato';
                via = posto.reduce((m, x, i) => (x[campo] < posto[m][campo] ? i : m), 0);
                esce = posto[via].numero;
            }
            posto[via] = { etichetta: parti.etichetta, numero: parti.numero, entrato: k, usato: k };
        } else {
            presi++;
            posto[trovato].usato = k;
        }
        visti.add(parti.numero);
        if (nellIntera >= 0) intera.splice(nellIntera, 1);
        intera.push(parti.numero);
        if (intera.length > insiemi * vie) intera.shift();
        passi.push({ indirizzo, ...parti, esito, via, esce, presi, stato: cache.map(s => s.map(x => x.numero)) });
    });
    return passi;
}
/** Quanti accessi vanno a segno e quanti mancano, per ragione. */
export function bilancio(passi) {
    const b = { preso: 0, obbligatorio: 0, capacita: 0, conflitto: 0 };
    for (const p of passi) b[p.esito]++;
    return { ...b, mancati: passi.length - b.preso, quota: passi.length ? (passi.length - b.preso) / passi.length : 0 };
}
/** Il tempo medio di accesso: ogni livello costa sempre il suo tempo, e chi manca paga anche il seguente. I livelli sono
 * `{ tempo, mancati }`, dal più vicino; dopo l'ultimo c'è la memoria. */
export const tempoMedio = (livelli, memoria) => livelli.reduceRight((dopo, l) => l.tempo + l.mancati * dopo, memoria);

/** Gli indirizzi toccati visitando una tabella di `righe` per `colonne`, memorizzata per righe. */
export const ORDINI = {
    righe: (R, C) => Array.from({ length: R * C }, (_, k) => k),
    colonne: (R, C) => Array.from({ length: R * C }, (_, k) => (k % R) * C + Math.floor(k / R)),
    /** A quadretti di lato `lato`: prima un quadretto intero, poi il seguente. */
    quadretti(R, C, lato = 4) {
        const via = [];
        for (let r = 0; r < R; r += lato)
            for (let c = 0; c < C; c += lato)
                for (let i = r; i < Math.min(R, r + lato); i++)
                    for (let j = c; j < Math.min(C, c + lato); j++) via.push(i * C + j);
        return via;
    }
};
export const tabella = (ordine, righe, colonne, byte, lato) => ORDINI[ordine](righe, colonne, lato).map(k => k * byte);
