/** Le due mosse che si alternano: ogni punto va dal centro più vicino, ogni centro va in mezzo ai suoi punti. */
import { assegna, kMedie, semina } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { generatore } from '../../statistica.js';
import { pulsante, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { TINTE } from '../punti.js';
import { dipingi, nuvola } from '../zone.js';
import { FINESTRA, NUVOLE } from './nuvole.js';

export const titolo = 'Algoritmo delle k medie: assegnazione e aggiornamento';
export const predefiniti = { dati: 'tre', k: 3, seme: 1, inizio: 'caso' };

/** Un centro: una croce dentro un cerchio, che si distingue dai punti. */
export const croce = (P, [x, y], tinta) =>
    sv(
        'g',
        { class: `centro ${tinta}` },
        sv('circle', { cx: P.X(x).toFixed(1), cy: P.Y(y).toFixed(1), r: 9 }),
        sv('path', { d: `M${P.X(x) - 5} ${P.Y(y)}h10M${P.X(x)} ${P.Y(y) - 5}v10` })
    );

export function apri(q) {
    const { conf } = q;
    let { k, seme, inizio } = conf,
        X,
        K,
        fatte = [];
    const passi = q.passi({ ritmo: 700, nome: 'Mosse' });
    const prepara = () => {
        X = NUVOLE[conf.dati]();
        K = kMedie(X, semina(X, k, generatore(seme), { sparsi: inizio === 'sparsi' }));
        passi.nuovi(K.passi.length);
    };
    const annota = () => fatte.push(K.inerzia);
    prepara();
    annota();
    const daCapo = () => {
            fatte = [];
            prepara();
            annota();
        },
        ck = q.corsa('quanti centri', k, {
            min: 1,
            max: 5,
            al: v => {
                k = v;
                daCapo();
            }
        }),
        campo = scelta(
            'Partenza',
            [
                ['caso', 'da punti a caso'],
                ['sparsi', 'da punti lontani fra loro']
            ],
            inizio,
            v => {
                inizio = v;
                daCapo();
                q.mostra();
            }
        );
    q.comandi.append(campo);
    q.aggiungi(
        pulsante('Un’altra partenza', () => {
            seme++;
            prepara();
            annota();
            q.mostra();
        })
    );
    return {
        disegna() {
            const P = new Piano(...FINESTRA, { alto: 8, basso: 300, sinistra: 14, destra: 446 }),
                S = K.passi[passi.i],
                finito = passi.i === K.passi.length - 1,
                record = Math.min(...fatte);
            q.conti([
                ['somma dei quadrati delle distanze', numero(S.inerzia, 1)],
                ['alla fine di questa partenza', numero(K.inerzia, 1)],
                [`la più bassa, partenze provate: ${fatte.length}`, numero(record, 1)],
                ['punti per gruppo', K.centri.map((_, m) => S.gruppi.filter(g => g === m).length).join('; ')]
            ]);
            return {
                figura: [
                    ...dipingi(P, x => assegna([x], S.centri)[0], 7),
                    ...nuvola(P, X, S.gruppi),
                    // la strada fatta da ogni centro
                    ...S.centri.map((_, m) =>
                        P.spezzata(
                            K.passi.slice(0, passi.i + 1).map(p => p.centri[m]),
                            'strada-centro'
                        )
                    ),
                    ...S.centri.map((c, m) => croce(P, c, TINTE[m]))
                ],
                alto: 308,
                bene: finito && K.inerzia < record + 1e-9,
                frase: finito
                    ? K.inerzia > record * 1.02
                        ? `Fermi, a ${numero(K.inerzia, 1)}: un’altra partenza era arrivata a ${numero(record, 1)}. Questo è un minimo soltanto locale.`
                        : `Fermi: nessun punto cambia più gruppo. La somma è ${numero(K.inerzia, 1)}.`
                    : S.mossa === 'assegna'
                      ? 'Ogni punto ha scelto il centro più vicino. Ora i centri si sposteranno in mezzo ai loro punti.'
                      : 'Ogni centro è andato nella media dei suoi punti. Ora qualche punto cambierà gruppo.'
            };
        },
        riparti() {
            ({ k, seme, inizio } = conf);
            daCapo();
            ck.scrivi(k);
            campo.querySelector('select').value = inizio;
        },
        stato: () => ({
            k,
            passo: passi.i,
            passi: K.passi.length,
            inerzia: K.passi[passi.i].inerzia,
            finale: K.inerzia,
            partenze: fatte.length
        })
    };
}
