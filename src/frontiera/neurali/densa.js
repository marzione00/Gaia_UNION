/** Reti dense (3.15.0): strati di neuroni con la loro attivazione, il passaggio in avanti, quello all'indietro, e i modi di
 * muovere i pesi. I pesi di uno strato stanno in una tabella sola, riga per riga: `W[j * entrano + i]` va dall'ingresso i al
 * neurone j. */
import { sigmoide } from '../apprendimento/classifica.js';
import { generatore } from '../probabilita.js';
import { estraiNormale, mescola } from '../statistica/estrai.js';

/** Ogni attivazione con la sua derivata, scritta con il valore d'ingresso z e con quello d'uscita a. */
export const ATTIVAZIONI = {
    tanh: { f: Math.tanh, d: (z, a) => 1 - a * a },
    relu: { f: z => (z > 0 ? z : 0), d: z => (z > 0 ? 1 : 0) },
    sigmoide: { f: sigmoide, d: (z, a) => a * (1 - a) },
    lineare: { f: z => z, d: () => 1 }
};
/** Quanto devono essere larghi i pesi all'inizio perché il segnale conservi la sua ampiezza, per ogni attivazione. */
const GUADAGNO = { tanh: 1, relu: Math.SQRT2, sigmoide: 1, lineare: 1 };

/** Una rete nuova con `larghe` neuroni per strato, ingressi e uscite compresi; l'ultimo strato resta lineare e la perdita gli
 * mette sopra la sua curva. */
export function reteDensa(larghe, { attivazione = 'tanh', scala = GUADAGNO[attivazione], seme = 1 } = {}) {
    const r = generatore(seme);
    return {
        larghe,
        attivazione,
        strati: larghe.slice(1).map((escono, k) => {
            const entrano = larghe[k];
            return {
                entrano,
                escono,
                W: Float64Array.from({ length: entrano * escono }, () =>
                    estraiNormale(r, 0, scala / Math.sqrt(entrano))
                ),
                b: new Float64Array(escono)
            };
        })
    };
}
export const quantiPesi = rete => rete.strati.reduce((s, { W, b }) => s + W.length + b.length, 0);

/** Il passaggio in avanti: per ogni strato i valori prima (z) e dopo (a) l'attivazione. */
export function percorri(rete, x) {
    const passaggi = [{ z: x, a: x }];
    rete.strati.forEach(({ entrano, escono, W, b }, k) => {
        const dentro = passaggi[k].a,
            { f } = ATTIVAZIONI[k === rete.strati.length - 1 ? 'lineare' : rete.attivazione],
            z = new Float64Array(escono);
        for (let j = 0; j < escono; j++) {
            let s = b[j];
            for (let i = 0; i < entrano; i++) s += W[j * entrano + i] * dentro[i];
            z[j] = s;
        }
        passaggi.push({ z, a: z.map(f) });
    });
    return passaggi;
}
export const uscite = (rete, x) => percorri(rete, x).at(-1).a;

/** Gli errori sull'uscita, cioè la derivata della perdita rispetto agli ultimi z, e la perdita stessa. */
export const PERDITE = {
    /** due classi, con una sola uscita e y fra 0 e 1 */
    due: (z, y) => {
        const p = sigmoide(z[0]);
        return { perdita: -Math.log(Math.max(1e-300, y ? p : 1 - p)), errori: [p - y] };
    },
    /** più classi: y è il numero di quella giusta */
    molte: (z, y) => {
        const alto = Math.max(...z),
            e = Array.from(z, v => Math.exp(v - alto)),
            tot = e.reduce((s, v) => s + v, 0),
            p = e.map(v => v / tot);
        return { perdita: -Math.log(Math.max(1e-300, p[y])), errori: p.map((v, k) => v - (k === y ? 1 : 0)) };
    },
    /** un numero da indovinare */
    numero: (z, y) => ({ perdita: (z[0] - y) ** 2, errori: [2 * (z[0] - y)] })
};

const vuoto = rete => rete.strati.map(({ W, b }) => ({ W: new Float64Array(W.length), b: new Float64Array(b.length) }));

/** Il passaggio all'indietro per un esempio: aggiunge a `G` i gradienti di ogni peso e restituisce la perdita e il gradiente
 * rispetto all'ingresso, che serve a chi vuole sapere quali ingressi contano. */
export function risali(rete, x, y, perdita = 'due', G = vuoto(rete)) {
    const passaggi = percorri(rete, x),
        fine = PERDITE[perdita](passaggi.at(-1).z, y);
    let errori = Float64Array.from(fine.errori);
    for (let k = rete.strati.length - 1; k >= 0; k--) {
        const { entrano, escono, W } = rete.strati[k],
            dentro = passaggi[k],
            prima = new Float64Array(entrano);
        for (let j = 0; j < escono; j++) {
            const e = errori[j];
            G[k].b[j] += e;
            for (let i = 0; i < entrano; i++) {
                G[k].W[j * entrano + i] += e * dentro.a[i];
                prima[i] += e * W[j * entrano + i];
            }
        }
        const { d } = ATTIVAZIONI[k ? rete.attivazione : 'lineare'];
        errori = prima.map((e, i) => e * d(dentro.z[i], dentro.a[i]));
    }
    return { G, perdita: fine.perdita, ingresso: errori };
}
/** La perdita media e il gradiente medio su un gruppo di esempi. */
export function gradiente(rete, X, y, perdita = 'due', chi = X.map((_, i) => i)) {
    const G = vuoto(rete);
    let totale = 0;
    for (const i of chi) totale += risali(rete, X[i], y[i], perdita, G).perdita;
    for (const g of G) {
        g.W.forEach((v, i) => (g.W[i] = v / chi.length));
        g.b.forEach((v, i) => (g.b[i] = v / chi.length));
    }
    return { G, perdita: totale / chi.length };
}

/** I modi di muoversi: ognuno ricorda ciò che gli serve e, dato un gradiente, dice di quanto spostare ogni numero. */
export const MOTI = {
    semplice: () => (g, passo) => g.map(v => -passo * v),
    inerzia: ({ beta = 0.9 } = {}) => {
        let m = null;
        return (g, passo) => {
            m ??= g.map(() => 0);
            m = m.map((v, i) => beta * v + g[i]);
            return m.map(v => -passo * v);
        };
    },
    adam: ({ beta1 = 0.9, beta2 = 0.999 } = {}) => {
        let m = null,
            q = null,
            t = 0;
        return (g, passo) => {
            m ??= g.map(() => 0);
            q ??= g.map(() => 0);
            t++;
            m = m.map((v, i) => beta1 * v + (1 - beta1) * g[i]);
            q = q.map((v, i) => beta2 * v + (1 - beta2) * g[i] ** 2);
            return m.map((v, i) => (-passo * (v / (1 - beta1 ** t))) / (Math.sqrt(q[i] / (1 - beta2 ** t)) + 1e-8));
        };
    }
};
/** Chi addestra una rete: `avanza(giri)` la muove e restituisce la perdita dell'ultimo giro. Un giro passa una volta su tutti
 * gli esempi, a gruppi di `lotto` presi a sorte, oppure tutti insieme. */
export function allena(
    rete,
    X,
    y,
    { moto = 'adam', passo = 0.03, lotto = X.length, perdita = 'due', freno = 0, seme = 1 } = {}
) {
    const r = generatore(seme),
        mosse = rete.strati.map(() => ({ W: MOTI[moto](), b: MOTI[moto]() })),
        ordine = X.map((_, i) => i);
    return {
        avanza(giri = 1) {
            let ultima = 0;
            for (let giro = 0; giro < giri; giro++) {
                const fila = lotto < X.length ? mescola(ordine, r) : ordine;
                ultima = 0;
                for (let da = 0; da < fila.length; da += lotto) {
                    const chi = fila.slice(da, da + lotto),
                        { G, perdita: qui } = gradiente(rete, X, y, perdita, chi);
                    ultima += (qui * chi.length) / fila.length;
                    rete.strati.forEach((s, k) => {
                        if (freno) G[k].W.forEach((v, i) => (G[k].W[i] = v + freno * s.W[i]));
                        mosse[k].W(G[k].W, passo).forEach((v, i) => (s.W[i] += v));
                        mosse[k].b(G[k].b, passo).forEach((v, i) => (s.b[i] += v));
                    });
                }
            }
            return ultima;
        }
    };
}
/** Una copia dei pesi, per tornare a un momento dell'addestramento. */
export const copia = rete => ({
    ...rete,
    strati: rete.strati.map(s => ({ ...s, W: Float64Array.from(s.W), b: Float64Array.from(s.b) }))
});

/** Il cammino di un punto che scende una superficie `f` con gradiente `g`, partendo da `da`; `rumore` disturba il gradiente
 * come fa un gruppo piccolo di esempi. Si ferma se scappa lontano. */
export function scendi(g, da, { moto = 'semplice', passo = 0.1, passi = 60, rumore = 0, seme = 1, ...altro } = {}) {
    const muovi = MOTI[moto](altro),
        r = generatore(seme),
        via = [da];
    for (let k = 0; k < passi; k++) {
        const qui = via.at(-1),
            pendenza = g(qui).map(v => v + (rumore ? estraiNormale(r, 0, rumore) : 0)),
            nuovo = muovi(pendenza, passo).map((v, i) => qui[i] + v);
        via.push(nuovo);
        if (!nuovo.every(v => Math.abs(v) < 1e6)) break;
    }
    return via;
}
/** Una valle stretta: in una direzione la parete è sessantaquattro volte più ripida che nell'altra. */
export const VALLE = {
    f: ([a, b]) => 0.5 * (a * a + 64 * b * b),
    g: ([a, b]) => [a, 64 * b],
    minimo: [0, 0]
};

/** Un segnale a caso attraversa `strati` strati larghi `larga`: l'ampiezza dei valori andando avanti e quella dei gradienti
 * tornando indietro, strato per strato. Con `scorciatoie` ogni strato aggiunge qualcosa al suo ingresso, e il resto passa
 * intatto. */
export function attraversa({
    strati = 30,
    larga = 40,
    attivazione = 'tanh',
    scala = 1,
    scorciatoie = false,
    quanti = 12,
    seme = 1
}) {
    const r = generatore(seme),
        { f, d } = ATTIVAZIONI[attivazione],
        W = Array.from({ length: strati }, () =>
            Float64Array.from({ length: larga * larga }, () => estraiNormale(r, 0, scala / Math.sqrt(larga)))
        ),
        ampiezza = v => Math.sqrt(v.reduce((s, x) => s + x * x, 0) / v.length),
        avanti = new Array(strati + 1).fill(0),
        indietro = new Array(strati + 1).fill(0),
        dose = scorciatoie ? 1 / Math.sqrt(strati) : 1;
    for (let q = 0; q < quanti; q++) {
        let a = Float64Array.from({ length: larga }, () => estraiNormale(r));
        const segni = [a],
            derivate = [];
        for (const w of W) {
            const z = new Float64Array(larga);
            for (let j = 0; j < larga; j++) for (let i = 0; i < larga; i++) z[j] += w[j * larga + i] * a[i];
            derivate.push(z.map(v => d(v, f(v))));
            const entra = a;
            a = z.map((v, j) => dose * f(v) + (scorciatoie ? entra[j] : 0));
            segni.push(a);
        }
        let e = Float64Array.from({ length: larga }, () => estraiNormale(r));
        const ritorno = [e];
        for (let k = strati - 1; k >= 0; k--) {
            const w = W[k],
                prima = new Float64Array(larga),
                sopra = e.map((v, j) => dose * v * derivate[k][j]);
            for (let j = 0; j < larga; j++) for (let i = 0; i < larga; i++) prima[i] += w[j * larga + i] * sopra[j];
            e = scorciatoie ? prima.map((v, i) => v + e[i]) : prima;
            ritorno.unshift(e);
        }
        segni.forEach((v, k) => (avanti[k] += ampiezza(v) / quanti));
        ritorno.forEach((v, k) => (indietro[k] += ampiezza(v) / quanti));
    }
    return { avanti, indietro };
}
