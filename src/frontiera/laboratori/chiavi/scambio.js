/** Sedici fotoni, uno per colonna: il bit e la base di Ada, il filtro di Eva se c'è, la base di Bruno e la sua lettura. Restano
 * soltanto le colonne in cui Ada e Bruno hanno scelto la stessa base. */
import { numero } from '../../calcolo.js';
import { gradiDi, scambioBB84 } from '../../quantistica.js';
import { casella, pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Protocollo BB84';
export const predefiniti = { eva: 0, seme: 4, basi: true };
const QUANTI = 16,
    X = k => 104 + 23 * k,
    BASI = ['+', '×'];
/** La polarizzazione di un fotone: una doppia freccia inclinata. */
const freccina = (x, y, gradi, classe) => {
    const t = (gradi * Math.PI) / 180,
        [dx, dy] = [8.5 * Math.cos(t), 8.5 * Math.sin(t)];
    return sv('line', { x1: x - dx, y1: y + dy, x2: x + dx, y2: y - dy, class: `luce-q ${classe}` });
};

export function apri(q) {
    const { conf } = q;
    let { eva, seme, basi } = conf,
        fotoni,
        tanti;
    const ce = q.corsa('fotoni fermati da Eva', eva, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: v => {
                eva = v;
                conta();
            }
        }),
        spunta = casella('annunciate le basi', basi, v => {
            basi = v;
            q.mostra();
        }),
        /** I sedici del disegno, e quattromila per vedere dove vanno le quote. */
        conta = () => {
            fotoni = scambioBB84({ n: QUANTI, eva, seme });
            tanti = scambioBB84({ n: 4000, eva, seme: seme + 500 });
        };
    q.comandi.append(
        pulsante('Altri fotoni', () => {
            seme++;
            conta();
            q.mostra();
        })
    );
    q.aggiungi(spunta);
    conta();
    const riga = (y, nome, celle, classe = '') => [
        sv('text', { x: 84, y: y + 5, class: `tacca destra ${classe}` }, nome),
        ...celle
    ];
    return {
        disegna() {
            const tenuti = fotoni.filter(f => f.tenuto),
                errori = tenuti.filter(f => f.errore).length,
                t = tanti.filter(f => f.tenuto),
                Q = t.filter(f => f.errore).length / t.length,
                cifra = (k, y, v, classe = '') =>
                    sv('text', { x: X(k), y: y + 5, class: `tacca cifre-q ${classe}` }, v),
                spenta = f => (basi && !f.tenuto ? 'spente' : '');
            q.conti([
                ['posizioni tenute', `${tenuti.length} su ${QUANTI}`],
                ['cifre diverse fra le tenute', String(errori)],
                ['quota di errori su quattromila fotoni', percento(Q)]
            ]);
            return {
                figura: [
                    ...fotoni.map((f, k) =>
                        basi && f.tenuto
                            ? sv('rect', {
                                  x: X(k) - 11,
                                  y: 12,
                                  width: 22,
                                  height: 246,
                                  rx: 5,
                                  class: f.errore ? 'zona-s due' : 'cella-q trovata'
                              })
                            : null
                    ),
                    ...riga(
                        30,
                        'bit di Ada',
                        fotoni.map((f, k) => cifra(k, 30, f.a, spenta(f)))
                    ),
                    ...riga(
                        56,
                        'base di Ada',
                        fotoni.map((f, k) => cifra(k, 56, BASI[f.A], spenta(f)))
                    ),
                    ...riga(
                        84,
                        'fotone',
                        fotoni.map((f, k) => freccina(X(k), 84, gradiDi(f.A, f.a), ''))
                    ),
                    ...riga(
                        118,
                        'Eva',
                        fotoni.flatMap((f, k) =>
                            f.E === null
                                ? [cifra(k, 118, '·', 'spente')]
                                : [cifra(k, 112, BASI[f.E]), freccina(X(k), 132, gradiDi(f.E, f.e), '')]
                        ),
                        'nome-quattro'
                    ),
                    ...riga(
                        162,
                        'base di Bruno',
                        fotoni.map((f, k) => cifra(k, 162, BASI[f.B], spenta(f)))
                    ),
                    ...riga(
                        190,
                        'legge',
                        fotoni.map((f, k) => cifra(k, 190, f.b, spenta(f)))
                    ),
                    sv('line', { x1: 14, y1: 210, x2: 458, y2: 210, class: 'fine' }),
                    ...riga(
                        236,
                        'chiave',
                        basi
                            ? fotoni.map((f, k) => (f.tenuto ? cifra(k, 236, f.b, f.errore ? 'esito-no' : '') : null))
                            : []
                    )
                ],
                alto: 268,
                bene: eva === 0 && basi,
                frase: !basi
                    ? 'Le basi sono ancora segrete: Bruno ha sedici letture e ignora quali valgano.'
                    : eva === 0
                      ? 'Dove le basi coincidono le cifre sono uguali: quella è la chiave. Le altre colonne si buttano.'
                      : Q < 0.02
                        ? 'Eva ascolta poco, e i suoi errori si confondono con il caso.'
                        : `Eva lascia tracce: su cento posizioni tenute circa ${numero(100 * Q, 0)} sono sbagliate.`
            };
        },
        riparti() {
            ({ eva, seme, basi } = conf);
            ce.scrivi(eva);
            spunta.querySelector('input').checked = basi;
            conta();
        },
        stato() {
            const t = tanti.filter(f => f.tenuto);
            return {
                eva,
                seme,
                basi,
                fotoni: fotoni.map(f => ({ ...f })),
                tenuti: t.length / tanti.length,
                errore: t.filter(f => f.errore).length / t.length
            };
        }
    };
}
