/** Una porta controllata smontata in tre pezzi e due CNOT. Con il controllo a 0 i pezzi si annullano, con il controllo a 1 due
 * mezzi giri li rovesciano e resta la porta intera. */
import { vettore } from '../../bloch.js';
import { circuito } from '../../circuiti.js';
import { numero } from '../../calcolo.js';
import { catena, divario, giro, nota, porta, smonta, strada } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { Palla } from '../giri/palla.js';
import { schema } from '../registro/schema.js';

export const titolo = 'Officina: una porta controllata in tre pezzi';
export const predefiniti = { porta: 'RY', acceso: true, stato: [60, 50], passo: 0 };
const PORTE = {
        SX: ['√X', () => nota('SX')],
        H: ['H', () => nota('H')],
        T: ['T', () => nota('T')],
        RY: ['un giro di 60° attorno a y', () => giro([0, 1, 0], 60)]
    },
    X = giro([1, 0, 0], 180),
    RAD = Math.PI / 180,
    NOMI = ['il primo pezzo', 'il primo CNOT', 'il pezzo di mezzo', 'il secondo CNOT', 'l’ultimo pezzo'];

export function apri(q) {
    const { conf } = q;
    let { porta: quale, acceso } = conf;
    const P = q.passi({ nome: 'I cinque passi', ritmo: 1200 });
    const menu = q.aggiungi(
            scelta(
                'Porta da controllare',
                Object.entries(PORTE).map(([k, [nome]]) => [k, nome]),
                quale,
                v => {
                    quale = v;
                    P.nuovi(6, 0);
                    q.mostra();
                }
            )
        ),
        filo = q.aggiungi(
            scelta(
                'Qubit di controllo',
                [
                    ['1', 'a 1'],
                    ['0', 'a 0']
                ],
                acceso ? '1' : '0',
                v => {
                    acceso = v === '1';
                    P.nuovi(6, P.i);
                    q.mostra();
                }
            )
        );
    P.nuovi(6, conf.passo);
    const niente = [1, 0, 0, 0],
        passi = () => {
            const { primo, mezzo, ultimo } = smonta(PORTE[quale][1]()),
                scambio = acceso ? X : niente;
            return [primo, scambio, mezzo, scambio, ultimo];
        };
    return {
        disegna() {
            const S = new Palla(104, 214, 86),
                G = passi(),
                inizio = vettore(conf.stato[0] * RAD, conf.stato[1] * RAD),
                meta = porta(PORTE[quale][1](), inizio),
                { angoli } = smonta(PORTE[quale][1]()),
                C = circuito(2, [
                    { p: 'I', su: 0 },
                    { p: 'X', con: [1], su: 0 },
                    { p: 'I', su: 0 },
                    { p: 'X', con: [1], su: 0 },
                    { p: 'I', su: 0 }
                ]);
            ['C', '', 'B', '', 'A'].forEach((nome, k) => (C.porte[k].nome = nome));
            let qui = inizio;
            const vie = G.slice(0, P.i).map((g, k) => {
                    const v = strada(g, qui);
                    qui = porta(g, qui);
                    return S.via(v, `traccia-giro ${k % 2 ? 'seconda' : ''}`);
                }),
                finito = P.i === 5,
                tutto = divario(catena(G), acceso ? PORTE[quale][1]() : niente) < 1e-3;
            q.conti([
                ['tre angoli della porta', angoli.map(v => `${numero(v, 0)}°`).join(', ')],
                ['controllo', acceso ? '1: i due CNOT girano il bersaglio' : '0: i due CNOT tacciono']
            ]);
            return {
                figura: [
                    schema(C, {
                        da: 14,
                        alto: 26,
                        passo: 44,
                        stretto: 70,
                        ket: false,
                        classe: k => (k === P.i - 1 ? 'qui' : k >= P.i ? 'dopo' : '')
                    }),
                    ...S.fondo(),
                    ...vie,
                    S.pallino(inizio, 'punta-q uno', 5),
                    S.pallino(meta, 'anello-giro due', 9),
                    S.pallino(qui, 'punta-q due', 5),
                    sv('text', { x: 236, y: 176, class: 'tacca sinistra nome-uno' }, 'blu: la partenza'),
                    sv('text', { x: 236, y: 198, class: 'tacca sinistra nome-due' }, 'pieno: dove si trova adesso'),
                    sv('text', { x: 236, y: 220, class: 'tacca sinistra nome-due' }, 'cerchio: dove lo manda la porta')
                ],
                alto: 320,
                bene: finito && tutto,
                frase: !P.i
                    ? 'Il qubit di sotto sta per attraversare tre pezzi, C, B e A, e due CNOT.'
                    : finito
                      ? acceso
                          ? 'Controllo a 1: il bersaglio è arrivato dove lo manda la porta intera.'
                          : 'Controllo a 0: i tre pezzi si sono annullati, e il bersaglio è tornato alla partenza.'
                      : `Ha appena agito ${NOMI[P.i - 1]}.`
            };
        },
        riparti() {
            ({ porta: quale, acceso } = conf);
            menu.querySelector('select').value = quale;
            filo.querySelector('select').value = acceso ? '1' : '0';
            P.nuovi(6, conf.passo);
        },
        stato: () => ({ porta: quale, acceso, passo: P.i })
    };
}
