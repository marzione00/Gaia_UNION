/** Il rumore cancella una forma, e una stima del punto pulito la fa tornare passo dopo passo. Con gli esempi presi alla lettera
 * ricompaiono soltanto quelli; con un alone attorno a ognuno nascono punti nuovi. */
import { lune, anelli } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { novita, partenze, resto, togliRumore } from '../../neurali.js';
import { media } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { pallino, percento } from '../punti.js';

export const titolo = 'Modelli di diffusione: aggiunta e rimozione del rumore';
export const predefiniti = { esempi: 'lune', alone: 0.1, passi: 40, seme: 1, passo: 0 };
/** Gli esempi da cui si impara, spostati attorno all'origine. */
export const ESEMPI = {
    lune: () =>
        lune(40, 0.06, 2)
            .flat()
            .map(([x, y]) => [(x - 0.5) * 1.3, (y - 0.25) * 1.3]),
    anello: () => anelli(80, 0.05, 3)[1].map(p => p.map(v => v * 0.9)),
    pochi: () => [
        [-1.2, 0.8],
        [1.1, 1],
        [0.9, -1],
        [-0.8, -1.1],
        [0.1, 0.1]
    ]
};
const QUANTI = 140;

export function apri(q) {
    const { conf } = q;
    let alone = conf.alone,
        E,
        vie;
    const conta = () => {
        E = ESEMPI[conf.esempi]();
        vie = partenze(QUANTI, conf.seme).map(x => togliRumore(x, E, { passi: conf.passi, alone }));
    };
    conta();
    const P = q.passi({ ritmo: 110 });
    P.nuovi(conf.passi + 1, conf.passo);
    const ca = q.corsa('alone attorno a ogni esempio', alone, {
        min: 0,
        max: 0.5,
        passo: 0.02,
        scritto: v => numero(v, 2),
        al: v => {
            alone = v;
            conta();
        }
    });
    return {
        disegna() {
            const F = new Piano([-3, 3], [-2.6, 2.6], { alto: 12, basso: 330 }),
                t = 1 - P.i / conf.passi,
                qui = vie.map(v => v[P.i]),
                fine = P.i === conf.passi,
                nuovo = media(
                    novita(
                        vie.map(v => v.at(-1)),
                        E
                    )
                );
            q.conti([
                ['segno che resta della forma', percento(resto(t), 0)],
                ['punti inventati', String(QUANTI)],
                ['distanza media dall’esempio più vicino', fine ? numero(nuovo, 3) : '…']
            ]);
            return {
                figura: [
                    ...F.assi({ nx: 6, ny: 4 }),
                    ...F.dentro(
                        ...E.map(([x, y]) => F.punto(x, y, 'esempio-visto', 5.5)),
                        ...(fine ? [] : vie.slice(0, 12).map(v => F.spezzata(v.slice(0, P.i + 1), 'scia')))
                    ),
                    ...qui
                        .filter(([x, y]) => Math.abs(x) < 3 && Math.abs(y) < 2.6)
                        .map(([x, y]) => pallino({ x: F.X(x), y: F.Y(y), r: 3 }, 'due')),
                    sv('text', { x: 52, y: 366, class: 'tacca sinistra nome-uno' }, 'esempi visti'),
                    sv('text', { x: 180, y: 366, class: 'tacca sinistra nome-due' }, 'punti che nascono dal rumore')
                ],
                alto: 376,
                bene: fine && nuovo > 0.02,
                frase: !P.i
                    ? 'Si parte da rumore puro: nessun punto sa ancora dove andrà.'
                    : !fine
                      ? 'A ogni passo ogni punto si sposta verso la stima del suo punto pulito.'
                      : alone < 0.02
                        ? 'Senza alone ogni punto finisce sopra un esempio già visto: il modello ricopia.'
                        : alone > 0.3
                          ? 'L’alone è così largo che la forma si perde.'
                          : 'I punti nuovi stanno sulla forma, e quasi nessuno coincide con un esempio.'
            };
        },
        riparti() {
            ({ alone } = conf);
            ca.scrivi(alone);
            conta();
            P.nuovi(conf.passi + 1, conf.passo);
        },
        stato: () => ({
            alone,
            passo: P.i,
            nuovo: media(
                novita(
                    vie.map(v => v.at(-1)),
                    E
                )
            )
        })
    };
}
