/** Stimare un parametro (3.13.0): gli stimatori messi alla prova su molti campioni, la verosimiglianza di quattro modelli
 * con la sua curvatura, l'aggiornamento di un'opinione con la legge beta. */
import { lgamma } from '../probabilita.js';
import { deviazione, media, mediana, somma, varianza } from './descrivi.js';
import { betaDensita, betaFino, quantile } from './distribuzioni.js';
import { FORME, campione, generatore, senzaRipetere } from './estrai.js';

/** Tre domande e, per ognuna, più modi di rispondere: `estrai` dà un campione, `vero` il valore da indovinare. */
export const PROBLEMI = {
    /** Numeri di serie da 1 a N, estratti senza ripetizione. */
    numeri: {
        estrai: (r, n, { vero }) => senzaRipetere(r, vero, n),
        vero: ({ vero }) => vero,
        stimatori: {
            massimo: v => Math.max(...v),
            doppio: v => 2 * media(v) - 1,
            allargato: v => Math.max(...v) * (1 + 1 / v.length) - 1
        }
    },
    centro: {
        estrai: (r, n, { forma }) => campione(r, n, FORME[forma]),
        vero: () => 0,
        stimatori: {
            media,
            mediana,
            meta: v => (Math.max(...v) + Math.min(...v)) / 2
        }
    },
    varianza: {
        estrai: (r, n) => campione(r, n, FORME.campana),
        vero: () => 1,
        stimatori: {
            conN: v => varianza(v, 0),
            conMeno: v => varianza(v, 1)
        }
    }
};
/** Come si comporta ogni stimatore su `quante` campioni: le stime, la distorsione, la deviazione, l'errore tipico. */
export function provaStimatori(problema, { n, quante = 2000, seme = 1, ...altro }) {
    const P = PROBLEMI[problema],
        r = generatore(seme),
        vero = P.vero(altro),
        campioni = Array.from({ length: quante }, () => P.estrai(r, n, altro));
    return Object.entries(P.stimatori).map(([nome, f]) => {
        const stime = campioni.map(f);
        return {
            nome,
            stime,
            distorsione: media(stime) - vero,
            deviazione: deviazione(stime, 0),
            errore: Math.sqrt(media(stime.map(s => (s - vero) ** 2)))
        };
    });
}

/** I modelli con un parametro solo. `log` è il logaritmo della probabilità, o della densità, di un dato; `informazione` è
 * quella di una osservazione. Nelle attese un dato negativo è una durata interrotta: si sa soltanto che è stata più lunga. */
export const MODELLI = {
    moneta: {
        estremi: () => [0.005, 0.995],
        log: (x, p) => Math.log(x ? p : 1 - p),
        stima: v => media(v),
        informazione: p => 1 / (p * (1 - p))
    },
    arrivi: {
        estremi: v => [Math.max(0.05, media(v) / 4), Math.max(1, media(v) * 2.2)],
        log: (x, m) => x * Math.log(m) - m - lgamma(x + 1),
        stima: v => media(v),
        informazione: m => 1 / m
    },
    attese: {
        estremi: v => [0.25, 4].map(k => k * MODELLI.attese.stima(v)),
        log: (x, m) => (x < 0 ? x / m : -x / m - Math.log(m)),
        stima: v => somma(v.map(Math.abs)) / v.filter(x => x >= 0).length,
        informazione: m => 1 / m ** 2
    },
    /** Il centro di una campana con deviazione 1. */
    campana: {
        estremi: v => [media(v) - 3, media(v) + 3],
        log: (x, m) => -((x - m) ** 2) / 2 - Math.log(2 * Math.PI) / 2,
        stima: v => media(v),
        informazione: () => 1
    }
};
export const logVerosimiglianza = (modello, v, q) => somma(v.map(x => MODELLI[modello].log(x, q)));
/** I valori del parametro la cui verosimiglianza resta sopra il massimo meno `scarto`: 1,92 corrisponde al 95%. */
export function credibili(modello, v, scarto = 1.920729) {
    const M = MODELLI[modello],
        q = M.stima(v),
        soglia = logVerosimiglianza(modello, v, q) - scarto,
        [a, b] = M.estremi(v),
        sotto = x => logVerosimiglianza(modello, v, x) < soglia,
        cerca = (fuori, dentro) => {
            // le attese e gli arrivi hanno una coda lunga: a destra si va avanti finché serve
            for (let k = 0; k < 40 && !sotto(fuori) && fuori > 1; k++) fuori *= 1.5;
            if (!sotto(fuori)) return fuori;
            for (let k = 0; k < 60; k++) {
                const m = (fuori + dentro) / 2;
                if (sotto(m)) fuori = m;
                else dentro = m;
            }
            return dentro;
        };
    return [cerca(a, q), cerca(b, q)];
}
/** La legge normale che meglio imita la verosimiglianza attorno al massimo: la deviazione viene dall'informazione. */
export const erroreDaInformazione = (modello, q, n) => 1 / Math.sqrt(n * MODELLI[modello].informazione(q));

/** L'opinione su una quota, scritta come legge beta, dopo aver visto dei successi. */
export function aggiorna([a, b], successi, prove) {
    const dopo = [a + successi, b + prove - successi],
        F = x => betaFino(x, ...dopo);
    return {
        dopo,
        prima: x => betaDensita(x, a, b),
        densita: x => betaDensita(x, ...dopo),
        media: dopo[0] / (dopo[0] + dopo[1]),
        quota: prove ? successi / prove : null,
        intervallo: [0.025, 0.975].map(p => quantile(F, p, [1e-9, 1 - 1e-9])),
        oltre: x => 1 - F(x)
    };
}
