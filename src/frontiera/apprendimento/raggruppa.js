/** Gruppi senza nomi (3.14.0): le medie che si spostano, i miscugli di campane, gli alberi di fusioni, la densità, quanti
 * gruppi reggono al confronto con il caso. */
import { generatore } from '../probabilita.js';
import { media, somma } from '../statistica/descrivi.js';
import { distanza } from './classifica.js';

const quadrato = (a, b) => somma(a.map((v, j) => (v - b[j]) ** 2));
const centroDi = P => P[0].map((_, j) => media(P.map(p => p[j])));
/** Il posto del centro più vicino; a pari distanza il primo. */
export const assegna = (P, centri) =>
    P.map(p => {
        const d = centri.map(c => quadrato(p, c));
        return d.indexOf(Math.min(...d));
    });
/** La somma dei quadrati delle distanze di ogni punto dal centro del suo gruppo. */
export const inerzia = (P, centri, g = assegna(P, centri)) => somma(P.map((p, i) => quadrato(p, centri[g[i]])));

/** Le due mosse alternate, dall'inizio alla fine. Ogni passo dice che cosa è cambiato; un centro rimasto solo sta fermo. */
export function kMedie(P, centri, massimo = 100) {
    let C = centri.map(c => [...c]),
        g = assegna(P, C);
    const passi = [{ centri: C, gruppi: g, inerzia: inerzia(P, C, g), mossa: 'assegna' }];
    for (let k = 0; k < massimo; k++) {
        const N = C.map((c, m) => {
            const suoi = P.filter((_, i) => g[i] === m);
            return suoi.length ? centroDi(suoi) : c;
        });
        passi.push({ centri: N, gruppi: g, inerzia: inerzia(P, N, g), mossa: 'sposta' });
        const h = assegna(P, N);
        C = N;
        if (h.every((v, i) => v === g[i])) break;
        g = h;
        passi.push({ centri: C, gruppi: g, inerzia: inerzia(P, C, g), mossa: 'assegna' });
    }
    return { centri: C, gruppi: g, inerzia: inerzia(P, C, g), passi };
}
/** I centri di partenza: punti a caso, oppure sparsi, ognuno estratto con probabilità proporzionale al quadrato della
 * distanza dal centro più vicino già scelto. */
export function semina(P, k, r, { sparsi = true } = {}) {
    const C = [P[Math.floor(r() * P.length)]];
    while (C.length < k) {
        const d = P.map(p => (sparsi ? Math.min(...C.map(c => quadrato(p, c))) : C.includes(p) ? 0 : 1));
        let u = r() * somma(d),
            i = 0;
        while (i < P.length - 1 && (u -= d[i]) >= 0) i++;
        C.push(P[i]);
    }
    return C;
}
/** Il migliore fra più tentativi. */
export function kMedieMigliore(P, k, { tentativi = 10, seme = 1, sparsi = true } = {}) {
    const r = generatore(seme);
    return Array.from({ length: tentativi }, () => kMedie(P, semina(P, k, r, { sparsi }))).reduce((a, b) =>
        b.inerzia < a.inerzia - 1e-12 ? b : a
    );
}

/** Quanto ogni punto sta meglio nel suo gruppo che nel più vicino degli altri, fra −1 e 1. */
export function sagoma(P, g) {
    const nomi = [...new Set(g)],
        s = P.map((p, i) => {
            const d = m => {
                const altri = P.filter((_, j) => g[j] === m && j !== i);
                return altri.length ? media(altri.map(q => distanza(p, q))) : null;
            };
            const a = d(g[i]);
            if (a === null || nomi.length < 2) return 0;
            const b = Math.min(...nomi.filter(m => m !== g[i]).map(d));
            return (b - a) / Math.max(a, b);
        });
    return { punti: s, media: media(s) };
}
/** Il confronto con il caso: di quanto il logaritmo dell'inerzia sta sotto quello di nuvole senza gruppi, sparse nello stesso
 * rettangolo. */
export function scartoDalCaso(P, massimo, { riferimenti = 20, seme = 1, tentativi = 4 } = {}) {
    const r = generatore(seme),
        limiti = P[0].map((_, j) => [Math.min(...P.map(p => p[j])), Math.max(...P.map(p => p[j]))]),
        w = (Q, k) => Math.log(kMedieMigliore(Q, k, { tentativi, seme: seme + k }).inerzia),
        caso = Array.from({ length: riferimenti }, () => P.map(() => limiti.map(([a, b]) => a + (b - a) * r())));
    return Array.from({ length: massimo }, (_, i) => {
        const k = i + 1,
            v = caso.map(Q => w(Q, k)),
            m = media(v),
            s = Math.sqrt(media(v.map(x => (x - m) ** 2)));
        return { k, scarto: m - w(P, k), incerto: s * Math.sqrt(1 + 1 / riferimenti) };
    });
}
/** Il più piccolo k il cui scarto dal caso raggiunge il più alto, a meno dell'incertezza di quello. */
export const quantiGruppi = S => {
    const alto = S.reduce((a, b) => (b.scarto > a.scarto ? b : a));
    return S.find(s => s.scarto >= alto.scarto - alto.incerto).k;
};

/** Le coppie su cui due divisioni sono d'accordo, corrette per il caso: 1 se coincidono, circa 0 se una è a sorte. */
export function accordo(g, h) {
    const conta = v => {
            const m = new Map();
            for (const x of v) m.set(x, (m.get(x) ?? 0) + 1);
            return [...m.values()];
        },
        due = n => (n * (n - 1)) / 2,
        insieme = somma(conta(g.map((x, i) => `${x} ${h[i]}`)).map(due)),
        [a, b] = [g, h].map(v => somma(conta(v).map(due))),
        atteso = (a * b) / due(g.length);
    return a + b - 2 * atteso === 0 ? 1 : (insieme - atteso) / ((a + b) / 2 - atteso);
}

/** Quanto distano due gruppi, dalle distanze di ciascuno da un terzo. */
const LEGAMI = {
    singolo: (a, b) => Math.min(a, b),
    completo: (a, b) => Math.max(a, b),
    medio: (a, b, n, m) => (n * a + m * b) / (n + m)
};
/** L'albero delle fusioni: ogni voce unisce due gruppi all'altezza della loro distanza. I primi n nomi sono i punti, i
 * seguenti le fusioni in ordine. */
export function fusioni(P, legame = 'medio') {
    const n = P.length,
        D = new Map();
    let vivi = P.map((_, i) => ({ nome: i, quanti: 1 }));
    const chiave = (a, b) => (a < b ? `${a} ${b}` : `${b} ${a}`);
    P.forEach((p, i) => P.slice(0, i).forEach((q, j) => D.set(chiave(i, j), distanza(p, q))));
    const F = [];
    while (vivi.length > 1) {
        let m = null;
        for (let i = 0; i < vivi.length; i++)
            for (let j = i + 1; j < vivi.length; j++) {
                const d = D.get(chiave(vivi[i].nome, vivi[j].nome));
                if (!m || d < m.d) m = { d, i, j };
            }
        const [A, B] = [vivi[m.i], vivi[m.j]],
            N = { nome: n + F.length, quanti: A.quanti + B.quanti };
        F.push({ a: A.nome, b: B.nome, altezza: m.d, quanti: N.quanti });
        vivi = vivi.filter(v => v !== A && v !== B);
        for (const v of vivi)
            D.set(
                chiave(v.nome, N.nome),
                LEGAMI[legame](D.get(chiave(v.nome, A.nome)), D.get(chiave(v.nome, B.nome)), A.quanti, B.quanti)
            );
        vivi.push(N);
    }
    return F;
}
/** I gruppi che restano fermandosi prima delle fusioni più alte di `altezza`, numerati nell'ordine dei punti. */
export function taglia(n, F, altezza) {
    const capo = Array.from({ length: n + F.length }, (_, i) => i),
        su = i => (capo[i] === i ? i : su(capo[i]));
    F.forEach(({ a, b, altezza: h }, k) => {
        if (h <= altezza) capo[su(a)] = capo[su(b)] = n + k;
    });
    const nomi = new Map();
    return Array.from({ length: n }, (_, i) => {
        const c = su(i);
        if (!nomi.has(c)) nomi.set(c, nomi.size);
        return nomi.get(c);
    });
}
/** L'ordine dei punti da sinistra a destra, perché i rami dell'albero restino senza incroci. */
export function ordineDi(n, F) {
    const scendi = i => (i < n ? [i] : [...scendi(F[i - n].a), ...scendi(F[i - n].b)]);
    return scendi(n + F.length - 1);
}

/** Gruppi come zone fitte: un punto con almeno `minimo` vicini entro `raggio`, sé compreso, è interno; chi si raggiunge da un
 * interno appartiene al suo gruppo; gli altri restano isolati, con il numero −1. */
export function densita(P, raggio, minimo) {
    const intorno = P.map(p => P.flatMap((q, j) => (distanza(p, q) <= raggio ? [j] : []))),
        interno = intorno.map(v => v.length >= minimo),
        g = new Array(P.length).fill(-1);
    let k = 0;
    P.forEach((_, i) => {
        if (g[i] >= 0 || !interno[i]) return;
        const fila = [i];
        g[i] = k;
        for (const u of fila)
            if (interno[u])
                for (const v of intorno[u])
                    if (g[v] < 0) {
                        g[v] = k;
                        fila.push(v);
                    }
        k++;
    });
    return { gruppi: g, interno, quanti: k };
}

/** Un miscuglio di campane su una retta, un giro dopo l'altro: prima quanto ogni punto appartiene a ogni campana, poi le
 * campane ricalcolate con quei pesi. */
export function miscuglio(x, inizio, { giri = 100, minima = 0.05, tolleranza = 1e-8 } = {}) {
    const campana = (v, m, s) => Math.exp(-(((v - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI)),
        giudica = C => {
            const D = x.map(v => C.map(c => c.peso * campana(v, c.media, c.larga)));
            return {
                quote: D.map(r => r.map(d => d / somma(r))),
                credibile: somma(D.map(r => Math.log(somma(r))))
            };
        };
    let C = inizio;
    const passi = [{ campane: C, ...giudica(C) }];
    for (let g = 0; g < giri; g++) {
        const Q = passi.at(-1).quote;
        C = C.map((_, k) => {
            const n = somma(Q.map(r => r[k])),
                m = somma(Q.map((r, i) => r[k] * x[i])) / n;
            return {
                peso: n / x.length,
                media: m,
                larga: Math.max(minima, Math.sqrt(somma(Q.map((r, i) => r[k] * (x[i] - m) ** 2)) / n))
            };
        });
        passi.push({ campane: C, ...giudica(C) });
        if (passi.at(-1).credibile - passi.at(-2).credibile < tolleranza) break;
    }
    return passi;
}
