/** Quanto conta ogni punto: la leva dice quanto è lontano dagli altri lungo x, lo scarto quanto è lontano dalla retta, la
 * distanza di Cook quanto cambierebbe tutto togliendolo. */
import { numero } from '../../calcolo.js';
import { adatta, colonneDi } from '../../statistica.js';
import { scelta } from '../comune.js';
import { Piano } from '../piano.js';
import { finestraDi, pallino, vicinoA } from '../punti.js';

export const titolo = 'Punti influenti: leva e distanza di Cook';
export const predefiniti = {
    coppie: [
        [1, 2.1],
        [2, 2.9],
        [3, 4.2],
        [4, 4.8],
        [5, 6.1],
        [12, 4]
    ],
    scelto: 5,
    guarda: 'punti'
};

const GUARDA = [
    ['punti', 'i dati e la retta'],
    ['residui', 'gli scarti dalla retta'],
    ['leve', 'le leve e gli scarti']
];

export function apri(q) {
    const { conf } = q;
    let { scelto, guarda } = conf;
    const campo = scelta('Disegno', GUARDA, guarda, v => {
            guarda = v;
            q.mostra();
        }),
        c = q.corsa('punto osservato', scelto + 1, {
            min: 1,
            max: Math.max(...(conf.scelte || [conf]).map(s => (s.coppie || conf.coppie).length)),
            al: v => (scelto = Math.min(conf.coppie.length, v) - 1)
        }),
        modello = coppie =>
            adatta(
                colonneDi(coppie.map(p => p[0])),
                coppie.map(p => p[1])
            );
    q.comandi.append(campo);
    /** Le coordinate da disegnare secondo ciò che si guarda. */
    const posti = M =>
        conf.coppie.map(([x, y], i) =>
            guarda === 'punti'
                ? [x, y]
                : guarda === 'residui'
                  ? [M.attesi[i], M.residui[i]]
                  : [M.leve[i], M.standard[i]]
        );
    const piano = M => {
        const p = posti(M);
        return new Piano(
            finestraDi(
                p.map(v => v[0]),
                0.1
            ),
            finestraDi([...p.map(v => v[1]), ...(guarda === 'punti' ? [] : [0])], 0.15)
        );
    };
    return {
        disegna() {
            const M = modello(conf.coppie),
                senza = modello(conf.coppie.toSpliced(scelto, 1)),
                P = piano(M),
                p = posti(M),
                linea = (b, classe) => P.linea([P.x0, b[0] + b[1] * P.x0], [P.x1, b[0] + b[1] * P.x1], classe),
                cook = M.cook[scelto];
            c.scrivi(scelto + 1);
            q.conti([
                ['leva', `${numero(M.leve[scelto], 3)}, in media ${numero(2 / conf.coppie.length, 3)}`],
                ['scarto standardizzato', numero(M.standard[scelto], 2)],
                ['distanza di Cook', numero(cook, 3)],
                ['pendenza con tutti', numero(M.b[1], 3)],
                ['pendenza senza questo punto', numero(senza.b[1], 3)]
            ]);
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        ...(guarda === 'punti'
                            ? [linea(M.b, 'migliore'), linea(senza.b, 'retta-senza')]
                            : [P.orizzontale(0, 'livella')])
                    ),
                    ...p.map(([x, y], i) =>
                        pallino(
                            { x: P.X(x), y: P.Y(y), r: Math.min(15, 4 + 9 * Math.sqrt(M.cook[i])) },
                            i === scelto ? 'forte' : 'due'
                        )
                    )
                ],
                frase:
                    cook > 1
                        ? `Questo punto comanda: senza di lui la pendenza passa da ${numero(M.b[1], 3)} a ${numero(senza.b[1], 3)}.`
                        : `Togliendo questo punto la pendenza passa da ${numero(M.b[1], 3)} a ${numero(senza.b[1], 3)}. I cerchi più grandi sono i punti che contano di più.`,
                toccato: P
            };
        },
        riparti() {
            ({ scelto, guarda } = conf);
            campo.querySelector('select').value = guarda;
        },
        tocca(dove) {
            const M = modello(conf.coppie),
                k = vicinoA(piano(M), posti(M), dove, 26);
            if (k >= 0) scelto = k;
        },
        stato: () => {
            const M = modello(conf.coppie);
            return {
                scelto,
                leva: M.leve[scelto],
                standard: M.standard[scelto],
                cook: M.cook[scelto],
                b: M.b,
                senza: modello(conf.coppie.toSpliced(scelto, 1)).b
            };
        }
    };
}
