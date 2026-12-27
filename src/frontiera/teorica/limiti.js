/** I limiti del calcolo (3.11.0): tessere da accostare, programmi fermati allo scadere del tempo, una tabella di risposte
 * con la sua diagonale, file di caselle che cambiano tutte insieme. */

/** Le due file che si leggono accostando le tessere `[sopra, sotto]` nell'ordine dato, e se finora vanno d'accordo. */
export function accosta(tessere, ordine) {
    const sopra = ordine.map(k => tessere[k][0]).join(''),
        sotto = ordine.map(k => tessere[k][1]).join(''),
        comune = Math.min(sopra.length, sotto.length);
    return {
        sopra,
        sotto,
        accordo: sopra.slice(0, comune) === sotto.slice(0, comune),
        uguali: ordine.length > 0 && sopra === sotto
    };
}
/** Cerca la fila più corta di tessere con sopra e sotto uguali. Si ricorda soltanto ciò che avanza da una parte. Restituisce
 * l'ordine, oppure `null`; `finita` è vera se i resti possibili sono finiti, e allora la risposta «nessuna» è certa. */
export function cercaTessere(tessere, massimo = 20000) {
    const visti = new Set(),
        coda = [{ avanza: '', chi: 0, ordine: [] }];
    let guardati = 0;
    for (let i = 0; i < coda.length; i++) {
        const { avanza, chi, ordine } = coda[i];
        for (let k = 0; k < tessere.length; k++) {
            let [a, b] = tessere[k];
            if (chi > 0) a = avanza + a;
            if (chi < 0) b = avanza + b;
            const n = Math.min(a.length, b.length);
            if (a.slice(0, n) !== b.slice(0, n)) continue;
            const via = [...ordine, k];
            if (a.length === b.length) return { ordine: via, guardati, finita: true };
            const resto = a.length > b.length ? [a.slice(n), 1] : [b.slice(n), -1],
                nome = resto.join();
            if (visti.has(nome)) continue;
            visti.add(nome);
            if (++guardati >= massimo) return { ordine: null, guardati, finita: false };
            coda.push({ avanza: resto[0], chi: resto[1], ordine: via });
        }
    }
    return { ordine: null, guardati, finita: true };
}

/** La strada di Collatz: metà se il numero è pari, il triplo più uno se è dispari, fino a 1 o allo scadere dei passi. */
export function collatz(n, massimo = 1000) {
    const via = [n];
    while (via.at(-1) !== 1 && via.length <= massimo) {
        const x = via.at(-1);
        via.push(x % 2 ? 3 * x + 1 : x / 2);
    }
    return { via, ferma: via.at(-1) === 1, passi: via.length - 1, cima: Math.max(...via) };
}
/** Per ogni partenza da 1 a `quante`, il numero di passi, oppure `null` se il tempo scade prima. */
export const conTempo = (quante, tempo) =>
    Array.from({ length: quante }, (_, k) => {
        const { ferma, passi } = collatz(k + 1, tempo);
        return ferma ? passi : null;
    });

/** La riga che cambia ogni casella della diagonale: è diversa da ogni riga della tabella. */
export const contraria = T => T.map((r, k) => 1 - r[k]);
/** Dove una riga differisce da ciascuna riga della tabella: il primo posto, o -1 se sono uguali. */
export const doveDifferisce = (T, riga) => T.map(r => r.findIndex((v, k) => v !== riga[k]));

/** Una fila di caselle che si aggiornano insieme: `regola` è il numero da 0 a 255 i cui otto bit dicono il nuovo valore per
 * ciascuna terna (sinistra, se stessa, destra), dalla terna 111 alla 000. Oltre i bordi ci sono zeri. */
export function cellule(regola, partenza, passi) {
    const righe = [partenza];
    for (let t = 0; t < passi; t++) {
        const r = righe.at(-1);
        righe.push(r.map((_, i) => (regola >> (4 * (r[i - 1] ?? 0) + 2 * r[i] + (r[i + 1] ?? 0))) & 1));
    }
    return righe;
}
