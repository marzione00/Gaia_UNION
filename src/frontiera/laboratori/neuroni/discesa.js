/** Tre modi di scendere una valle stretta: il passo semplice rimbalza fra le pareti, l'inerzia ricorda la direzione, Adam dà a
 * ogni peso il suo passo. */
import { numero } from '../../calcolo.js';
import { scendi, VALLE } from '../../neurali.js';
import { PER_POTENZE, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino } from '../punti.js';

export const titolo = 'Algoritmi di discesa: passo semplice, inerzia, Adam';
export const predefiniti = {
    moto: 'semplice',
    passo: 0.02,
    passi: 100,
    rumore: 0,
    memoria: 0.9,
    da: [-4, 0.6],
    seme: 1
};
const FINE = 1e-3;

export function apri(q) {
    const { conf } = q;
    let { passo, rumore, memoria } = conf;
    const cp = q.corsa('passo', passo, {
            min: -3,
            max: 0,
            passo: 0.02,
            ...PER_POTENZE,
            scritto: v => numero(v, 3),
            al: v => (passo = v)
        }),
        cr = q.corsa('disturbo del gradiente', rumore, {
            min: 0,
            max: 4,
            passo: 0.25,
            scritto: v => numero(v, 2),
            al: v => (rumore = v)
        }),
        cm = q.corsa('memoria dell’inerzia', memoria, {
            min: 0,
            max: 0.95,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (memoria = v)
        }),
        cammino = () =>
            scendi(VALLE.g, conf.da, {
                moto: conf.moto,
                passo,
                passi: conf.passi,
                rumore,
                beta: memoria,
                seme: conf.seme
            });
    /** La memoria serve soltanto all'inerzia; Adam ha le sue, fisse. */
    const veste = () => (cm.nodo.hidden = conf.moto !== 'inerzia');
    veste();
    return {
        disegna() {
            const via = cammino(),
                alte = via.map(VALLE.f),
                P = new Piano([-4.6, 4.6], [-1.05, 1.05], { alto: 12, basso: 206 }),
                R = new Piano([0, conf.passi], [-4, 2.2], { alto: 258, basso: 336 }),
                y = v => Math.max(-4, Math.min(2.2, Math.log10(Math.max(v, 1e-9)))),
                arrivo = alte.findIndex((_, k) => alte.slice(k).every(v => v < FINE)),
                scappa = alte.at(-1) > alte[0];
            q.conti([
                ['altezza di partenza', numero(alte[0], 2)],
                [
                    'altezza alla fine',
                    alte.at(-1) < 1e-4 ? 'meno di 0,0001' : alte.at(-1) > 1e4 ? 'oltre 10 000' : numero(alte.at(-1), 4)
                ],
                ['passi per stare sotto 0,001', arrivo < 0 ? 'più di ' + conf.passi : String(arrivo)]
            ]);
            return {
                figura: [
                    ...P.assi({ nx: 6, ny: 4 }),
                    ...P.dentro(
                        ...[0.25, 1, 2.5, 5, 9, 14, 20, 28].map(h =>
                            sv('ellipse', {
                                cx: P.X(0),
                                cy: P.Y(0),
                                rx: (P.X(Math.sqrt(2 * h)) - P.X(0)).toFixed(1),
                                ry: (P.Y(0) - P.Y(Math.sqrt(2 * h) / 8)).toFixed(1),
                                class: 'livello-valle'
                            })
                        ),
                        P.spezzata(via, 'spezzata due sottile'),
                        ...via.map(([a, b], k) => P.punto(a, b, `dato ${k ? 'due' : 'forte'}`, k ? 2.6 : 5))
                    ),
                    pallino({ x: P.X(0), y: P.Y(0), r: 4 }, 'tre'),
                    sv('text', { x: 52, y: 248, class: 'tacca sinistra' }, 'altezza, passo per passo'),
                    ...[-3, -1, 1].flatMap(e => [
                        R.orizzontale(e, 'fine'),
                        sv('text', { x: R.sinistra - 5, y: R.Y(e) + 4, class: 'tacca destra' }, numero(10 ** e, 3))
                    ]),
                    ...assi(R, { segni: [0, 20, 40, 60, 80, 100].filter(v => v <= conf.passi) }),
                    ...R.dentro(
                        R.spezzata(
                            alte.map((v, k) => [k, y(v)]),
                            'spezzata due'
                        )
                    )
                ],
                alto: 362,
                bene: arrivo > 0,
                frase: scappa
                    ? 'Il passo è troppo lungo per la parete ripida: ogni rimbalzo è più alto del precedente.'
                    : arrivo > 0
                      ? `Dopo ${arrivo} passi il punto è in fondo e ci resta.`
                      : rumore
                        ? 'Il disturbo tiene il punto in movimento attorno al fondo.'
                        : 'Il punto scende ancora lungo il fondo della valle, dove la pendenza è minima.'
            };
        },
        riparti() {
            ({ passo, rumore, memoria } = conf);
            cm.scrivi(memoria);
            veste();
            cp.scrivi(passo);
            cr.scrivi(rumore);
        },
        stato: () => {
            const via = cammino();
            return { moto: conf.moto, passo, memoria, passi: via.length - 1, fine: VALLE.f(via.at(-1)) };
        }
    };
}
