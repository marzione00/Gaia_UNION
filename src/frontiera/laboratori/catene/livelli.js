/** I livelli di una catena di Ising mentre cresce il campo trasversale: con poco campo i due più bassi si toccano quasi, con
 * molto campo il fondamentale resta solo. */
import { numero } from '../../calcolo.js';
import { livelliBassi } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Livelli di energia di una catena di Ising';
export const predefiniti = { qubit: 4, campo: 0.5 };
const MASSIMO = 2,
    PUNTI = 41,
    QUANTI = 8;

export function apri(q) {
    const { conf } = q;
    let { qubit, campo } = conf,
        curve,
        fatte = 0;
    const cn = q.corsa('spin della catena', qubit, { min: 2, max: 12, al: v => (qubit = v) }),
        cc = q.corsa('campo trasversale h, con J = 1', campo, {
            min: 0,
            max: MASSIMO,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (campo = v)
        }),
        /** I salti di energia sopra il fondamentale, per ogni valore del campo. */
        prepara = () => {
            if (fatte === qubit) return;
            const tutte = Array.from({ length: PUNTI }, (_, k) => {
                const h = (k * MASSIMO) / (PUNTI - 1),
                    e = livelliBassi(qubit, 1, h, QUANTI);
                return [h, e.map(v => v - e[0])];
            });
            curve = tutte[0][1].map((_, l) => tutte.map(([h, e]) => [h, e[l]]));
            fatte = qubit;
        },
        qui = () => livelliBassi(qubit, 1, campo, 4);
    return {
        disegna() {
            prepara();
            const e = qui(),
                salto = e[1] - e[0],
                // quanto cala il fondamentale se il campo cresce: la media di X su tutti gli spin
                lato = (livelliBassi(qubit, 1, campo + 1e-4, 1)[0] - livelliBassi(qubit, 1, campo, 1)[0]) / 1e-4,
                P = new Piano([0, MASSIMO], [0, 6], { alto: 34, basso: 236, sinistra: 44, destra: 440 });
            q.conti([
                ['configurazioni', String(2 ** qubit)],
                ['energia più bassa, in unità di J', numero(e[0], 3)],
                ['salto fino al livello successivo', salto < 1e-3 ? 'meno di un millesimo' : numero(salto, 3)],
                ['media di X per ogni spin', numero(-lato / qubit, 2)]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 18, class: 'tacca sinistra' },
                        'energia sopra il livello più basso, in unità di J'
                    ),
                    ...quote(P, [0, 2, 4, 6], v => numero(v, 0)),
                    ...curve
                        .slice(1)
                        .reverse()
                        .map((c, k, l) =>
                            P.spezzata(
                                c.filter(([, y]) => y <= 6.2),
                                `spezzata ${k === l.length - 1 ? 'due' : 'grigia'}`
                            )
                        ),
                    P.spezzata(curve[0], 'spezzata uno'),
                    P.verticale(campo, 'limite-q vera'),
                    pallino({ x: P.X(campo), y: P.Y(0), r: 5 }, 'uno'),
                    pallino({ x: P.X(campo), y: P.Y(Math.min(6, salto)), r: 5 }, 'due'),
                    ...assi(P, { segni: [0, 0.5, 1, 1.5, 2] }),
                    sv('text', { x: 440, y: 270, class: 'tacca destra' }, 'campo trasversale h')
                ],
                alto: 282,
                frase:
                    campo < 0.8
                        ? 'I legami comandano: i due livelli più bassi quasi coincidono, tutti su oppure tutti giù.'
                        : campo > 1.2
                          ? 'Il campo comanda: gli spin puntano di lato e il livello più basso resta solo.'
                          : 'Legami e campo si equivalgono: è qui che la catena cambia comportamento, tanto più bruscamente quanto più è lunga.'
            };
        },
        riparti() {
            ({ qubit, campo } = conf);
            cn.scrivi(qubit);
            cc.scrivi(campo);
        },
        stato: () => {
            const e = qui();
            return { qubit, campo, fondo: e[0], salto: e[1] - e[0] };
        }
    };
}
