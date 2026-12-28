/** Grandezze da misurare su un qubit (3.16.0). Ogni matrice hermitiana 2×2 è m·I + r·σ: un numero e un vettore, che dà
 * l'asse e lo scarto. Lo stato è il suo punto sulla sfera di Bloch. */
import { ruota, scalare } from '../bloch.js';
import { generatore } from '../probabilita.js';

export const croce = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
export const lungo = v => Math.hypot(...v);
/** La grandezza che appartiene a una matrice hermitiana [[a, b − ic], [b + ic, d]]. */
export const daMatrice = (a, b, c, d) => ({ m: (a + d) / 2, r: [b, c, (a - d) / 2] });
/** I due valori che lo strumento può scrivere, e le direzioni in cui la risposta è sicura. */
export function valoriDi({ m, r }) {
    const l = lungo(r),
        asse = l < 1e-12 ? [0, 0, 1] : r.map(v => v / l);
    return { valori: [m + l, m - l], assi: [asse, asse.map(v => -v)] };
}
/** Le letture di una grandezza su uno stato: probabilità dei due valori, media e deviazione. */
export function letture(A, n) {
    const { valori, assi } = valoriDi(A),
        p = (1 + scalare(assi[0], n)) / 2,
        media = A.m + scalare(A.r, n);
    return {
        valori,
        quote: [p, 1 - p],
        media,
        devia: Math.sqrt(Math.max(0, lungo(A.r) ** 2 - scalare(A.r, n) ** 2))
    };
}
/** Le letture di `quante` sistemi preparati allo stesso modo. */
export function leggi(A, n, quante, seme = 1) {
    const { valori, quote } = letture(A, n),
        r = generatore(seme);
    return Array.from({ length: quante }, () => (r() < quote[0] ? valori[0] : valori[1]));
}
/** Il commutatore AB − BA vale 2i (r×s)·σ: qui il vettore r×s, nullo se le due grandezze vanno d'accordo. */
export const disaccordo = (A, B) => croce(A.r, B.r);
/** Il prodotto delle deviazioni e il limite sotto cui non può scendere, metà del modulo della media del commutatore. */
export const incertezza = (A, B, n) => ({
    prodotto: letture(A, n).devia * letture(B, n).devia,
    limite: Math.abs(scalare(disaccordo(A, B), n))
});
/** Strumenti in fila lungo gli assi dati: a ogni tappa la probabilità di ogni storia di esiti, scritta con + e −. */
export function storie(n, assi) {
    let tappe = [{ storia: '', p: 1, n }];
    for (const a of assi)
        tappe = tappe.flatMap(({ storia, p, n: qui }) => {
            const su = (1 + scalare(a, qui)) / 2;
            return [
                { storia: storia + '+', p: p * su, n: a },
                { storia: storia + '−', p: p * (1 - su), n: a.map(v => -v) }
            ];
        });
    return tappe;
}
/** Lo stato dopo un tempo t con energia h·σ (in unità in cui ħ vale 1): gira attorno ad h di un angolo 2|h|t. */
export function evolvi(n, h, t) {
    const l = lungo(h);
    return l < 1e-12
        ? [...n]
        : ruota(
              n,
              h.map(v => v / l),
              2 * l * t
          );
}
/** Un qubit spinto da un'onda di frequenza quasi giusta: la probabilità di trovarlo in |1⟩ dopo un tempo t. `spinta` è la
 * forza dell'onda e `scarto` l'errore di frequenza, tutti e due in giri al microsecondo; t in microsecondi. */
export function spinto(spinta, scarto, t) {
    const tutto = Math.hypot(spinta, scarto);
    return tutto < 1e-12 ? 0 : (spinta / tutto) ** 2 * Math.sin(Math.PI * tutto * t) ** 2;
}
