/** Quanto dura un qubit. Ogni esecuzione ha la sua frequenza, un poco diversa: le lancette si aprono a ventaglio e il contrasto
 * svanisce. Un impulso a metà strada le ribalta e le fa ritrovare. L'energia, intanto, se ne va per conto suo. */
import { numero } from '../../calcolo.js';
import { contrasto, insieme, scarti, ventaglio } from '../../quantistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Rilassamento, decoerenza, eco di spin';
export const predefiniti = { energia: 60, segno: 200, sparse: 0.1, tempo: 10, eco: false };
const FINE = 60,
    CAMPANA = scarti(15),
    [CX, CY, R] = [92, 96, 72];

export function apri(q) {
    const { conf } = q;
    let { energia, segno, sparse, tempo, eco } = conf;
    const micro = v => `${numero(v, 0)} µs`,
        ct = q.corsa('tempo trascorso', tempo, { min: 0, max: FINE, passo: 1, scritto: micro, al: v => (tempo = v) }),
        ce = q.corsa('tempo dell’energia, T₁', energia, {
            min: 10,
            max: 300,
            passo: 5,
            scritto: micro,
            al: v => (energia = v)
        }),
        cs = q.corsa('quanto le frequenze sono sparse', sparse, {
            min: 0,
            max: 0.3,
            passo: 0.01,
            scritto: v => `${numero((1000 * v) / (2 * Math.PI), 1)} kHz`,
            al: v => (sparse = v)
        }),
        spunta = casella('impulso a metà, l’eco', eco, v => {
            eco = v;
            q.mostra();
        });
    q.comandi.append(spunta);
    return {
        disegna() {
            const T2 = insieme(energia, segno),
                resta = (t, come = eco) => Math.exp(-t / T2) * contrasto(sparse, t, FINE, come),
                angoli = ventaglio(CAMPANA, sparse, tempo, FINE, eco),
                lunga = Math.exp(-tempo / T2),
                F = new Piano([0, FINE], [0, 1], { alto: 34, basso: 178, sinistra: 236, destra: 434 }),
                E = new Piano([0, FINE], [0, 1], { alto: 226, basso: 292, sinistra: 236, destra: 434 }),
                punti = f => Array.from({ length: 121 }, (_, k) => [(k * FINE) / 120, f((k * FINE) / 120)]),
                ora = resta(tempo);
            q.conti([
                ['contrasto che resta', percento(ora)],
                ['probabilità di essere ancora in 1', percento(Math.exp(-tempo / energia))],
                ['tempo del segno, T₂', `${numero(T2, 0)} µs`]
            ]);
            return {
                figura: [
                    sv('circle', { cx: CX, cy: CY, r: R, class: 'quadrante-q' }),
                    ...angoli.map(a =>
                        sv('line', {
                            x1: CX,
                            y1: CY,
                            x2: (CX + R * lunga * Math.cos(a)).toFixed(1),
                            y2: (CY - R * lunga * Math.sin(a)).toFixed(1),
                            class: 'lancetta-q sottile'
                        })
                    ),
                    sv('line', { x1: CX, y1: CY, x2: CX + R * ora, y2: CY, class: 'lancetta-q due' }),
                    sv('circle', { cx: CX + R * ora, cy: CY, r: 5, class: 'punta-q due' }),
                    sv('text', { x: 14, y: 196, class: 'tacca sinistra nome-uno' }, 'quindici esecuzioni'),
                    sv('text', { x: 14, y: 214, class: 'tacca sinistra nome-due' }, 'la loro media'),
                    sv('text', { x: 236, y: 22, class: 'tacca sinistra' }, 'contrasto delle frange'),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    F.spezzata(
                        punti(t => resta(t)),
                        'spezzata due'
                    ),
                    pallino({ x: F.X(tempo), y: F.Y(ora), r: 5 }, 'due'),
                    ...(eco
                        ? [
                              F.verticale(FINE / 2, 'limite-q vera'),
                              sv('text', { x: F.X(FINE / 2) + 5, y: 46, class: 'tacca sinistra' }, 'impulso')
                          ]
                        : []),
                    sv('text', { x: 236, y: 214, class: 'tacca sinistra' }, 'quota ancora in 1'),
                    ...quote(E, [0, 1], v => percento(v, 0)),
                    E.spezzata(
                        punti(t => Math.exp(-t / energia)),
                        'spezzata tre'
                    ),
                    pallino({ x: E.X(tempo), y: E.Y(Math.exp(-tempo / energia)), r: 5 }, 'tre'),
                    ...assi(E, { segni: [0, 20, 40, 60], scrivi: v => `${v} µs` })
                ],
                alto: 320,
                bene: eco && tempo === FINE,
                frase: eco
                    ? tempo > FINE / 2
                        ? 'Chi correva davanti ora insegue: alla fine le lancette si ritrovano, e resta la perdita che nessun impulso ripara.'
                        : 'Le lancette si aprono. A metà strada un impulso le ribalterà.'
                    : 'Ogni esecuzione gira per conto suo: la media si accorcia prima che l’energia se ne vada.'
            };
        },
        riparti() {
            ({ energia, segno, sparse, tempo, eco } = conf);
            ct.scrivi(tempo);
            ce.scrivi(energia);
            cs.scrivi(sparse);
            spunta.querySelector('input').checked = eco;
        },
        stato: () => ({ energia, segno, sparse, tempo, eco })
    };
}
