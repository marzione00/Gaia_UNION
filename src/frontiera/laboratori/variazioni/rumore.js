/** Il valore senza rumore ricavato aumentando il rumore: si misura con le porte ripetute una, due, tre volte, e si prolunga la
 * curva all'indietro fino a zero. */
import { numero } from '../../calcolo.js';
import { generatore } from '../../probabilita.js';
import { pesiProlunga, prolunga, smorzato } from '../../quantistica.js';
import { PER_POTENZE, pulsante, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Estrapolazione a rumore zero';
export const predefiniti = { vero: 0.8, guasto: 0.005, porte: 60, colpi: 1000, modo: 'retta', seme: 1 };
const VOLTE = [1, 2, 3],
    MODI = [
        ['retta', 'una retta'],
        ['parabola', 'una parabola'],
        ['esponenziale', 'un esponenziale']
    ];
/** Un numero a campana da due numeri uniformi. */
const campana = caso => Math.sqrt(-2 * Math.log(1 - caso())) * Math.cos(2 * Math.PI * caso());

export function apri(q) {
    const { conf } = q;
    let { vero, guasto, porte, colpi, modo, seme } = conf;
    const cg = q.corsa('errore di ogni porta', guasto, {
            min: -4,
            max: -1.5,
            passo: 0.1,
            ...PER_POTENZE,
            scritto: v => numero(v, 4),
            al: v => (guasto = v)
        }),
        cp = q.corsa('porte del circuito', porte, { min: 10, max: 200, passo: 10, al: v => (porte = v) }),
        cc = q.corsa('esecuzioni per punto', colpi, {
            min: 2,
            max: 6,
            passo: 0.5,
            ...PER_POTENZE,
            scritto: v => numero(v, 0),
            al: v => (colpi = Math.round(v))
        }),
        cm = scelta('Curva', MODI, modo, v => {
            modo = v;
            q.mostra();
        });
    q.comandi.append(
        cm,
        pulsante('Altre misure', () => {
            seme++;
            q.mostra();
        })
    );
    const conto = () => {
        const caso = generatore(seme),
            punti = VOLTE.map(v => {
                const media = smorzato(vero, guasto, porte, v),
                    scarto = Math.sqrt((1 - media * media) / colpi);
                return { v, media, scarto, letto: media + scarto * campana(caso) };
            }),
            letti = punti.map(({ v, letto }) => [v, letto]),
            pesi = pesiProlunga(VOLTE, modo === 'parabola' ? 'parabola' : 'retta'),
            zero = Math.max(-1.5, Math.min(1.5, prolunga(letti, modo))),
            // per l'esponenziale lo scarto si propaga dal logaritmo
            incerto = Math.hypot(
                ...punti.map(
                    (p, k) =>
                        pesi[k] * p.scarto * (modo === 'esponenziale' ? zero / Math.max(0.02, Math.abs(p.letto)) : 1)
                )
            );
        return { punti, letti, zero, incerto };
    };
    return {
        disegna() {
            const { punti, letti, zero, incerto } = conto(),
                P = new Piano([0, 3.3], [0, 1.2], { alto: 34, basso: 236, sinistra: 48, destra: 440 }),
                barra = (x, y, s, c) =>
                    P.linea([x, Math.max(0, y - 2 * s)], [x, Math.min(1.2, y + 2 * s)], `errore-e ${c}`),
                parabola = x =>
                    letti.reduce(
                        (s, [a, y], i) =>
                            s + y * letti.reduce((p, [b], j) => (i === j ? p : (p * (x - b)) / (a - b)), 1),
                        0
                    ),
                linea = l => {
                    const m = l.reduce((s, [, y]) => s + y, 0) / 3,
                        k = (l[2][1] - l[0][1]) / 2;
                    return x => m + k * (x - 2);
                },
                curva =
                    modo === 'parabola'
                        ? parabola
                        : modo === 'retta'
                          ? linea(letti)
                          : (
                                f => x =>
                                    Math.exp(f(x))
                            )(linea(letti.map(([x, y]) => [x, Math.log(Math.max(1e-12, y))])));
            q.conti([
                ['valore letto senza rimedi', numero(punti[0].letto, 3)],
                ['valore prolungato a zero', `${numero(zero, 3)} ± ${numero(incerto, 3)}`],
                ['valore vero', numero(vero, 3)],
                [
                    'errore prima e dopo',
                    `${numero(Math.abs(punti[0].letto - vero), 3)} e ${numero(Math.abs(zero - vero), 3)}`
                ]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, 'valore medio letto'),
                    ...quote(P, [0, 0.4, 0.8, 1.2], v => numero(v, 1)),
                    P.orizzontale(vero, 'limite-q vera'),
                    P.curva(curva, 'spezzata grigia', { a: 0, b: 3.2, passi: 80 }),
                    ...punti.map(p => barra(p.v, p.letto, p.scarto, '')),
                    ...punti.map(p => pallino({ x: P.X(p.v), y: P.Y(p.letto), r: 5 }, 'uno')),
                    barra(0, zero, incerto, 'grosso'),
                    zero >= 0 && zero <= 1.2 ? pallino({ x: P.X(0), y: P.Y(zero), r: 6 }, 'due') : null,
                    ...assi(P, { segni: [0, 1, 2, 3], scrivi: v => (v ? `${v}×` : 'zero') }),
                    sv('text', { x: 440, y: 270, class: 'tacca destra' }, 'quantità di rumore')
                ],
                alto: 282,
                bene: Math.abs(zero - vero) < 0.02 && Math.abs(punti[0].letto - vero) > 0.05,
                frase:
                    incerto > 0.15
                        ? 'Prolungare ingrandisce l’incertezza: servono molte più esecuzioni.'
                        : Math.abs(zero - vero) < Math.abs(punti[0].letto - vero)
                          ? 'Il punto a rumore zero è più vicino al vero di quello letto, e la sua barra è più lunga.'
                          : 'Qui il rimedio peggiora le cose: la curva scelta o le poche esecuzioni portano fuori strada.'
            };
        },
        riparti() {
            ({ vero, guasto, porte, colpi, modo, seme } = conf);
            cg.scrivi(guasto);
            cp.scrivi(porte);
            cc.scrivi(colpi);
            cm.querySelector('select').value = modo;
        },
        stato: () => {
            const { punti, zero, incerto } = conto();
            return { guasto, porte, colpi, modo, letto: punti[0].letto, zero, incerto };
        }
    };
}
