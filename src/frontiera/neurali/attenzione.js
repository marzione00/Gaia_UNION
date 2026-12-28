/** L'attenzione (3.15.0): ogni posto fa una domanda, la confronta con le chiavi degli altri e raccoglie i loro contenuti in
 * proporzione alla somiglianza. Le tabelle sono elenchi di righe, una per posto. */
import { morbide, scalare } from '../apprendimento/classifica.js';
import { reteDelSeguito } from './pesi.js';

/** Righe per tabella. */
export const per = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, i) => s + v * B[i][j], 0)));

/** I pesi di ogni posto su tutti gli altri e ciò che ne risulta. Con `cieca` ogni posto vede soltanto sé stesso e quelli
 * prima; `scala` divide i confronti, di solito per la radice della lunghezza delle chiavi. */
export function attenzione(Q, K, V, { cieca = false, scala = Math.sqrt(K[0].length) } = {}) {
    const confronti = Q.map((q, i) => K.map((k, j) => (cieca && j > i ? -Infinity : scalare(q, k) / scala))),
        pesi = confronti.map(r => {
            const vede = r.filter(v => v > -Infinity),
                p = morbide(vede);
            return r.map((v, j) => (v > -Infinity ? p[r.slice(0, j).filter(u => u > -Infinity).length] : 0));
        });
    return { confronti, pesi, esce: per(pesi, V) };
}
/** Il segno di un posto fatto di onde: coppie di seno e coseno con periodi sempre più lunghi. */
export const onde = (posto, lunga, base = 10000) =>
    Array.from({ length: lunga }, (_, k) => {
        const t = posto / base ** ((2 * Math.floor(k / 2)) / lunga);
        return k % 2 ? Math.cos(t) : Math.sin(t);
    });
/** I pesi di un blocco completo, per chi li vuole contare: `d` numeri per parola, uno strato denso largo `denso`. Il numero
 * delle teste è indifferente, perché si dividono fra loro i `d` numeri. */
export function contaBlocco({ d, denso = 4 * d }) {
    const attenzione = 4 * d * (d + 1),
        rete = 2 * d * denso + denso + d,
        norme = 4 * d;
    return { attenzione, rete, norme, totale: attenzione + rete + norme };
}
/** La rete addestrata a continuare un pezzo già visto: per ogni posto le quote del simbolo che segue, e le due mappe. */
export function continua(simboli, rete = reteDelSeguito()) {
    let h = simboli.map((s, i) => rete.simboli[s].map((v, k) => v + rete.posti[i][k]));
    const mappe = [];
    for (const { Q, K, V, O } of rete.teste) {
        const A = attenzione(per(h, Q), per(h, K), per(h, V), { cieca: true }),
            porta = per(A.esce, O);
        mappe.push(A.pesi);
        h = h.map((r, i) => r.map((v, k) => v + porta[i][k]));
    }
    return { quote: per(h, rete.fine).map(r => morbide(Array.from(r))), mappe };
}
