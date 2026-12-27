/** Imparare e controllare (3.14.0): polinomi con un freno, errore sui dati visti e su quelli nuovi, parti a rotazione,
 * distorsione e varianza misurate rifacendo l'esperimento, scelte fatte guardando la risposta. */
import { generatore } from '../probabilita.js';
import { media, somma } from '../statistica/descrivi.js';
import { estraiNormale, mescola } from '../statistica/estrai.js';
import { adatta } from '../statistica/modello.js';

/** Le potenze di x riportata fra −1 e 1, così i gradi alti restano calcolabili. */
const potenze = (x, grado, [a, b]) => {
    const t = (2 * x - a - b) / (b - a);
    return Array.from({ length: grado + 1 }, (_, k) => t ** k);
};
/** Un polinomio che rende minima la somma degli scarti al quadrato più `freno` volte la somma dei quadrati dei coefficienti,
 * esclusa la costante. Il freno entra come righe di dati in più. Restituisce anche la funzione. */
export function polinomio(x, y, grado, { freno = 0, estremi = [0, 1] } = {}) {
    const X = x.map(v => potenze(v, grado, estremi)),
        w = [...y];
    if (freno > 0)
        for (let k = 1; k <= grado; k++) {
            X.push(Array.from({ length: grado + 1 }, (_, j) => (j === k ? Math.sqrt(freno) : 0)));
            w.push(0);
        }
    const M = adatta(X, w);
    if (!M) return null;
    const f = v => somma(potenze(v, grado, estremi).map((p, j) => p * M.b[j]));
    return { b: M.b, f };
}
/** Quanto sbaglia una funzione, in media, al quadrato. */
export const erroreDi = (f, x, y) => media(x.map((v, i) => (y[i] - f(v)) ** 2));

/** Per ogni osservazione, il numero della parte a cui appartiene: k parti di grandezza quasi uguale, a sorte. */
export function parti(n, k, seme = 1) {
    const ordine = mescola(
            Array.from({ length: n }, (_, i) => i),
            generatore(seme)
        ),
        parte = new Array(n);
    ordine.forEach((i, posto) => (parte[i] = posto % k));
    return parte;
}
/** A turno una parte resta fuori: si adatta sulle altre e si misura su quella. `impara(x, y)` restituisce una funzione. */
export function aRotazione(x, y, parte, impara) {
    const k = Math.max(...parte) + 1,
        errori = Array.from({ length: k }, (_, p) => {
            const dentro = i => parte[i] !== p,
                scegli = (v, chi) => v.filter((_, i) => chi(i)),
                f = impara(scegli(x, dentro), scegli(y, dentro));
            return erroreDi(
                f,
                scegli(x, i => !dentro(i)),
                scegli(y, i => !dentro(i))
            );
        }),
        m = media(errori);
    return { errori, media: m, incerto: Math.sqrt(somma(errori.map(e => (e - m) ** 2)) / (k - 1) / k) };
}
/** Rifà lo stesso esperimento molte volte, sugli stessi posti con rumore nuovo, e divide l'errore atteso nei suoi pezzi. */
export function scomponi({ vera, x, rumore, grado, freno = 0, volte = 200, seme = 1, punti = 61 }) {
    const r = generatore(seme),
        griglia = Array.from({ length: punti }, (_, k) => k / (punti - 1)),
        curve = Array.from({ length: volte }, () => {
            const { f } = polinomio(
                x,
                x.map(v => vera(v) + estraiNormale(r, 0, rumore)),
                grado,
                { freno }
            );
            return griglia.map(f);
        }),
        medie = griglia.map((_, j) => media(curve.map(c => c[j]))),
        distorsione = griglia.map((v, j) => (medie[j] - vera(v)) ** 2),
        varianza = griglia.map((_, j) => media(curve.map(c => (c[j] - medie[j]) ** 2)));
    return {
        griglia,
        curve,
        medie,
        distorsione: media(distorsione),
        varianza: media(varianza),
        rumore: rumore ** 2,
        totale: media(distorsione) + media(varianza) + rumore ** 2
    };
}
/** Quanto può scostarsi l'errore visto da quello vero, con probabilità 1 − delta, per il migliore di m modelli provati su n
 * casi: la disuguaglianza di Hoeffding, sommata sui modelli. */
export const scartoPossibile = (m, n, delta = 0.05) => Math.sqrt(Math.log((2 * m) / delta) / (2 * n));

/** Colonne di puro rumore ed etichette tirate a sorte. Si tengono le `tenute` colonne che più somigliano alla risposta,
 * scegliendole una volta sola su tutti i dati (`furba`) oppure daccapo dentro ogni giro (`onesta`); il classificatore
 * assegna il centro più vicino. Restituisce le due quote di risposte giuste. */
export function guarda({ n, colonne, tenute, k = 5, seme = 1 }) {
    const r = generatore(seme),
        y = mescola(
            Array.from({ length: n }, (_, i) => i % 2),
            r
        ),
        X = y.map(() => Array.from({ length: colonne }, () => estraiNormale(r))),
        parte = parti(n, k, seme + 1),
        tutti = y.map((_, i) => i),
        centro = (chi, j, c) => media(chi.filter(i => y[i] === c).map(i => X[i][j])),
        scelte = chi =>
            Array.from({ length: colonne }, (_, j) => [Math.abs(centro(chi, j, 0) - centro(chi, j, 1)), j])
                .sort((p, q) => q[0] - p[0])
                .slice(0, tenute)
                .map(([, j]) => j),
        prova = chiSceglie => {
            let giuste = 0;
            for (let p = 0; p < k; p++) {
                const dentro = tutti.filter(i => parte[i] !== p),
                    J = chiSceglie(dentro),
                    C = [0, 1].map(c => J.map(j => centro(dentro, j, c))),
                    d = (i, c) => somma(J.map((j, m) => (X[i][j] - C[c][m]) ** 2));
                giuste += tutti.filter(i => parte[i] === p && +(d(i, 1) < d(i, 0)) === y[i]).length;
            }
            return giuste / n;
        },
        tutte = scelte(tutti);
    return { furba: prova(() => tutte), onesta: prova(scelte), scelte: tutte };
}
