/** Una funzione sconosciuta vista in pochi punti: la previsione e la sua incertezza, stretta vicino ai dati e larga lontano.
 * Toccando si aggiunge o si toglie una misura. */
import { processo } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { pulsante } from '../comune.js';
import { Piano } from '../piano.js';
import { aggiungiOTogli, banda, pallino } from '../punti.js';

export const titolo = 'Processi gaussiani: previsione e incertezza';
export const predefiniti = {
    punti: [
        [1, -0.6],
        [2, 0.4],
        [3.4, 1.1],
        [7, -0.9]
    ],
    finestra: [
        [0, 10],
        [-3, 3]
    ],
    lunga: 1.2,
    alta: 1.2,
    rumore: 0.1,
    guarda: 5
};

export function apri(q) {
    const { conf } = q;
    let { punti, lunga, rumore, guarda } = conf;
    const modello = (l = lunga, r = rumore) =>
            processo(
                punti.map(p => p[0]),
                punti.map(p => p[1]),
                { lunga: l, alta: conf.alta, rumore: r }
            ),
        ampiezza = conf.finestra[0][1] - conf.finestra[0][0],
        cl = q.corsa('quanto lontano si somigliano', lunga, {
            min: 0.1,
            max: ampiezza / 2,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => (lunga = v)
        }),
        cr = q.corsa('rumore delle misure', rumore, {
            min: 0.02,
            max: 1,
            passo: 0.02,
            scritto: v => numero(v, 2),
            al: v => (rumore = v)
        }),
        cg = q.corsa('previsione in x =', guarda, {
            min: conf.finestra[0][0],
            max: conf.finestra[0][1],
            passo: ampiezza / 100,
            scritto: v => numero(v, 1),
            al: v => (guarda = v)
        });
    q.aggiungi(
        pulsante('Scegli la lunghezza più credibile', () => {
            let top = -Infinity;
            for (let l = 0.1; l <= ampiezza / 2 + 1e-9; l += 0.1) {
                const c = modello(l).credibile;
                if (c > top) {
                    top = c;
                    lunga = +l.toFixed(1);
                }
            }
            cl.scrivi(lunga);
            q.mostra();
        })
    );
    const piano = () => new Piano(...conf.finestra, { alto: 12, basso: 296 });
    return {
        disegna() {
            const P = piano(),
                G = modello(),
                V = Array.from({ length: 141 }, (_, k) => {
                    const x = P.x0 + (k / 140) * (P.x1 - P.x0);
                    return [x, G.in(x)];
                }),
                qui = G.in(guarda),
                bordo = s => V.map(([x, v]) => [x, v.media + s * v.deviazione]);
            q.conti([
                [`previsione in ${numero(guarda, 1)}`, `${numero(qui.media, 2)} ± ${numero(1.96 * qui.deviazione, 2)}`],
                ['misure', String(punti.length)],
                ['credibilità dei dati, logaritmo', numero(G.credibile, 2)]
            ]);
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        banda(P, bordo(1.96), bordo(-1.96), 'fascia-dato'),
                        banda(P, bordo(1), bordo(-1), 'fascia-media'),
                        P.spezzata(
                            V.map(([x, v]) => [x, v.media]),
                            'migliore'
                        ),
                        P.verticale(guarda, 'livella'),
                        P.linea(
                            [guarda, qui.media - 1.96 * qui.deviazione],
                            [guarda, qui.media + 1.96 * qui.deviazione],
                            'asta-attesa'
                        )
                    ),
                    ...punti.map(([x, v]) => pallino({ x: P.X(x), y: P.Y(v), r: 5.5 }, 'due'))
                ],
                alto: 320,
                toccato: P,
                frase:
                    qui.deviazione > 0.9 * conf.alta
                        ? 'Qui i dati tacciono quasi del tutto, e la previsione torna al valore di partenza, con tutta la sua incertezza.'
                        : `In ${numero(guarda, 1)} il valore sta, con il 95% di fiducia, fra ${numero(qui.media - 1.96 * qui.deviazione, 2)} e ${numero(qui.media + 1.96 * qui.deviazione, 2)}. Tocca il piano per aggiungere una misura.`
            };
        },
        tocca(dove) {
            punti = aggiungiOTogli(piano(), punti, dove, 1);
        },
        riparti() {
            ({ punti, lunga, rumore, guarda } = conf);
            cl.scrivi(lunga);
            cr.scrivi(rumore);
            cg.scrivi(guarda);
        },
        stato: () => ({
            lunga,
            rumore,
            guarda,
            quante: punti.length,
            credibile: modello().credibile,
            ...modello().in(guarda)
        })
    };
}
