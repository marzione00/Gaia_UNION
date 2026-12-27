/** Un punteggio e una soglia: a destra si dichiara, a sinistra si tace. Spostandola si scambiano falsi allarmi con casi
 * mancati, e la curva raccoglie tutti gli scambi possibili. */
import { area, caselle, costo, curvaRoc, sogliaMigliore } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { estraiNormale, generatore, istogramma } from '../../statistica.js';
import { pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, pallino, percento, tabellina } from '../punti.js';

export const titolo = 'Classificazione: dove mettere la soglia';
export const predefiniti = {
    positivi: 100,
    negativi: 400,
    distanza: 1.8,
    soglia: 1,
    mancato: 5,
    nomi: ['malati', 'sani'],
    seme: 3
};

export function apri(q) {
    const { conf } = q;
    let { soglia, mancato } = conf,
        s,
        y,
        curva,
        zona;
    const prepara = () => {
            const r = generatore(conf.seme);
            y = Array.from({ length: conf.positivi + conf.negativi }, (_, i) => +(i < conf.positivi));
            s = y.map(v => +estraiNormale(r, v * conf.distanza, 1).toFixed(2));
            curva = curvaRoc(s, y);
            zona = area(s, y);
        },
        costi = () => ({ allarme: 1, mancato });
    prepara();
    const cs = q.corsa('soglia', soglia, {
            min: -2,
            max: 5,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (soglia = v)
        }),
        cc = q.corsa('un caso mancato costa come', mancato, {
            min: 1,
            max: 30,
            scritto: v => (v === 1 ? '1 falso allarme' : `${v} falsi allarmi`),
            al: v => (mancato = v)
        }),
        tavola = document.createElement('div');
    q.aggiungi(
        pulsante('Trova la soglia che costa meno', () => {
            soglia = Math.min(5, sogliaMigliore(s, y, costi()));
            cs.scrivi(soglia);
            q.mostra();
        })
    );
    q.aggiungi(tavola, 'sotto');
    return {
        disegna() {
            const C = caselle(s, y, soglia - 1e-9),
                qui = costo(s, y, soglia - 1e-9, costi()),
                minimo = costo(s, y, sogliaMigliore(s, y, costi()), costi()),
                gruppi = [1, 0].map(k =>
                    istogramma(
                        s.filter((_, i) => y[i] === k),
                        0.25,
                        -3
                    )
                ),
                tetto = Math.max(...gruppi.flat().map(c => c.quanti)) * 1.12,
                P = gruppi.map(
                    (_, k) =>
                        new Piano([-3, 5.5], [0, tetto], {
                            alto: 22 + k * 116,
                            basso: 118 + k * 116,
                            sinistra: 14,
                            destra: 258
                        })
                ),
                R = new Piano([0, 1], [0, 1], { alto: 30, basso: 196, sinistra: 306, destra: 450 });
            q.conti([
                ['precisione', percento(C.precisione)],
                ['richiamo', percento(C.richiamo)],
                ['falsi allarmi fra i negativi', percento(C.falsi)],
                ['costo per cento persone', numero(100 * qui, 1)],
                ['area sotto la curva', numero(zona, 3)]
            ]);
            tavola.replaceChildren(
                tabellina(
                    ['', 'dichiarati', 'lasciati stare', 'in tutto'],
                    [
                        [conf.nomi[0], String(C.VP), String(C.FN), String(conf.positivi)],
                        [conf.nomi[1], String(C.FP), String(C.VN), String(conf.negativi)]
                    ]
                )
            );
            return {
                figura: [
                    ...P.flatMap((p, k) => [
                        ...colonne(p, gruppi[k], { scelta: c => c.da >= soglia - 0.13 }),
                        ...(k
                            ? assi(p)
                            : [sv('line', { x1: p.sinistra, y1: p.basso, x2: p.destra, y2: p.basso, class: 'asse' })]),
                        sv(
                            'text',
                            { x: 16, y: p.alto - 6, class: 'tacca sinistra' },
                            `${conf.nomi[k]}: ${[conf.positivi, conf.negativi][k]}`
                        ),
                        p.verticale(soglia, 'livella')
                    ]),
                    diagonale(R),
                    ...R.assi({ nx: 3, ny: 3 }),
                    R.spezzata(curva, 'migliore'),
                    pallino({ x: R.X(C.falsi), y: R.Y(C.richiamo), r: 6 }, 'due'),
                    sv('text', { x: 306, y: 22, class: 'tacca sinistra' }, 'richiamo'),
                    sv('text', { x: 450, y: 232, class: 'tacca destra' }, 'falsi allarmi')
                ],
                alto: 256,
                bene: qui <= minimo + 1e-9,
                frase:
                    qui <= minimo + 1e-9
                        ? `Con questi costi la soglia ${numero(soglia, 2)} è la più conveniente.`
                        : `Di chi viene dichiarato, ${percento(C.precisione, 0)} lo merita. Restano fuori ${C.FN} casi su ${conf.positivi}.`
            };
        },
        riparti() {
            ({ soglia, mancato } = conf);
            prepara();
            cs.scrivi(soglia);
            cc.scrivi(mancato);
        },
        stato: () => ({ soglia, mancato, area: zona, ...caselle(s, y, soglia - 1e-9) })
    };
}
/** La diagonale di chi tira a sorte. */
const diagonale = R => R.linea([0, 0], [1, 1], 'curva-vera');
