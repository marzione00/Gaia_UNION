/** Il valore di ogni casella di un labirinto: giro dopo giro ognuna copia da ciò che la sua mossa migliore promette, e il
 * valore dell'arrivo si allarga come una macchia. */
import { numero } from '../../calcolo.js';
import { mondo, MOSSE, mosseMigliori, valori } from '../../neurali.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Valore degli stati in un labirinto';
export const predefiniti = {
    mappa: ['...+', '.#.-', 'P...'],
    scivola: 0.2,
    costo: 0.04,
    sconto: 1,
    giro: 0
};
/** Le caselle di un labirinto, con i valori e le frecce; `via` è un cammino da accendere. */
export function disegnaMondo(M, { X = 20, Y = 16, lato, valore = null, mosse = null, via = [], colore = () => 0 }) {
    const posto = s => [X + (s % M.largo) * lato, Y + Math.floor(s / M.largo) * lato];
    return [
        ...M.tutti.flatMap((t, s) => {
            const [x, y] = posto(s),
                c = colore(s),
                scritto = valore?.(s);
            return [
                sv('rect', {
                    x,
                    y,
                    width: lato - 2,
                    height: lato - 2,
                    rx: 5,
                    class: `stanza ${{ '#': 'muro', '+': 'arrivo', '-': 'pericolo', P: 'partenza' }[t] ?? ''}`
                }),
                t === '#' || !c
                    ? null
                    : sv('rect', {
                          x,
                          y,
                          width: lato - 2,
                          height: lato - 2,
                          rx: 5,
                          class: `tinta-stanza ${c < 0 ? 'meno' : ''}`,
                          'fill-opacity': Math.min(0.75, Math.abs(c)).toFixed(3)
                      }),
                scritto
                    ? sv('text', { x: x + lato / 2 - 1, y: y + lato - 12, class: 'tacca nome-tappa' }, scritto)
                    : null,
                mosse && s in mosse
                    ? sv(
                          'text',
                          { x: x + lato / 2 - 1, y: y + lato * 0.45, class: 'freccia-stanza' },
                          MOSSE[mosse[s]].segno
                      )
                    : null
            ];
        }),
        via.length > 1
            ? sv('path', {
                  d: `M${via
                      .map(s =>
                          posto(s)
                              .map(v => v + lato / 2 - 1)
                              .join(' ')
                      )
                      .join('L')}`,
                  class: 'sentiero'
              })
            : null
    ];
}

export function apri(q) {
    const { conf } = q;
    let { scivola, costo, sconto } = conf,
        M,
        storia;
    const conta = () => {
        M = mondo(conf.mappa, { passo: -costo, scivola });
        storia = valori(M, sconto, { giri: 60, tolleranza: 5e-4 });
    };
    conta();
    const P = q.passi({ ritmo: 420 }),
        rifai = da => P.nuovi(storia.length, Math.min(da, storia.length - 1));
    rifai(conf.giro);
    const cambia = f => v => {
            f(v);
            const da = P.i;
            conta();
            rifai(da);
        },
        cs = q.corsa('probabilità di scivolare di lato', scivola, {
            min: 0,
            max: 0.6,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: cambia(v => (scivola = v))
        }),
        cc = q.corsa('costo di ogni passo', costo, {
            min: 0,
            max: 2,
            passo: 0.02,
            scritto: v => numero(v, 2),
            al: cambia(v => (costo = v))
        }),
        cg = q.corsa('peso del futuro', sconto, {
            min: 0.5,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: cambia(v => (sconto = v))
        });
    return {
        disegna() {
            const V = storia[P.i],
                fine = P.i === storia.length - 1,
                mosse = P.i ? mosseMigliori(M, V, sconto) : null,
                lato = Math.min(104, Math.floor(420 / M.largo)),
                forte = Math.max(1, ...V.map(Math.abs));
            q.conti([
                ['giri fatti', String(P.i)],
                ['giri che servono per fermarsi', String(storia.length - 1)],
                ['valore della partenza', numero(V[M.partenza], 3)],
                ['mossa migliore dalla partenza', mosse ? MOSSE[mosse[M.partenza]].nome : '…']
            ]);
            return {
                figura: disegnaMondo(M, {
                    lato,
                    mosse,
                    valore: s =>
                        M.tutti[s] === '+'
                            ? '+1'
                            : M.tutti[s] === '-'
                              ? '−1'
                              : M.tutti[s] === '#'
                                ? ''
                                : numero(V[s], 2),
                    colore: s => (M.tutti[s] === '+' ? 0.7 : M.tutti[s] === '-' ? -0.7 : (0.7 * V[s]) / forte)
                }),
                alto: 24 + M.alto * lato,
                bene: fine,
                frase: !P.i
                    ? 'All’inizio nessuno sa nulla: ogni casella vale zero.'
                    : fine
                      ? 'I valori si sono fermati: ogni casella vale quanto promette la sua mossa migliore.'
                      : 'Ogni casella guarda le vicine e prende ciò che promette la mossa migliore, passo compreso.'
            };
        },
        riparti() {
            ({ scivola, costo, sconto } = conf);
            conta();
            cs.scrivi(scivola);
            cc.scrivi(costo);
            cg.scrivi(sconto);
            rifai(conf.giro);
        },
        stato: () => ({
            scivola,
            costo,
            sconto,
            giro: P.i,
            giri: storia.length - 1,
            partenza: storia[P.i][M.partenza],
            fine: storia.at(-1)[M.partenza],
            mossa: MOSSE[mosseMigliori(M, storia.at(-1), sconto)[M.partenza]].nome
        })
    };
}
