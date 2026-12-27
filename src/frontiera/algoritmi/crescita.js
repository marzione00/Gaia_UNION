/** Il costo degli algoritmi (3.10.0): funzioni che crescono, livelli di una ricorrenza, una lista che raddoppia. */

/** Le crescite che si incontrano più spesso, dalla più lenta. `tex` è la scrittura in formula. */
export const CRESCITE = {
    log: { f: n => Math.log2(n), tex: '\\log_2 n' },
    radice: { f: Math.sqrt, tex: '\\sqrt n' },
    lineare: { f: n => n, tex: 'n' },
    nlogn: { f: n => n * Math.log2(n), tex: 'n\\log_2 n' },
    quadrato: { f: n => n * n, tex: 'n^2' },
    cubo: { f: n => n ** 3, tex: 'n^3' },
    esponenziale: { f: n => 2 ** n, tex: '2^n' }
};
/** Il più grande n che si tratta entro `passi` operazioni, se ne servono `fattore`·f(n). */
export function finoA(crescita, passi, fattore = 1) {
    const { f } = CRESCITE[crescita];
    let [a, b] = [1, 2];
    if (fattore * f(1) > passi) return 0;
    while (fattore * f(b) <= passi && b < 1e18) [a, b] = [b, b * 2];
    while (b - a > 1) {
        const m = Math.floor((a + b) / 2);
        if (m === a || m === b) break;
        if (fattore * f(m) <= passi) a = m;
        else b = m;
    }
    return a;
}
/** Da quale n in poi la prima crescita, con il suo fattore, costa meno della seconda, guardando fino a `limite`. */
export function sorpasso([p, cp], [q, cq], limite = 1e6) {
    for (let n = 2; n <= limite; n++) if (cp * CRESCITE[p].f(n) < cq * CRESCITE[q].f(n)) return n;
    return null;
}

/** I livelli di T(n) = a·T(n/b) + n^p, con T(1) = 1: quanti nodi, quanto è grande ciascuno, quanto lavoro fanno insieme. */
export function albero({ a, b, p, n }) {
    const via = [];
    for (let k = 0, m = n; ; k++, m /= b) {
        via.push({ nodi: a ** k, grande: m, lavoro: a ** k * (m <= 1 ? 1 : m ** p) });
        if (m <= 1) return { livelli: via, totale: via.reduce((s, l) => s + l.lavoro, 0) };
    }
}
/** Il teorema principale per T(n) = a·T(n/b) + n^p: chi vince fra le foglie, la radice e il pareggio. */
export function principale({ a, b, p }) {
    const c = Math.log(a) / Math.log(b);
    if (Math.abs(c - p) < 1e-9) return { caso: 'pari', c };
    return { caso: c > p ? 'foglie' : 'radice', c };
}

/** Una lista che cresce di un elemento alla volta. Quando è piena se ne prende una più grande e si copia tutto: `crescita`
 * dice come, `doppio` oppure un numero di posti in più. Ogni passo ha il costo e il totale fino a lì. */
export function allunga(quanti, crescita = 'doppio', inizio = 1) {
    let posti = inizio,
        totale = 0;
    return Array.from({ length: quanti }, (_, k) => {
        const copiati = k === posti ? k : 0;
        if (copiati) posti = crescita === 'doppio' ? posti * 2 : posti + crescita;
        const costo = 1 + copiati;
        totale += costo;
        return { n: k + 1, posti, copiati, costo, totale, medio: totale / (k + 1) };
    });
}
/** L'esponente che spiega una serie di misure: la pendenza della retta sui logaritmi, con il fattore davanti. */
export function esponente(misure) {
    const P = misure.map(([n, t]) => [Math.log(n), Math.log(t)]),
        media = k => P.reduce((s, p) => s + p[k], 0) / P.length,
        [mx, my] = [media(0), media(1)],
        pendenza = P.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / P.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    return { pendenza, fattore: Math.exp(my - pendenza * mx) };
}
