/** Un CNOT visto da due qubit con un nome: sulle configurazioni cambia il bersaglio, sugli stati |+⟩ e |−⟩ cambia il
 * controllo. Le due tabelle hanno le ampiezze prima e dopo. */
import { ampiezza, applica } from '../../circuiti.js';
import { numero } from '../../calcolo.js';
import { coppiaDi, nomiDi } from '../../quantistica.js';
import { el, scelta, sv } from '../comune.js';

export const titolo = 'Registro: chi cambia sotto un CNOT';
export const predefiniti = { controllo: '+', bersaglio: '-', porta: 'CNOT' };
const NOMI = [
        ['0', '|0⟩'],
        ['1', '|1⟩'],
        ['+', '|+⟩'],
        ['-', '|−⟩']
    ],
    scritto = nome => NOMI.find(([k]) => k === nome)[1],
    LATO = 58;

export function apri(q) {
    const { conf } = q;
    let { controllo, bersaglio, porta } = conf;
    const menu = [
        scelta('Qubit 1, controllo', NOMI, controllo, v => {
            controllo = v;
            q.mostra();
        }),
        scelta('Qubit 0, bersaglio', NOMI, bersaglio, v => {
            bersaglio = v;
            q.mostra();
        }),
        scelta(
            'Porta',
            [
                ['CNOT', 'CNOT'],
                ['CZ', 'CZ']
            ],
            porta,
            v => {
                porta = v;
                q.mostra();
            }
        )
    ];
    q.aggiungi(el('div', { class: 'lab-riga' }, ...menu));
    const conto = () => {
        const prima = coppiaDi(controllo, bersaglio),
            dopo = applica(prima, { p: porta === 'CZ' ? 'Z' : 'X', con: [1], su: [0] });
        return { prima, dopo, nomi: nomiDi(dopo) };
    };
    const tabella = (s, x0, nome) => [
        sv('text', { x: x0 + LATO, y: 20, class: 'tacca nome-tappa' }, nome),
        ...[0, 1, 2, 3].flatMap(k => {
            const v = ampiezza(s, k).re,
                [x, y] = [x0 + (k % 2) * LATO, 52 + (k >> 1) * LATO],
                r = Math.abs(v) * (LATO / 2 - 4);
            return [
                sv('rect', { x, y, width: LATO, height: LATO, class: 'cella-q' }),
                r > 0.3
                    ? sv('circle', {
                          cx: x + LATO / 2,
                          cy: y + LATO / 2,
                          r,
                          class: `ampiezza-q${v < 0 ? ' meno' : ''}`
                      })
                    : null,
                sv('text', { x: x + LATO / 2, y: y + LATO / 2 + 5, class: 'tacca nome-tappa' }, numero(v, 2))
            ];
        }),
        ...[0, 1].flatMap(k => [
            sv('text', { x: x0 + (k + 0.5) * LATO, y: 44, class: 'tacca cifre-q' }, String(k)),
            sv('text', { x: x0 - 10, y: 52 + (k + 0.5) * LATO + 5, class: 'tacca cifre-q' }, String(k))
        ])
    ];
    return {
        disegna() {
            const { prima, dopo, nomi } = conto(),
                cambia = nomi && [nomi[0] !== controllo, nomi[1] !== bersaglio],
                frecciaDi = k =>
                    `${scritto([controllo, bersaglio][k])} → ${nomi ? scritto(nomi[k]) : 'nessuno stato suo'}`;
            q.conti([
                ['qubit 1, il controllo', frecciaDi(0)],
                ['qubit 0, il bersaglio', frecciaDi(1)]
            ]);
            return {
                figura: [
                    ...tabella(prima, 44, 'prima'),
                    sv('path', { d: 'M192 108H252M244 101L252 108L244 115', class: 'freccia-schema' }),
                    sv('text', { x: 222, y: 96, class: 'tacca nome-tappa' }, porta),
                    ...tabella(dopo, 296, 'dopo'),
                    sv('text', { x: 222, y: 196, class: 'tacca' }, 'righe: qubit 1, colonne: qubit 0')
                ],
                alto: 210,
                bene: Boolean(cambia && cambia[0] && !cambia[1]),
                frase: !nomi
                    ? 'I due qubit sono intrecciati: dopo la porta nessuno dei due ha più uno stato suo.'
                    : cambia[0] && cambia[1]
                      ? 'Sono cambiati entrambi.'
                      : cambia[0]
                        ? 'È cambiato il controllo, e il bersaglio è rimasto com’era: il segno è tornato indietro.'
                        : cambia[1]
                          ? 'È cambiato il bersaglio: la porta si comporta come dice il suo nome.'
                          : 'Con questi due stati la porta lascia tutto com’era.'
            };
        },
        riparti() {
            ({ controllo, bersaglio, porta } = conf);
            [controllo, bersaglio, porta].forEach((v, k) => (menu[k].querySelector('select').value = v));
        },
        stato: () => ({ controllo, bersaglio, porta, nomi: conto().nomi })
    };
}
