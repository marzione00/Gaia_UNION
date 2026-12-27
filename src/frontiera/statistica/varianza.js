/** Analisi della varianza (3.13.0): la dispersione totale divisa fra i gruppi e dentro i gruppi, con un fattore, con i
 * blocchi, con due fattori e la loro interazione. */
import { media, somma } from './descrivi.js';
import { effe, student } from './distribuzioni.js';
import { scelteDi } from './verifica.js';

const quadrati = (v, m = media(v)) => somma(v.map(x => (x - m) ** 2)),
    voce = (sq, gradi, resto, gradiResto) => {
        const F = sq / gradi / (resto / gradiResto);
        return { sq, gradi, mq: sq / gradi, F, p: 1 - effe.F(F, gradi, gradiResto) };
    };

/** Un fattore: una lista di dati per ogni gruppo. */
export function anova(gruppi) {
    const tutti = gruppi.flat(),
        m = media(tutti),
        medie = gruppi.map(media),
        fra = somma(gruppi.map((g, i) => g.length * (medie[i] - m) ** 2)),
        dentro = somma(gruppi.map((g, i) => quadrati(g, medie[i]))),
        gradi = tutti.length - gruppi.length;
    return {
        media: m,
        medie,
        totale: quadrati(tutti),
        fra: voce(fra, gruppi.length - 1, dentro, gradi),
        dentro: { sq: dentro, gradi, mq: dentro / gradi },
        quota: fra / (fra + dentro)
    };
}
/** Un dato per ogni trattamento in ogni blocco: `T[blocco][trattamento]`. */
export function blocchi(T) {
    const [b, k] = [T.length, T[0].length],
        m = media(T.flat()),
        trattamenti = T[0].map((_, j) => media(T.map(r => r[j]))),
        sqT = b * quadrati(trattamenti, m),
        sqB = k * quadrati(T.map(media), m),
        resto = quadrati(T.flat(), m) - sqT - sqB,
        gradi = (b - 1) * (k - 1);
    return {
        medie: trattamenti,
        trattamenti: voce(sqT, k - 1, resto, gradi),
        blocchi: voce(sqB, b - 1, resto, gradi),
        resto: { sq: resto, gradi, mq: resto / gradi }
    };
}
/** Due fattori con lo stesso numero di dati in ogni casella: `C[i][j]` è la lista dei dati. Con un dato solo per casella
 * l'interazione fa da resto e manca dalla tavola. */
export function dueFattori(C) {
    const [a, b, n] = [C.length, C[0].length, C[0][0].length],
        m = media(C.flat(2)),
        celle = C.map(r => r.map(media)),
        righe = celle.map(media),
        colonne = celle[0].map((_, j) => media(celle.map(r => r[j]))),
        sqA = b * n * quadrati(righe, m),
        sqB = a * n * quadrati(colonne, m),
        sqAB = n * somma(celle.flatMap((r, i) => r.map((x, j) => (x - righe[i] - colonne[j] + m) ** 2))),
        resto = somma(C.flatMap((r, i) => r.map((v, j) => quadrati(v, celle[i][j])))),
        gradi = a * b * (n - 1);
    return {
        media: m,
        celle,
        righe,
        colonne,
        A: voce(sqA, a - 1, resto, gradi),
        B: voce(sqB, b - 1, resto, gradi),
        AB: voce(sqAB, (a - 1) * (b - 1), resto, gradi),
        resto: { sq: resto, gradi, mq: resto / gradi }
    };
}
/** Tutti i confronti a coppie dopo un'analisi, con la dispersione comune e la correzione di Holm sui p. */
export function coppie(gruppi) {
    const A = anova(gruppi),
        voci = [];
    gruppi.forEach((g, i) =>
        gruppi.slice(i + 1).forEach((h, k) => {
            const d = A.medie[i] - A.medie[i + 1 + k],
                errore = Math.sqrt(A.dentro.mq * (1 / g.length + 1 / h.length)),
                t = d / errore;
            voci.push({ i, j: i + 1 + k, d, errore, t, p: 2 * student.F(-Math.abs(t), A.dentro.gradi) });
        })
    );
    const m = scelteDi(gruppi.length, 2);
    let finora = 0;
    [...voci]
        .sort((x, y) => x.p - y.p)
        .forEach((v, posto) => {
            finora = Math.min(1, Math.max(finora, v.p * (m - posto)));
            v.corretto = finora;
        });
    return voci;
}
