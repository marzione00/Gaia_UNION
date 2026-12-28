/** Le macchine vere (3.19.0): quanto è freddo un qubit, i livelli di un transmon e gli impulsi che ne fanno uscire, due atomi che
 * si bloccano a vicenda, il conto degli errori di un circuito. Frequenze in gigahertz, tempi in nanosecondi se non è detto
 * altro. */
import { assiDi } from '../apprendimento/componenti.js';

const GIRO = 2 * Math.PI;
/** h·1 GHz diviso k·1 mK. */
const CALORE = 47.99243073;
/** Quante volte il salto di energia contiene l'energia del calore: f in gigahertz, T in millikelvin. */
export const saltoSuCalore = (f, T) => (CALORE * f) / T;
/** Quanto spesso il qubit si trova già in 1, se il calore decide da solo. */
export const occupato = (f, T) => 1 / (1 + Math.exp(saltoSuCalore(f, T)));

/** Quanti autovalori di una matrice tridiagonale stanno sotto x: i segni della successione di Sturm. */
function sotto(d, e, x) {
    let quanti = 0,
        q = 1;
    for (let i = 0; i < d.length; i++) {
        q = d[i] - x - (i ? (e[i - 1] * e[i - 1]) / q : 0);
        if (q === 0) q = 1e-300;
        if (q < 0) quanti++;
    }
    return quanti;
}
/** I primi livelli di un transmon, in gigahertz: energia di carica EC, energia della giunzione EJ, carica di fondo ng. Si
 * lavora sulle coppie di elettroni passate, da −20 a 20. */
export function livelliTransmon(EJ, EC, ng = 0, quanti = 4) {
    const n = Array.from({ length: 41 }, (_, k) => k - 20),
        d = n.map(k => 4 * EC * (k - ng) ** 2),
        e = n.slice(1).map(() => -EJ / 2);
    return Array.from({ length: quanti }, (_, k) => {
        let [a, b] = [-EJ - 1, 4 * EC * 21 ** 2 + EJ];
        for (let i = 0; i < 90; i++) {
            const m = (a + b) / 2;
            if (sotto(d, e, m) > k) b = m;
            else a = m;
        }
        return (a + b) / 2;
    });
}
/** Ciò che conta di un transmon: le due frequenze, la loro differenza, quanto il primo salto balla con la carica di fondo. */
export function transmon(EJ, EC) {
    const E = livelliTransmon(EJ, EC),
        M = livelliTransmon(EJ, EC, 0.5),
        [f01, f12] = [E[1] - E[0], E[2] - E[1]];
    return { livelli: E, f01, f12, anarmonia: f12 - f01, balla: Math.abs(M[1] - M[0] - f01) };
}

/** Un impulso a campana lungo `durata` che dovrebbe portare 0 in 1, su tre livelli: il secondo salto è spostato di `anarmonia`
 * gigahertz ed è più forte di √2. Restituisce le tre probabilità alla fine. */
export function impulso(durata, anarmonia, passi = Math.max(400, Math.ceil(durata * 60))) {
    const s = durata / 4,
        bordo = Math.exp(-2),
        forma = t => Math.exp(-((t - durata / 2) ** 2) / (2 * s * s)) - bordo,
        h = durata / passi,
        D = GIRO * anarmonia;
    let area = 0;
    for (let i = 0; i < passi; i++) area += forma((i + 0.5) * h) * h;
    const forza = t => (Math.PI * forma(t)) / area,
        // ψ' = −iHψ, con parti reali e immaginarie in fila
        deriva = (t, [a, b, c, d, e, f]) => {
            const g = forza(t) / 2,
                r = g * Math.SQRT2;
            return [g * d, -g * c, g * b + r * f, -(g * a + r * e), r * d + D * f, -(r * c + D * e)];
        },
        piu = (y, k, q) => y.map((v, i) => v + q * k[i]);
    let y = [1, 0, 0, 0, 0, 0];
    for (let i = 0; i < passi; i++) {
        const t = i * h,
            k1 = deriva(t, y),
            k2 = deriva(t + h / 2, piu(y, k1, h / 2)),
            k3 = deriva(t + h / 2, piu(y, k2, h / 2)),
            k4 = deriva(t + h, piu(y, k3, h));
        y = y.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    }
    return [0, 2, 4].map(j => y[j] ** 2 + y[j + 1] ** 2);
}

/** Atomi di rubidio nel livello 70S: la repulsione vale C6/r⁶, con r in micrometri e l'energia in megahertz. */
export const C6 = 862690;
/** Fin dove un atomo eccitato impedisce all'altro di eccitarsi, con il laser di forza `omega` megahertz. */
export const raggioBlocco = omega => (C6 / omega) ** (1 / 6);
/** Due atomi illuminati insieme, tutti e due a riposo all'inizio: quanto spesso, dopo t microsecondi, se ne trova eccitato
 * uno solo, e quanto spesso tutti e due. */
export function coppiaAtomi(distanza, omega) {
    const V = C6 / distanza ** 6,
        g = omega * Math.SQRT1_2,
        // oltre un certo valore la repulsione è un muro, e il numero esatto conta poco
        muro = Math.min(V, omega * 1e5),
        modi = assiDi([
            [0, g, 0],
            [g, 0, g],
            [0, g, muro]
        ]);
    return t => {
        const p = [0, 1, 2].map(j => {
            let [re, im] = [0, 0];
            for (const { valore, asse } of modi) {
                const peso = asse[0] * asse[j];
                re += peso * Math.cos(GIRO * valore * t);
                im -= peso * Math.sin(GIRO * valore * t);
            }
            return re * re + im * im;
        });
        return { nessuno: p[0], uno: p[1], due: p[2] };
    };
}

/** Due ioni uguali in una trappola: la distanza a riposo, in micrometri. Massa in unità atomiche, frequenza in megahertz. */
export const distanzaIoni = (massa, f) => {
    const omega = GIRO * f * 1e6,
        rigidita = massa * 1.66053907e-27 * omega * omega;
    // a riposo la spinta della trappola su ciascuno, mω²·d/2, uguaglia la repulsione e²/(4πε₀·d²)
    return ((2 * 2.30707755e-28) / rigidita) ** (1 / 3) * 1e6;
};

/** Gli errori pubblicati di due macchine: porta a un qubit, porta a due qubit, lettura. */
export const MACCHINE = {
    willow: { qubit: 105, uno: 3.5e-4, due: 3.3e-3, lettura: 7.7e-3 },
    helios: { qubit: 98, uno: 2.5e-5, due: 7.9e-4, lettura: 4.8e-4 }
};
/** Quanto spesso un circuito a strati finisce senza un solo guasto. In ogni strato tutti i qubit fanno una porta da soli e poi
 * una in coppia. */
export function senzaGuasti({ qubit, strati, uno, due, lettura }) {
    const coppie = Math.floor(qubit / 2),
        parti = [(1 - uno) ** (qubit * strati), (1 - due) ** (coppie * strati), (1 - lettura) ** qubit];
    return { parti, tutto: parti[0] * parti[1] * parti[2], porte: [qubit * strati, coppie * strati, qubit] };
}
/** Quanti strati si possono fare restando sopra una certa quota di esecuzioni pulite. */
export const stratiFinoA = (M, quota) => {
    const lettura = (1 - M.lettura) ** M.qubit;
    if (lettura <= quota) return 0;
    const perStrato = M.qubit * Math.log(1 - M.uno) + Math.floor(M.qubit / 2) * Math.log(1 - M.due);
    return Math.floor((Math.log(quota) - Math.log(lettura)) / perStrato + 1e-9);
};
/** Porte a caso e poi quella che le disfa: quanto spesso si ritorna a 0 dopo m porte, se ognuna sbaglia in media di r e la
 * lettura di `lettura`. */
export const ritorno = (m, r, lettura = 0) => 0.5 + (0.5 - lettura) * (1 - 2 * r) ** m;
