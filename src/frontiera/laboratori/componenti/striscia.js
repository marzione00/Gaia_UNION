/** Una striscia arrotolata: l'ombra più lunga ne confonde i giri, la strada di vicino in vicino la distende. */
import { componenti, distendi, ordineComune, rotolo } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { finestraDi, pallino, TINTE } from '../punti.js';

export const titolo = 'Riduzione non lineare: distanze lungo la superficie';
export const predefiniti = { vicini: 4, massimo: 12, quanti: 90 };

export function apri(q) {
    const { conf } = q;
    let { vicini } = conf;
    const X = rotolo(conf.quanti, 0.03, 1),
        vero = X.map((_, i) => i),
        /** Cinque tratti della striscia, dall'interno verso l'esterno, ciascuno con il suo colore. */
        tratto = i => TINTE[Math.floor((5 * i) / X.length)],
        ombra = componenti(X).punteggi.map(s => s[0]),
        fatte = new Map(),
        strada = () => {
            if (!fatte.has(vicini)) {
                const D = distendi(X, vicini),
                    c = D.posti ? ordineComune(D.posti, vero) : null;
                // il verso di una retta è libero: si sceglie quello che va con la striscia
                fatte.set(vicini, { ...D, comune: c && Math.abs(c), posti: D.posti?.map(v => (c < 0 ? -v : v)) });
            }
            return fatte.get(vicini);
        },
        diOmbra = Math.abs(ordineComune(ombra, vero));
    const c = q.corsa('vicini uniti a ogni punto', vicini, { min: 1, max: conf.massimo, al: v => (vicini = v) });
    return {
        disegna() {
            const D = strada(),
                P = new Piano([-2.5, 2.5], [-2.5, 2.5], { alto: 8, basso: 264, sinistra: 8, destra: 264 }),
                grafico = (nome, valori, alto) => {
                    const G = new Piano([-1, X.length], valori ? finestraDi(valori) : [0, 1], {
                        alto,
                        basso: alto + 100,
                        sinistra: 296,
                        destra: 448
                    });
                    return [
                        sv('text', { x: 296, y: alto - 6, class: 'tacca sinistra' }, nome),
                        G.rettangolo(G.x0, G.x1, G.y0, G.y1, 'foglio-cifra'),
                        ...(valori
                            ? valori.map((v, i) => pallino({ x: G.X(i), y: G.Y(v), r: 2.4 }, tratto(i)))
                            : [sv('text', { x: 372, y: alto + 54, class: 'tacca' }, 'nuvola in pezzi')])
                    ];
                };
            q.conti([
                ['fili fra vicini', String(D.fili.length)],
                ['ordine ritrovato dall’ombra', numero(diOmbra, 3)],
                ['ordine ritrovato dalla strada', D.posti ? numero(D.comune, 3) : 'manca un collegamento']
            ]);
            return {
                figura: [
                    ...D.fili.map(([i, j]) => P.linea(X[i], X[j], 'filo-voto')),
                    ...X.map(([x, y], i) => pallino({ x: P.X(x), y: P.Y(y), r: 3.8 }, tratto(i))),
                    ...grafico('posto dato dall’ombra', ombra, 22),
                    ...grafico('posto dato dalla strada', D.posti, 150),
                    sv('text', { x: 448, y: 268, class: 'tacca destra' }, 'posto vero sulla striscia')
                ],
                alto: 280,
                bene: D.comune > 0.99,
                frase: !D.posti
                    ? 'Con così pochi fili la nuvola resta in pezzi: fra un pezzo e l’altro manca una strada, e le distanze non si possono dire.'
                    : D.comune > 0.99
                      ? 'I fili seguono la striscia: la strada più corta fra due punti la percorre tutta, e la retta la ritrova in ordine.'
                      : 'Troppi vicini aprono scorciatoie fra un giro e l’altro: la strada più corta le prende, e l’ordine si perde.'
            };
        },
        riparti() {
            ({ vicini } = conf);
            c.scrivi(vicini);
        },
        stato: () => ({ vicini, comune: strada().comune, ombra: diOmbra, fili: strada().fili.length })
    };
}
