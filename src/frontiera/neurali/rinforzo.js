/** Imparare dalle conseguenze (3.15.0): leve dai premi sconosciuti, il valore di ogni casella di un labirinto, tentativi ed
 * errori, un'asta da tenere in equilibrio. */
import { sigmoide } from '../apprendimento/classifica.js';
import { generatore } from '../probabilita.js';
import { estraiNormale } from '../statistica/estrai.js';

// ---------- leve ----------
/** Una quantità di tipo gamma, con il metodo di Marsaglia e Tsang; la forma è almeno 1. */
function gamma(r, forma) {
    const d = forma - 1 / 3,
        c = 1 / Math.sqrt(9 * d);
    for (;;) {
        const x = estraiNormale(r),
            v = (1 + c * x) ** 3;
        if (v > 0 && Math.log(1 - r()) < (x * x) / 2 + d - d * v + d * Math.log(v)) return d * v;
    }
}
const beta = (r, a, b) => {
    const x = gamma(r, a);
    return x / (x + gamma(r, b));
};
const piuAlta = (v, r) => {
    const alto = Math.max(...v),
        pari = v.flatMap((x, k) => (x === alto ? [k] : []));
    return pari[Math.floor(r() * pari.length)];
};
/** Come si sceglie la leva: `n` tiri e `s` successi per ognuna, `t` tiri in tutto. */
export const STRATEGIE = {
    avida: ({ n, s, r }) =>
        piuAlta(
            n.map((k, i) => (k ? s[i] / k : 1)),
            r
        ),
    epsilon: ({ n, s, r, epsilon = 0.1 }) =>
        r() < epsilon ? Math.floor(r() * n.length) : STRATEGIE.avida({ n, s, r }),
    ottimista: ({ n, s, t, r }) =>
        piuAlta(
            n.map((k, i) => (k ? s[i] / k + Math.sqrt((2 * Math.log(t)) / k) : Infinity)),
            r
        ),
    credenza: ({ n, s, r }) =>
        piuAlta(
            n.map((k, i) => beta(r, 1 + s[i], 1 + k - s[i])),
            r
        )
};
/** Una partita: ogni leva dà 1 con la sua probabilità. Il rimpianto conta quanto si è perso, in attesa, rispetto alla leva
 * migliore. */
export function gioca(leve, strategia, giri, { seme = 1, ...opzioni } = {}) {
    const r = generatore(seme),
        n = leve.map(() => 0),
        s = leve.map(() => 0),
        migliore = Math.max(...leve),
        scelte = [],
        rimpianto = [];
    let perso = 0;
    for (let t = 1; t <= giri; t++) {
        const k = STRATEGIE[strategia]({ n, s, t, r, ...opzioni });
        n[k]++;
        if (r() < leve[k]) s[k]++;
        perso += migliore - leve[k];
        scelte.push(k);
        rimpianto.push(perso);
    }
    return { n, s, scelte, rimpianto };
}
/** Il rimpianto medio di molte partite. */
export function rimpiantoMedio(leve, strategia, giri, { partite = 200, seme = 1, ...opzioni } = {}) {
    const tot = new Float64Array(giri);
    for (let p = 0; p < partite; p++)
        gioca(leve, strategia, giri, { seme: seme * 1000 + p, ...opzioni }).rimpianto.forEach((v, t) => (tot[t] += v));
    return Array.from(tot, v => v / partite);
}

// ---------- labirinti ----------
export const MOSSE = [
    { nome: 'su', dr: -1, dc: 0, segno: '↑' },
    { nome: 'destra', dr: 0, dc: 1, segno: '→' },
    { nome: 'giù', dr: 1, dc: 0, segno: '↓' },
    { nome: 'sinistra', dr: 0, dc: -1, segno: '←' }
];
/** Un labirinto disegnato con le lettere: `#` muro, `+` arrivo, `-` pericolo, `P` partenza, `.` libero. Ogni passo costa, e
 * con probabilità `scivola` il passo devia di lato. `precipizio` riporta alla partenza invece di chiudere la partita. */
export function mondo(mappa, { passo = -0.04, arrivo = 1, pericolo = -1, scivola = 0, precipizio = false } = {}) {
    const segni = mappa.map(r => [...r]),
        [alto, largo] = [segni.length, segni[0].length],
        stato = (r, c) => r * largo + c,
        tutti = segni.flat(),
        partenza = tutti.indexOf('P'),
        fine = s => tutti[s] === '+' || (tutti[s] === '-' && !precipizio),
        cammina = (s, { dr, dc }) => {
            const [r, c] = [Math.floor(s / largo) + dr, (s % largo) + dc];
            return r < 0 || c < 0 || r >= alto || c >= largo || segni[r][c] === '#' ? s : stato(r, c);
        },
        /** Dove porta una mossa precisa e quanto rende. */
        cade = (s, m) => {
            const a = cammina(s, MOSSE[m]);
            if (tutti[a] === '+') return { a, premio: passo + arrivo };
            if (tutti[a] === '-') return { a: precipizio ? partenza : a, premio: passo + pericolo };
            return { a, premio: passo };
        },
        /** I casi possibili di una mossa voluta, con la loro probabilità. */
        casi = (s, m) =>
            scivola
                ? [
                      [1 - scivola, m],
                      [scivola / 2, (m + 1) % 4],
                      [scivola / 2, (m + 3) % 4]
                  ].map(([p, k]) => ({ p, ...cade(s, k) }))
                : [{ p: 1, ...cade(s, m) }],
        stati = tutti.flatMap((x, s) => (x === '#' || fine(s) || (precipizio && x === '-') ? [] : [s]));
    return { alto, largo, tutti, partenza, fine, casi, stati };
}
/** Quanto promette una mossa, se poi i valori sono `V`. */
export const promette = (M, V, s, m, gamma) =>
    M.casi(s, m).reduce((t, { p, a, premio }) => t + p * (premio + gamma * (M.fine(a) ? 0 : V[a])), 0);
/** Un giro di aggiornamento: ogni casella prende il valore della sua mossa migliore. */
export function aggiorna(M, V, gamma = 1) {
    const N = [...V];
    for (const s of M.stati) N[s] = Math.max(...MOSSE.map((_, m) => promette(M, V, s, m, gamma)));
    return N;
}
/** Tutti i giri fino a quando i valori si fermano, dal primo tutto a zero. */
export function valori(M, gamma = 1, { giri = 1000, tolleranza = 1e-9 } = {}) {
    const storia = [M.tutti.map(() => 0)];
    for (let k = 0; k < giri; k++) {
        const N = aggiorna(M, storia.at(-1), gamma);
        const scarto = Math.max(...N.map((v, s) => Math.abs(v - storia.at(-1)[s])));
        if (scarto < tolleranza) break;
        storia.push(N);
    }
    return storia;
}
/** La mossa migliore di ogni casella, dati i valori. */
export const mosseMigliori = (M, V, gamma = 1) =>
    Object.fromEntries(
        M.stati.map(s => {
            const p = MOSSE.map((_, m) => promette(M, V, s, m, gamma)),
                alto = Math.max(...p);
            return [s, p.findIndex(v => v > alto - 1e-9)];
        })
    );
/** Imparare camminando, senza conoscere le regole. Dopo ogni passo la stima della mossa fatta si sposta verso il premio più ciò
 * che promette il posto raggiunto: con `migliore` la mossa migliore di lì, con `fatta` quella che si farà davvero. */
export function impara(
    M,
    { regola = 'migliore', alfa = 0.5, epsilon = 0.1, gamma = 1, episodi = 500, massimo = 500, seme = 1 } = {}
) {
    const r = generatore(seme),
        Q = M.tutti.map(() => [0, 0, 0, 0]),
        scegli = s => (r() < epsilon ? Math.floor(r() * 4) : piuAlta(Q[s], r)),
        cade = (s, m) => {
            let u = r();
            const casi = M.casi(s, m);
            return casi.find(c => (u -= c.p) < 0) ?? casi.at(-1);
        },
        raccolti = [],
        ultime = [];
    for (let e = 0; e < episodi; e++) {
        let s = M.partenza,
            m = scegli(s),
            tot = 0;
        const via = [s];
        for (let k = 0; k < massimo; k++) {
            const { a, premio } = cade(s, m),
                poi = scegli(a),
                resta = M.fine(a) ? 0 : regola === 'migliore' ? Math.max(...Q[a]) : Q[a][poi];
            Q[s][m] += alfa * (premio + gamma * resta - Q[s][m]);
            tot += premio;
            via.push(a);
            if (M.fine(a)) break;
            [s, m] = [a, poi];
        }
        raccolti.push(tot);
        ultime.push(via);
    }
    return { Q, raccolti, via: ultime };
}
/** Il cammino di chi segue sempre la stima più alta. */
export function segui(M, Q, massimo = 60) {
    const via = [M.partenza];
    while (via.length < massimo && !M.fine(via.at(-1))) {
        const s = via.at(-1),
            m = Q[s].indexOf(Math.max(...Q[s]));
        via.push(M.casi(s, m)[0].a);
    }
    return via;
}

// ---------- l'asta sul carretto ----------
const [G, MASSA_CARRO, MASSA_ASTA, MEZZA, SPINTA, TEMPO] = [9.8, 1, 0.1, 0.5, 10, 0.02];
export const LIMITI = { posto: 2.4, angolo: (12 * Math.PI) / 180 };
/** Due centesimi di secondo: posizione, velocità, angolo e velocità dell'angolo dopo una spinta a
 * sinistra (0) o a destra (1). */
export function spingi([x, v, t, w], verso) {
    const tutta = MASSA_CARRO + MASSA_ASTA,
        [s, c] = [Math.sin(t), Math.cos(t)],
        aiuto = ((verso ? SPINTA : -SPINTA) + MASSA_ASTA * MEZZA * w * w * s) / tutta,
        gira = (G * s - c * aiuto) / (MEZZA * (4 / 3 - (MASSA_ASTA * c * c) / tutta)),
        corre = aiuto - (MASSA_ASTA * MEZZA * gira * c) / tutta;
    return [x + TEMPO * v, v + TEMPO * corre, t + TEMPO * w, w + TEMPO * gira];
}
export const caduta = ([x, , t]) => Math.abs(x) > LIMITI.posto || Math.abs(t) > LIMITI.angolo;
/** Ogni grandezza dello stato divisa per un suo valore tipico, così i quattro pesi si confrontano. */
const MISURE = [2.4, 2, 0.21, 2];
const riporta = stato => stato.map((v, j) => v / MISURE[j]);
/** Una partita con una regola lineare: la spinta a destra ha probabilità σ(pesi · stato). Con `sicura` si prende sempre la
 * più probabile. */
export function equilibra(pesi, r, { massimo = 500, sicura = false } = {}) {
    let s = Array.from({ length: 4 }, () => 0.1 * r() - 0.05);
    const via = [s],
        mosse = [];
    while (mosse.length < massimo) {
        const p = sigmoide(riporta(s).reduce((t, v, k) => t + v * pesi[k], 0)),
            m = sicura ? +(p > 0.5) : +(r() < p);
        mosse.push({ stato: s, m, p });
        s = spingi(s, m);
        via.push(s);
        if (caduta(s)) break;
    }
    return { via, mosse, durata: mosse.length };
}
/** Il gradiente della politica. Si gioca un gruppo di partite, a ogni mossa si dà un voto, cioè quanti passi sono venuti dopo,
 * scontati con `gamma`, e lo si confronta con la media del gruppo. Le mosse sopra la media diventano più probabili, le altre
 * meno. Restituisce i pesi e le durate dopo ogni gruppo. */
export function allenaAsta({ gruppi = 80, partite = 5, passo = 0.1, gamma = 0.97, massimo = 500, seme = 1 } = {}) {
    const r = generatore(seme);
    let pesi = [0, 0, 0, 0];
    const storia = [{ pesi, durate: [] }];
    for (let g = 0; g < gruppi; g++) {
        const giocate = Array.from({ length: partite }, () => equilibra(pesi, r, { massimo })),
            voti = giocate.flatMap(({ mosse, durata }) => {
                const v = new Array(durata);
                let futuro = 0;
                for (let k = durata - 1; k >= 0; k--) v[k] = futuro = 1 + gamma * futuro;
                return mosse.map((x, k) => ({ ...x, voto: v[k] }));
            }),
            medio = voti.reduce((t, x) => t + x.voto, 0) / voti.length,
            larga = Math.sqrt(voti.reduce((t, x) => t + (x.voto - medio) ** 2, 0) / voti.length) || 1,
            spinta = [0, 0, 0, 0];
        for (const { stato, m, p, voto } of voti)
            riporta(stato).forEach((v, j) => (spinta[j] += (((voto - medio) / larga) * (m - p) * v) / partite));
        pesi = pesi.map((v, j) => v + passo * spinta[j]);
        storia.push({ pesi, durate: giocate.map(x => x.durata) });
    }
    return storia;
}
