/** Duecento cifre scritte a mano, lette da un modello lineare che ne ha viste altre trecento: le dieci probabilità, gli errori,
 * e quanto la sicurezza dichiarata va d'accordo con i fatti. */
import { confusione, morbide, piuClassi, punteggiDi, taratura } from '../../apprendimento.js';
import { IMPARATE, NUOVE } from '../../apprendimento/cifre.js';
import { numero } from '../../calcolo.js';
import { media } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { pallino, percento } from '../punti.js';

export const titolo = 'Classificazione: dieci cifre scritte a mano';
export const predefiniti = { quale: 0, temperatura: 1, errori: false };

const scala = c => c.toni.map(t => t / 16);
let pronto = null;
/** Il modello si addestra una volta sola, alla prima apertura. */
const modello = () =>
    (pronto ??= piuClassi(
        IMPARATE.map(scala),
        IMPARATE.map(c => c.cifra),
        10,
        { freno: 0.0005, passo: 0.4, giri: 160 }
    ));
/** Una cifra a quadretti, con l'angolo in alto a sinistra e il lato di un quadretto. */
export const quadretti = (toni, x, y, lato, massimo = 16) =>
    toni.map((t, i) =>
        sv('rect', {
            x: x + (i % 8) * lato,
            y: y + Math.floor(i / 8) * lato,
            width: lato + 0.2,
            height: lato + 0.2,
            class: 'tono',
            'fill-opacity': Math.max(0, Math.min(1, t / massimo)).toFixed(3)
        })
    );

export function apri(q) {
    const { conf } = q;
    let { quale, temperatura, errori } = conf;
    const punteggi = NUOVE.map(c => punteggiDi(modello(), scala(c))),
        dette = punteggi.map(z => z.indexOf(Math.max(...z))),
        giuste = dette.map((d, i) => d === NUOVE[i].cifra),
        T = confusione(
            NUOVE.map(c => c.cifra),
            dette,
            10
        ),
        elenco = () => NUOVE.map((_, i) => i).filter(i => !errori || !giuste[i]),
        qui = () => elenco()[Math.min(quale, elenco().length - 1)];
    const cq = q.corsa('quale cifra', quale, {
            min: 0,
            max: NUOVE.length - 1,
            scritto: v => String(Math.min(v, elenco().length - 1) + 1),
            al: v => (quale = v)
        }),
        ct = q.corsa('temperatura', temperatura, {
            min: -10,
            max: 10,
            da: k => 10 ** (k / 10),
            a: v => Math.round(10 * Math.log10(v)),
            scritto: v => numero(v, 2),
            al: v => (temperatura = v)
        }),
        solo = casella('Soltanto quelle sbagliate', errori, v => {
            errori = v;
            quale = Math.min(quale, elenco().length - 1);
            cq.scrivi(quale);
            q.mostra();
        });
    q.aggiungi(solo);
    const numeri = () => {
        const p = punteggi.map(z => morbide(z, temperatura));
        return {
            p,
            sorpresa: media(p.map((v, i) => -Math.log(v[NUOVE[i].cifra]))),
            tara: taratura(
                p.map(v => Math.max(...v)),
                giuste,
                5
            )
        };
    };
    return {
        disegna() {
            const { p, sorpresa, tara } = numeri(),
                i = qui(),
                forte = Math.max(...T.flat()),
                F = new Piano([0, 1], [0, 1], { alto: 216, basso: 352, sinistra: 272, destra: 440 });
            q.conti([
                ['riconosciute', `${giuste.filter(Boolean).length} su ${NUOVE.length}`],
                ['sicurezza media dichiarata', percento(media(p.map(v => Math.max(...v))))],
                ['sorpresa media', numero(sorpresa, 3)],
                ['scarto fra detto e vero', percento(tara.scarto)]
            ]);
            return {
                figura: [
                    sv('rect', { x: 20, y: 20, width: 144, height: 144, class: 'foglio-cifra' }),
                    ...quadretti(NUOVE[i].toni, 20, 20, 18),
                    ...p[i].flatMap((v, c) => [
                        sv('text', { x: 196, y: 30 + c * 15, class: 'tacca destra' }, String(c)),
                        sv('rect', {
                            x: 204,
                            y: 20 + c * 15,
                            width: Math.max(0.5, 180 * v).toFixed(1),
                            height: 11,
                            class: `quota ${c === NUOVE[i].cifra ? 'tre' : c === dette[i] ? 'cinque' : 'spento'}`
                        }),
                        sv(
                            'text',
                            { x: 212 + 180 * v, y: 30 + c * 15, class: 'tacca sinistra' },
                            v > 0.02 ? percento(v, 0) : ''
                        )
                    ]),
                    // la tabella degli scambi: righe le cifre vere, colonne quelle dette
                    sv('text', { x: 20, y: 196, class: 'tacca sinistra' }, 'cifra vera, cifra detta'),
                    ...T.flatMap((r, a) => [
                        sv('text', { x: 28, y: 226 + a * 14, class: 'tacca' }, String(a)),
                        sv('text', { x: 45 + a * 18, y: 212, class: 'tacca' }, String(a)),
                        ...r.map((n, b) =>
                            n
                                ? sv(
                                      'g',
                                      {},
                                      sv('rect', {
                                          x: 37 + b * 18,
                                          y: 215 + a * 14,
                                          width: 17,
                                          height: 13,
                                          class: `quota ${a === b ? 'tre' : 'cinque'}`,
                                          'fill-opacity': a === b ? (n / forte) * 0.8 : 0.9
                                      }),
                                      sv(
                                          'text',
                                          { x: 45.5 + b * 18, y: 225.5 + a * 14, class: 'tacca scambio' },
                                          String(n)
                                      )
                                  )
                                : null
                        )
                    ]),
                    F.linea([0, 0], [1, 1], 'curva-vera'),
                    ...F.assi({ nx: 3, ny: 3 }),
                    F.spezzata(
                        tara.fasce.filter(f => f.quanti).map(f => [f.detta, f.vera]),
                        'spezzata due'
                    ),
                    ...tara.fasce
                        .filter(f => f.quanti)
                        .map(f =>
                            pallino({ x: F.X(f.detta), y: F.Y(f.vera), r: 3 + Math.sqrt(f.quanti) / 2.4 }, 'due')
                        ),
                    sv('text', { x: 272, y: 208, class: 'tacca sinistra' }, 'quota giusta'),
                    sv('text', { x: 440, y: 382, class: 'tacca destra' }, 'sicurezza dichiarata')
                ],
                alto: 390,
                frase: giuste[i]
                    ? `È un ${NUOVE[i].cifra}, e il modello lo dice con sicurezza ${percento(p[i][dette[i]], 0)}.`
                    : `È un ${NUOVE[i].cifra}, e il modello dice ${dette[i]} con sicurezza ${percento(p[i][dette[i]], 0)}.`
            };
        },
        riparti() {
            ({ quale, temperatura, errori } = conf);
            cq.scrivi(quale);
            ct.scrivi(temperatura);
            solo.querySelector('input').checked = errori;
        },
        stato: () => {
            const { sorpresa, tara } = numeri();
            return { quale: qui(), temperatura, giuste: giuste.filter(Boolean).length, sorpresa, scarto: tara.scarto };
        }
    };
}
