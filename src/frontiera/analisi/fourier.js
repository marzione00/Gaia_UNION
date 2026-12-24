/** Onde di periodo 2π e i loro coefficienti di Fourier. */

const { PI, abs, sin, cos, floor, round } = Math;
/** Il punto di [−π, π) che corrisponde a x. */
const nelPeriodo = x => x - 2 * PI * floor((x + PI) / (2 * PI));

/** Per ogni onda: la funzione `f`, i coefficienti `a(n)` di cos(nx) e `b(n)` di sin(nx), con a(0)/2 per la media, e
 * `media2`, la media del quadrato. */
export const ONDE = {
    quadra: {
        f: x => Math.sign(sin(x)),
        a: () => 0,
        b: n => (n % 2 ? 4 / (PI * n) : 0),
        media2: 1
    },
    dente: {
        f: x => {
            const y = nelPeriodo(x);
            return abs(abs(y) - PI) < 1e-9 ? 0 : y;
        },
        a: () => 0,
        b: n => (2 * (n % 2 ? 1 : -1)) / n,
        media2: PI ** 2 / 3
    },
    triangolo: {
        f: x => abs(nelPeriodo(x)),
        a: n => (n === 0 ? PI : n % 2 ? -4 / (PI * n * n) : 0),
        b: () => 0,
        media2: PI ** 2 / 3
    },
    impulso: {
        f: x => {
            const y = abs(x - 2 * PI * round(x / (2 * PI)));
            return abs(y - PI / 6) < 1e-9 ? 0.5 : +(y < PI / 6);
        },
        a: n => (n === 0 ? 1 / 3 : (2 * sin((n * PI) / 6)) / (n * PI)),
        b: () => 0,
        media2: 1 / 6
    }
};

const sommaDelle = (N, termine) => {
    let s = 0;
    for (let n = 1; n <= N; n++) s += termine(n);
    return s;
};

/** La somma delle prime N armoniche. */
export const armoniche = (nome, N) => x => {
    const { a, b } = ONDE[nome];
    return a(0) / 2 + sommaDelle(N, n => a(n) * cos(n * x) + b(n) * sin(n * x));
};
/** La parte della media del quadrato raccolta dalle prime N armoniche. */
export const quota = (nome, N) => {
    const { a, b, media2 } = ONDE[nome];
    return (a(0) ** 2 / 4 + sommaDelle(N, n => (a(n) ** 2 + b(n) ** 2) / 2)) / media2;
};
