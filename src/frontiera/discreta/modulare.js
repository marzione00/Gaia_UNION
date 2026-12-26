/** Aritmetica modulare (3.8.0): resti, algoritmo di Euclide con i coefficienti di Bézout, inversi, potenze veloci, cicli
 * di una moltiplicazione, sistemi di congruenze. */

export const resto = (a, n) => ((a % n) + n) % n;
export function mcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return Math.abs(a);
}
/** I passi dell'algoritmo di Euclide: a = q·b + r a ogni riga, e alla fine d = x·a + y·b. */
export function euclide(a, b) {
    const passi = [];
    let [r0, r1, x0, x1, y0, y1] = [a, b, 1, 0, 0, 1];
    while (r1) {
        const q = Math.floor(r0 / r1);
        passi.push({ a: r0, b: r1, q, r: r0 - q * r1 });
        [r0, r1, x0, x1, y0, y1] = [r1, r0 - q * r1, x1, x0 - q * x1, y1, y0 - q * y1];
    }
    return { passi, d: r0, x: x0, y: y0 };
}
/** L'inverso di a modulo n, o null se a e n hanno un divisore comune. */
export function inverso(a, n) {
    const { d, x } = euclide(resto(a, n), n);
    return d === 1 ? resto(x, n) : null;
}
/** aᵉ modulo n per quadrati successivi, con le righe del conto: l'esponente si legge in binario da sinistra. */
export function potenza(a, e, n) {
    const N = BigInt(n),
        base = ((BigInt(a) % N) + N) % N,
        righe = [];
    let r = 1n % N;
    for (const cifra of e ? BigInt(e).toString(2) : '') {
        r = (r * r) % N;
        const quadrato = r;
        if (cifra === '1') r = (r * base) % N;
        righe.push({ cifra: Number(cifra), quadrato: Number(quadrato), valore: Number(r) });
    }
    return { valore: Number(r), righe };
}
/** Quanti numeri fra 1 e n sono primi con n. */
export const fi = n => Array.from({ length: n }, (_, k) => k + 1).filter(k => mcd(k, n) === 1).length;
/** Dopo quante potenze a torna a 1 modulo n, o null se non ci torna mai. */
export function ordine(a, n) {
    if (mcd(a, n) !== 1) return null;
    let k = 1;
    for (let x = resto(a, n); x !== 1 % n; x = (x * resto(a, n)) % n) k++;
    return k;
}
/** I cammini della mossa `passo` sui resti modulo n: ogni ciclo, e le code che ci entrano. */
export function cicli(n, passo) {
    const stato = Array(n).fill(0),
        trovati = [];
    for (let da = 0; da < n; da++) {
        const via = [];
        let x = da;
        while (!stato[x]) {
            stato[x] = 1;
            via.push(x);
            x = passo(x);
        }
        if (via.includes(x)) trovati.push(via.slice(via.indexOf(x)));
        via.forEach(v => (stato[v] = 2));
    }
    return trovati;
}
/** Il numero, modulo il prodotto, che ha i resti dati modulo numeri a due a due primi fra loro. */
export function cinese(coppie) {
    const N = coppie.reduce((p, [, n]) => p * n, 1);
    return {
        x: resto(
            coppie.reduce((s, [r, n]) => s + r * (N / n) * inverso(N / n, n), 0),
            N
        ),
        N
    };
}
