/** Lo stesso circuito su macchine con collegamenti diversi: due qubit agiscono insieme soltanto se sono vicini, e per
 * avvicinarli si aggiungono scambi. */
import { circuito, daTesto } from '../../circuiti.js';
import { instrada, profondita } from '../../quantistica.js';
import { aParole, scelta, sv } from '../comune.js';
import { schema } from '../registro/schema.js';

export const titolo = 'Officina: un circuito sulla mappa di una macchina';
export const predefiniti = { porte: 'H 3; CNOT 3 0; CNOT 2 0; CNOT 3 1', mappa: 'linea', passo: 0 };
/** Quattro posti: dove si disegnano e quali sono collegati. */
export const MAPPE = {
    linea: [
        'in linea',
        [
            [40, 0],
            [40, 1],
            [40, 2],
            [40, 3]
        ],
        [
            [0, 1],
            [1, 2],
            [2, 3]
        ]
    ],
    anello: [
        'ad anello',
        [
            [24, 0.4],
            [78, 1],
            [78, 2],
            [24, 2.6]
        ],
        [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 0]
        ]
    ],
    stella: [
        'a stella',
        [
            [52, 1.5],
            [18, 0.3],
            [90, 0.9],
            [40, 2.8]
        ],
        [
            [0, 1],
            [0, 2],
            [0, 3]
        ]
    ],
    tutti: [
        'tutti con tutti',
        [
            [22, 0.3],
            [86, 0.3],
            [86, 2.5],
            [22, 2.5]
        ],
        [
            [0, 1],
            [0, 2],
            [0, 3],
            [1, 2],
            [1, 3],
            [2, 3]
        ]
    ]
};
const N = 4;

export function apri(q) {
    const { conf } = q;
    let mappa = conf.mappa,
        fatto;
    const P = q.passi({ nome: 'Porte eseguite', ritmo: 1100 }),
        parti = da => {
            fatto = instrada(daTesto(N, conf.porte), MAPPE[mappa][2]);
            P.nuovi(fatto.porte.length + 1, Math.min(da, fatto.porte.length));
        };
    parti(conf.passo);
    const menu = q.aggiungi(
        scelta(
            'Collegamenti',
            Object.entries(MAPPE).map(([k, [nome]]) => [k, nome]),
            mappa,
            v => {
                mappa = v;
                parti(0);
                q.mostra();
            }
        )
    );
    /** Quale qubit si trova in ogni posto dopo le prime `k` porte. */
    const ospiti = k => {
        const chi = Array.from({ length: N }, (_, p) => p);
        for (const g of fatto.porte.slice(0, k))
            if (g.aggiunta) [chi[g.su[0]], chi[g.su[1]]] = [chi[g.su[1]], chi[g.su[0]]];
        return chi;
    };
    return {
        disegna() {
            const [, posti, archi] = MAPPE[mappa],
                XY = p => [posti[p][0] + 8, 44 + posti[p][1] * 48],
                qui = fatto.porte[P.i - 1],
                usati = qui ? [...(qui.con || []), ...qui.su] : [],
                chi = ospiti(P.i),
                C = circuito(N, fatto.porte),
                doppie = daTesto(N, conf.porte).porte.filter(g => g.con.length + g.su.length > 1).length;
            q.conti([
                ['scambi aggiunti', String(fatto.scambi)],
                ['CNOT, contandone tre per scambio', `${doppie + 3 * fatto.scambi}, invece di ${doppie}`],
                ['profondità', String(profondita(C))]
            ]);
            return {
                figura: [
                    sv('text', { x: 12, y: 18, class: 'tacca sinistra' }, 'la macchina'),
                    ...archi.map(([a, b]) => {
                        const [x1, y1] = XY(a),
                            [x2, y2] = XY(b),
                            acceso = usati.includes(a) && usati.includes(b);
                        return sv('line', { x1, y1, x2, y2, class: `filo-c ${acceso ? 'scelto' : ''}` });
                    }),
                    ...posti.map((_, p) => {
                        const [x, y] = XY(p);
                        return [
                            sv('circle', {
                                cx: x,
                                cy: y,
                                r: 14,
                                class: `nodo-q ${usati.includes(p) ? 'smentita' : ''}`
                            }),
                            sv('text', { x, y: y + 5, class: 'tacca segno-q' }, String(chi[p]))
                        ];
                    }),
                    sv('text', { x: 140, y: 18, class: 'tacca sinistra' }, 'il circuito, posto per posto'),
                    schema(C, {
                        da: 140,
                        alto: 44,
                        passo: 48,
                        ket: false,
                        stretto: 40,
                        classe: k =>
                            `${fatto.porte[k].aggiunta ? 'ritocco ' : ''}${k === P.i - 1 ? 'qui' : k >= P.i ? 'dopo' : ''}`
                    })
                ],
                alto: 214,
                bene: fatto.scambi === 0,
                frase: !P.i
                    ? fatto.scambi
                        ? `Su questa macchina servono ${fatto.scambi === 1 ? 'uno scambio' : `${fatto.scambi} scambi`}. Avanza per vedere dove finiscono i qubit.`
                        : 'Su questa macchina tutte le coppie del circuito sono già vicine.'
                    : qui.aggiunta
                      ? `Scambio fra i posti ${aParole(qui.su)}: due qubit si avvicinano di un passo.`
                      : usati.length > 1
                        ? `I due qubit sono vicini, e la porta fra i posti ${aParole(usati)} può agire.`
                        : 'Una porta su un qubit solo agisce in qualunque posto.'
            };
        },
        riparti() {
            mappa = conf.mappa;
            menu.querySelector('select').value = mappa;
            parti(conf.passo);
        },
        stato: () => ({ mappa, scambi: fatto.scambi, passo: P.i, posto: fatto.posto })
    };
}
