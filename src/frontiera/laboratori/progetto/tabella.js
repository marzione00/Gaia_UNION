/** Una tabella di sottoproblemi che si riempie casella per casella: la distanza fra due parole, oppure lo zaino. Toccando una
 * casella si vede da quali altre dipende. */
import { distanza, risali, zaino } from '../../algoritmi.js';
import { el, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Programmazione dinamica: tabella dei sottoproblemi';
export const predefiniti = {
    problema: 'parole',
    a: 'gatto',
    b: 'gelato',
    oggetti: null,
    capienza: 8,
    passo: undefined
};

/** Le caselle, le scritte di righe e colonne, da dove viene ciascuna, quali stanno sulla soluzione. */
function prepara({ problema, a, b, oggetti, capienza }) {
    if (problema === 'zaino') {
        const { T, scelti, valore } = zaino(oggetti, capienza),
            via = [];
        let c = capienza;
        for (let i = oggetti.length; i >= 0; i--) {
            via.unshift([i, c]);
            if (i && T[i][c].preso) c -= oggetti[i - 1][1];
        }
        return {
            T,
            via,
            righe: ['nessuno', ...oggetti.map(o => o[0])],
            colonne: Array.from({ length: capienza + 1 }, (_, k) => k),
            da: (i, j) => {
                if (!i) return [];
                const [, peso] = oggetti[i - 1];
                return [[i - 1, j], ...(j >= peso ? [[i - 1, j - peso]] : [])];
            },
            spiega: (i, j) => {
                if (!i) return 'Nessun oggetto, nessun valore: la prima riga vale zero.';
                const [nome, peso, valore1] = oggetti[i - 1],
                    { v, preso } = T[i][j];
                if (j < peso) return `${nome} pesa ${peso} e in ${j} non entra: si copia la casella sopra, ${v}.`;
                const con = T[i - 1][j - peso].v + valore1;
                return preso
                    ? `Con ${nome} si arriva a ${con}, senza a ${T[i - 1][j].v}: conviene prenderlo.`
                    : `Con ${nome} si arriva a ${con}, senza a ${T[i - 1][j].v}: conviene lasciarlo.`;
            },
            fine: `Il valore migliore è ${valore}, con ${scelti.join(', ')}.`
        };
    }
    const T = distanza(a, b),
        [x, y] = [[...a], [...b]];
    return {
        T,
        via: risali(T),
        righe: ['', ...x],
        colonne: ['', ...y],
        da: (i, j) => [...(i && j ? [[i - 1, j - 1]] : []), ...(i ? [[i - 1, j]] : []), ...(j ? [[i, j - 1]] : [])],
        spiega: (i, j) => {
            const { v, da } = T[i][j];
            if (!i && !j) return 'Due parole vuote sono già uguali: zero.';
            if (!i || !j) return `Una delle due parole è vuota: servono ${v} lettere da aggiungere o togliere.`;
            return da === 'uguale'
                ? `Le lettere ${x[i - 1]} e ${y[j - 1]} sono uguali: si prende la diagonale così com’è, ${v}.`
                : `Le lettere sono diverse: il più piccolo dei tre vicini, più uno, fa ${v}.`;
        },
        fine: `Le due parole distano ${T.at(-1).at(-1).v}.`
    };
}
export function apri(q) {
    const { conf } = q;
    let D = prepara(conf),
        scelta = null;
    const quante = () => D.T.length * D.T[0].length,
        P = q.passi({ ritmo: 260, nome: 'Caselle riempite' }),
        parti = () => {
            D = prepara(conf);
            scelta = null;
            P.nuovi(quante() + 1, conf.passo ?? quante());
        };
    q.aggiungi(el('p', { class: 'lab-spiega' }, 'Tocca una casella per vedere da quali altre viene.'));
    parti();
    let ultimoPasso = P.i;
    return {
        disegna() {
            if (P.i !== ultimoPasso) scelta = null;
            ultimoPasso = P.i;
            const { T, righe, colonne } = D,
                larga = colonne.length,
                piene = P.i,
                tutte = piene === quante(),
                sinistra = conf.problema === 'zaino' ? 84 : 34,
                c = Math.min(44, (LARGO - sinistra - 10) / larga),
                h = Math.min(34, 270 / righe.length),
                X = j => sinistra + j * c,
                Y = i => 30 + i * h,
                ora = scelta ?? (piene && !tutte ? [Math.floor((piene - 1) / larga), (piene - 1) % larga] : null),
                fonti = ora ? D.da(...ora).map(String) : [],
                sullaVia = tutte && !ora ? D.via.map(String) : [];
            return {
                figura: [
                    colonne.map((t, j) => sv('text', { x: X(j) + c / 2, y: 22, class: 'testata' }, t)),
                    righe.map((t, i) =>
                        sv('text', { x: sinistra - 8, y: Y(i) + h / 2 + 5, class: 'testata destra' }, t)
                    ),
                    T.map((r, i) =>
                        r.map(({ v }, j) => {
                            const k = String([i, j]),
                                piena = i * larga + j < piene;
                            return sv(
                                'g',
                                {
                                    class: `casella-tab ${piena ? '' : 'vuota'} ${String(ora) === k ? 'ora' : fonti.includes(k) ? 'fonte' : sullaVia.includes(k) ? 'via' : ''}`
                                },
                                sv('rect', { x: X(j) + 1, y: Y(i) + 1, width: c - 2, height: h - 2, rx: 4 }),
                                piena && sv('text', { x: X(j) + c / 2, y: Y(i) + h / 2 + 5 }, v)
                            );
                        })
                    )
                ],
                alto: Y(righe.length) + 8,
                bene: tutte && !ora,
                frase: ora
                    ? D.spiega(...ora)
                    : tutte
                      ? `${D.fine} Le caselle accese sono la strada della soluzione.`
                      : 'La tabella è vuota. Vai avanti: ogni casella si ricava da quelle già scritte.',
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            [i, j] = [Math.floor((y - 30) / h), Math.floor((x - sinistra) / c)];
                        return i >= 0 && i < righe.length && j >= 0 && j < larga && i * larga + j < piene
                            ? [i, j]
                            : null;
                    }
                }
            };
        },
        riparti: parti,
        tocca: k => (scelta = String(scelta) === String(k) ? null : k),
        stato: () => ({ passo: P.i, fine: D.fine, scelta })
    };
}
