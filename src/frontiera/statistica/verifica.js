/** Verificare un'ipotesi (3.13.0): il rimescolamento delle etichette, i test di Student, la potenza, le tabelle di conteggi,
 * molte prove insieme. */
import { LEGGI, phi } from '../probabilita.js';
import { deviazione, media, somma, varianza } from './descrivi.js';
import { chi, normale, quantile, student, zDi } from './distribuzioni.js';
import { estraiNormale, generatore, mescola } from './estrai.js';
import { differenza } from './intervalli.js';

export const scelteDi = (n, k) => {
    let c = 1;
    for (let j = 1; j <= k; j++) c = (c * (n - k + j)) / j;
    return Math.round(c);
};
/** Le differenze fra le medie dei due gruppi quando le etichette sono distribuite a caso: tutte le divisioni possibili se
 * sono al massimo `tutte`, altrimenti `quante` rimescolamenti. p conta le differenze almeno così grandi, nei due versi. */
export function rimescola(a, b, { tutte = 20000, quante = 5000, seme = 1 } = {}) {
    const dati = [...a, ...b],
        n = a.length,
        totale = somma(dati),
        diff = s => s / n - (totale - s) / b.length,
        vista = diff(somma(a)),
        possibili = scelteDi(dati.length, n),
        differenze = [];
    if (possibili <= tutte) {
        const scegli = (da, presi, s) => {
            if (presi === n) return void differenze.push(diff(s));
            for (let i = da; i <= dati.length - n + presi; i++) scegli(i + 1, presi + 1, s + dati[i]);
        };
        scegli(0, 0, 0);
    } else {
        const r = generatore(seme);
        for (let k = 0; k < quante; k++) differenze.push(diff(somma(mescola(dati, r).slice(0, n))));
    }
    const estreme = differenze.filter(d => Math.abs(d) >= Math.abs(vista) - 1e-9).length,
        esatto = possibili <= tutte;
    return {
        vista,
        differenze,
        estreme,
        esatto,
        // con i rimescolamenti a caso conta anche quello osservato
        p: esatto ? estreme / differenze.length : (estreme + 1) / (differenze.length + 1)
    };
}

const dueCode = (t, gradi) => 2 * student.F(-Math.abs(t), gradi);
/** I test di Student. `uno` confronta una media con un valore, `coppie` due misure sulle stesse unità, `gruppi` due gruppi
 * separati (Welch), `uguali` due gruppi con la stessa varianza. */
export const STUDENT = {
    uno(v, m0 = 0) {
        const t = (media(v) - m0) / (deviazione(v) / Math.sqrt(v.length)),
            gradi = v.length - 1;
        return { t, gradi, p: dueCode(t, gradi) };
    },
    coppie: (a, b) =>
        STUDENT.uno(
            a.map((x, i) => x - b[i]),
            0
        ),
    gruppi(a, b) {
        const { d, errore, gradi } = differenza(a, b);
        return { t: d / errore, gradi, p: dueCode(d / errore, gradi) };
    },
    uguali(a, b) {
        const gradi = a.length + b.length - 2,
            s2 = ((a.length - 1) * varianza(a) + (b.length - 1) * varianza(b)) / gradi,
            t = (media(a) - media(b)) / Math.sqrt(s2 * (1 / a.length + 1 / b.length));
        return { t, gradi, p: dueCode(t, gradi) };
    }
};

/** Quanto spesso un test su una media, con deviazione nota 1, si accorge di un effetto: `effetto` in deviazioni standard. */
export function potenza({ effetto, n, alfa = 0.05, code = 2 }) {
    const soglia = quantile(normale.F, 1 - alfa / code, [0, 10]),
        centro = effetto * Math.sqrt(n);
    return { soglia, centro, potenza: 1 - phi(soglia - centro) + (code === 2 ? phi(-soglia - centro) : 0) };
}
/** Quante osservazioni servono per una potenza richiesta. */
export function numerosita({ effetto, richiesta = 0.8, alfa = 0.05, code = 2 }) {
    let n = 1;
    while (potenza({ effetto, n, alfa, code }).potenza < richiesta && n < 1e6) n++;
    return n;
}

/** Il chi quadrato di una tabella di conteggi: quanto dista da quella che si avrebbe con righe e colonne indipendenti. */
export function tabella(T) {
    const righe = T.map(somma),
        colonne = T[0].map((_, j) => somma(T.map(r => r[j]))),
        totale = somma(righe),
        attesi = T.map((r, i) => r.map((_, j) => (righe[i] * colonne[j]) / totale)),
        parti = T.map((r, i) => r.map((o, j) => (o - attesi[i][j]) ** 2 / attesi[i][j])),
        X = somma(parti.flat()),
        gradi = (T.length - 1) * (T[0].length - 1);
    return { righe, colonne, totale, attesi, parti, X, gradi, p: 1 - chi.F(X, gradi) };
}
/** Conteggi confrontati con le quote dichiarate. */
export function adattamento(visti, quote) {
    const totale = somma(visti),
        attesi = quote.map(q => q * totale),
        parti = visti.map((o, i) => (o - attesi[i]) ** 2 / attesi[i]),
        X = somma(parti);
    return { attesi, parti, X, gradi: visti.length - 1, p: 1 - chi.F(X, visti.length - 1) };
}
/** Il test esatto di Fisher per una tabella 2 × 2, a due code: somma le tabelle con gli stessi totali e probabilità non
 * maggiore di quella osservata. */
export function fisher([[a, b], [c, d]]) {
    const n = a + b + c + d,
        r = a + b,
        k = a + c,
        P = x => (scelteDi(k, x) * scelteDi(n - k, r - x)) / scelteDi(n, r),
        da = Math.max(0, r + k - n),
        a1 = Math.min(r, k),
        leggi = Array.from({ length: a1 - da + 1 }, (_, i) => [da + i, P(da + i)]),
        vista = P(a);
    return {
        leggi,
        p: somma(leggi.map(([, q]) => (q <= vista * (1 + 1e-7) ? q : 0))),
        coda: somma(leggi.map(([x, q]) => (x >= a ? q : 0)))
    };
}
/** P(X ≥ k) per una binomiale: il test di una quota contro un valore, a una coda. */
export const codaBinomiale = (k, n, p) => {
    let s = 0;
    for (let j = k; j <= n; j++) s += LEGGI.binomiale.f(j, { n, p });
    return s;
};

/** Quali p si dichiarano, fra molti, con quattro regole. Restituisce per ognuna i posti scelti nell'elenco di partenza. */
export function correggi(p, alfa = 0.05) {
    const m = p.length,
        ordine = p.map((_, i) => i).sort((i, j) => p[i] - p[j]),
        finche = regola => {
            const k = ordine.findIndex((i, posto) => p[i] > regola(posto));
            return ordine.slice(0, k < 0 ? m : k);
        };
    let ultimo = -1;
    ordine.forEach((i, posto) => {
        if (p[i] <= (alfa * (posto + 1)) / m) ultimo = posto;
    });
    return {
        nessuna: ordine.filter(i => p[i] <= alfa),
        bonferroni: ordine.filter(i => p[i] <= alfa / m),
        holm: finche(posto => alfa / (m - posto)),
        benjamini: ordine.slice(0, ultimo + 1)
    };
}
/** Molti test a due code, dei quali i primi `veri` hanno un effetto: i loro p. */
export function moltiTest({ quanti, veri, effetto, n, seme = 1 }) {
    const r = generatore(seme);
    return Array.from({ length: quanti }, (_, k) => {
        const z = estraiNormale(r) + (k < veri ? effetto * Math.sqrt(n) : 0);
        return 2 * phi(-Math.abs(z));
    });
}
/** Quante volte si finisce per dichiarare un effetto che manca, guardando i dati ogni `passo` osservazioni e fermandosi al
 * primo p sotto alfa. */
export function sbirciare({ n, passo, alfa = 0.05, quante = 2000, seme = 1 }) {
    const r = generatore(seme),
        soglia = zDi(1 - alfa);
    let presi = 0;
    for (let k = 0; k < quante; k++) {
        let s = 0;
        for (let i = 1; i <= n; i++) {
            s += estraiNormale(r);
            if (i % passo === 0 && Math.abs(s) / Math.sqrt(i) > soglia) {
                presi++;
                break;
            }
        }
    }
    return presi / quante;
}
/** Fra gli effetti dichiarati, quanti esistono: dipende da quante delle ipotesi provate sono vere. */
export const affidabili = ({ vere, potenza: forza, alfa }) => (vere * forza) / (vere * forza + (1 - vere) * alfa);
