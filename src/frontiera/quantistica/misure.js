/** Misurare (3.16.0): la porta di misura su un qubit qualunque di un registro, la misura in una base girata, due stati da
 * distinguere, una copia impossibile. Gli stati di più qubit sono quelli di circuiti.js. */
import { generatore } from '../probabilita.js';

/** La misura del solo qubit q: per ogni esito la probabilità e lo stato che resta, null se l'esito è impossibile. */
export function misuraUno(s, q) {
    return [0, 1].map(esito => {
        const re = s.re.slice(),
            im = s.im.slice();
        let p = 0;
        for (let i = 0; i < re.length; i++) {
            if (((i >> q) & 1) === esito) p += re[i] ** 2 + im[i] ** 2;
            else re[i] = im[i] = 0;
        }
        if (p < 1e-12) return { esito, p: 0, stato: null };
        const n = Math.sqrt(p);
        return { esito, p, stato: { n: s.n, re: re.map(v => v / n), im: im.map(v => v / n) } };
    });
}
/** Misure in fila, una per ogni qubit dell'elenco: i passaggi, con l'esito uscito, la sua probabilità e lo stato dopo. */
export function inFila(s, quali, seme = 1) {
    const r = generatore(seme);
    let qui = s;
    return quali.map(q => {
        const [zero, uno] = misuraUno(qui, q),
            m = r() < zero.p ? zero : uno;
        qui = m.stato;
        return { q, ...m };
    });
}
/** Uno stato con ampiezze reali come direzione nel piano, a `stato` gradi da |0⟩, misurato con assi girati di `asse` gradi:
 * le due probabilità, cioè i quadrati delle due proiezioni. */
export function proiezioni(stato, asse) {
    const d = ((stato - asse) * Math.PI) / 180;
    return [Math.cos(d) ** 2, Math.sin(d) ** 2];
}
/** La probabilità di attraversare una fila di filtri, ognuno con il suo angolo in gradi, per chi parte dalla direzione
 * `stato`. */
export const attraverso = (stato, filtri) =>
    filtri.reduce(({ p, qui }, f) => ({ p: p * proiezioni(qui, f)[0], qui: f }), { p: 1, qui: stato }).p;

/** Due stati a `apertura` gradi, messi a cavallo della direzione zero; il primo arriva con frequenza `quota`. Si misura con
 * assi perpendicolari girati di `asse` gradi e si risponde «il primo» quando esce il primo asse. */
export function sbaglia(apertura, asse, quota = 0.5) {
    const [a] = proiezioni(-apertura / 2, asse),
        [b] = proiezioni(apertura / 2, asse);
    return quota * (1 - a) + (1 - quota) * b;
}
/** Il minimo errore possibile fra due stati, di C. Helstrom, e l'asse che lo raggiunge. */
export function minimo(apertura, quota = 0.5) {
    const c = Math.cos((apertura * Math.PI) / 180),
        errore = (1 - Math.sqrt(1 - 4 * quota * (1 - quota) * c * c)) / 2,
        d = (apertura * Math.PI) / 180,
        asse = (Math.atan2(-Math.sin(d), (2 * quota - 1) * Math.cos(d)) * 90) / Math.PI;
    return { errore, asse };
}
/** Quante volte si può rispondere senza mai sbagliare, dicendo «non so» in tutti gli altri casi, per due stati ugualmente
 * frequenti. */
export const senzaErrori = apertura => 1 - Math.cos((apertura * Math.PI) / 180);

/** Copiare con un CNOT lo stato a `stato` gradi da |0⟩: le ampiezze ottenute, quelle di due copie vere, e quanto si
 * somigliano, cioè la probabilità che le due vengano confuse. */
export function copia(stato) {
    const a = Math.cos((stato * Math.PI) / 180),
        b = Math.sin((stato * Math.PI) / 180),
        ottenuta = [a, 0, 0, b],
        voluta = [a * a, a * b, a * b, b * b];
    return { ottenuta, voluta, somiglia: ottenuta.reduce((s, v, i) => s + v * voluta[i], 0) ** 2 };
}
/** Quante prove servono perché l'errore tipico di una probabilità attorno a p sia `errore`. */
export const quanteProve = (p, errore) => Math.ceil((p * (1 - p)) / errore ** 2 - 1e-9);
