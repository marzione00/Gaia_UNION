/** Limiti trovati provando: la distanza δ che basta per una tolleranza ε, e l'indice da cui una successione resta vicina. */
import { funzione } from './espressioni.js';

const PROVE = 4000,
    DIMEZZAMENTI = 50;

/** Il più grande δ, fino a `raggio`, per cui |f(x) − L| < ε in ogni x diverso da c e distante meno di δ; zero se manca.
 * `lato` limita la ricerca a destra (1) o a sinistra (−1) di c. */
export function delta(f, c, L, eps, raggio, lato = 0) {
    const vicino = x => {
            const y = f(x);
            return Number.isFinite(y) && Math.abs(y - L) < eps;
        },
        buono = d => (lato < 0 || vicino(c + d)) && (lato > 0 || vicino(c - d));
    // Metà delle distanze cresce per potenze, per vedere anche ciò che accade vicinissimo a c.
    const distanze = Array.from({ length: PROVE }, (_, k) => [
        raggio * 10 ** (-9 * (1 - k / PROVE)),
        (raggio * (k + 1)) / PROVE
    ])
        .flat()
        .sort((a, b) => a - b);
    let bene = 0;
    for (const d of distanze) {
        if (buono(d)) {
            bene = d;
            continue;
        }
        if (!bene) return 0;
        let male = d;
        for (let k = 0; k < DIMEZZAMENTI; k++) {
            const mezzo = (bene + male) / 2;
            if (buono(mezzo)) bene = mezzo;
            else male = mezzo;
        }
        return bene;
    }
    return raggio;
}

/** I termini di una successione, oppure le sue somme parziali, da n = `da`. */
export function termini(testo, quanti, { da = 1, somme = false } = {}) {
    const f = funzione(testo, 'n');
    let somma = 0;
    return Array.from({ length: quanti }, (_, k) => {
        const a = f(da + k);
        somma += a;
        return somme ? somma : a;
    });
}

/** Il primo indice da cui tutti i valori calcolati distano da L meno di ε; null se qualcuno ne resta fuori ancora nella
 * seconda metà, perché un ultimo termine vicino da solo è un caso, come in (−1)ⁿ. Il margine tiene fuori i termini che
 * stanno esattamente a distanza ε, come 9/10 da 1 con ε = 0,1. */
export function soglia(valori, L, eps, da = 1) {
    const largo = eps * (1 - 1e-12);
    let k = valori.length;
    while (k > 0 && Math.abs(valori[k - 1] - L) < largo) k--;
    return k > valori.length / 2 ? null : k + da;
}
