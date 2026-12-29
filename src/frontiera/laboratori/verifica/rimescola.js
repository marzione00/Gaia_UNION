/** Se il trattamento fosse inutile le etichette sarebbero intercambiabili: si rimescolano, si ricalcola la differenza, e si
 * guarda quanto spesso esce una differenza grande come quella vista. */
import { numero } from '../../calcolo.js';
import { istogramma, media, mescola, generatore, rimescola } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, fila, finestraDi, impila, pallino, scriviP } from '../punti.js';

export const titolo = 'Test di permutazione: differenza fra due gruppi';
export const predefiniti = {
    gruppi: [
        [12, 15, 17, 18, 21],
        [9, 11, 12, 14, 15]
    ],
    nomi: ['trattati', 'controllo'],
    unita: '',
    mescolate: 0
};

export function apri(q) {
    const { conf } = q;
    let R = rimescola(...conf.gruppi),
        ordine = null,
        quante = conf.mescolate;
    /** L'ordine in cui si mostrano le divisioni è a caso, sempre lo stesso. */
    const prepara = () => {
            R = rimescola(...conf.gruppi);
            ordine = mescola(R.differenze, generatore(7));
        },
        TAGLI = [0, 1, 2, 3, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000],
        tagli = () => [...TAGLI.filter(t => t < R.differenze.length), R.differenze.length];
    prepara();
    const c = q.corsa('rimescolamenti', quante, {
        min: 0,
        max: 1,
        passo: 0.01,
        da: k => tagli()[Math.round(k * (tagli().length - 1))],
        a: v => Math.max(0, tagli().indexOf(v)) / (tagli().length - 1),
        scritto: v => numero(v, 0),
        al: v => (quante = v)
    });
    return {
        disegna() {
            const [a, b] = conf.gruppi,
                dati = [...a, ...b],
                fatte = ordine.slice(0, quante),
                vista = R.vista,
                grande = d => Math.abs(d) >= Math.abs(vista) - 1e-9,
                estreme = fatte.filter(grande).length,
                tutte = quante === R.differenze.length,
                f = finestraDi(dati, 0.08),
                P = [fila(f, 22, 54), fila(f, 80, 112)],
                D = finestraDi([...R.differenze, vista], 0.05),
                valori = [...new Set(R.differenze.map(d => +d.toFixed(9)))].sort((x, y) => x - y),
                largo = Math.max((D[1] - D[0]) / 42, Math.min(...valori.slice(1).map((v, i) => v - valori[i]))),
                I = fatte.length ? istogramma(fatte, largo, vista - largo / 2) : [],
                H = new Piano(D, [0, Math.max(3, ...I.map(x => x.quanti)) * 1.06], {
                    alto: 162,
                    basso: 286,
                    sinistra: 16,
                    destra: 444
                }),
                con = v => `${numero(v, 2)}${conf.unita ? ' ' + conf.unita : ''}`;
            q.conti([
                ['differenza osservata', con(vista)],
                [
                    'divisioni possibili',
                    R.esatto ? numero(R.differenze.length, 0) : 'troppe: se ne estraggono cinquemila'
                ],
                [
                    'almeno altrettanto grandi',
                    quante ? `${numero(estreme, 0)} su ${numero(quante, 0)}` : 'nessuna prova ancora'
                ],
                ['p', tutte ? scriviP(R.p) : quante ? `circa ${scriviP(estreme / quante)}` : 'da calcolare']
            ]);
            return {
                figura: [
                    ...conf.gruppi.flatMap((g, i) => [
                        sv(
                            'text',
                            { x: 16, y: P[i].alto - 8, class: 'tacca sinistra' },
                            `${conf.nomi[i]}, media ${con(media(g))}`
                        ),
                        ...impila(P[i], g, { r: 4.5 }).map(p => pallino(p, i ? 'uno' : 'due')),
                        P[i].linea([media(g), 0], [media(g), 1], i ? 'media-uno' : 'media-due')
                    ]),
                    ...assi(P[1]),
                    sv(
                        'text',
                        { x: 16, y: 152, class: 'tacca sinistra' },
                        'differenze fra le medie con le etichette a caso'
                    ),
                    ...colonne(H, I, { scelta: x => grande((x.da + x.a) / 2) }),
                    H.verticale(vista, 'livella'),
                    ...assi(H)
                ],
                alto: 308,
                frase: tutte
                    ? `${R.esatto ? 'Tutte le divisioni provate' : 'Cinquemila rimescolamenti'}: se il gruppo non contasse, una differenza così grande uscirebbe con probabilità ${scriviP(R.p)}.`
                    : quante
                      ? `Dopo ${numero(quante, 0)} rimescolamenti, ${numero(estreme, 0)} differenze sono almeno grandi come quella vista.`
                      : 'Sposta il cursore: ogni rimescolamento distribuisce a caso le etichette fra gli stessi valori.'
            };
        },
        riparti() {
            prepara();
            quante = conf.mescolate;
            c.scrivi(quante);
        },
        stato: () => ({ quante, vista: R.vista, p: R.p, possibili: R.differenze.length })
    };
}
