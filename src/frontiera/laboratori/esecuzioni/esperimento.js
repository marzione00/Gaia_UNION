/** Il gioco delle due domande eseguito da una macchina: quattro circuiti, tante esecuzioni ciascuno, qualche guasto. Il
 * risultato ha una barra d'errore, e deve stare tutto sopra 2. */
import { numero } from '../../calcolo.js';
import { esperimento } from '../../quantistica.js';
import { PER_POTENZE, pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Esecuzioni: un esperimento con i suoi guasti';
export const predefiniti = { angoli: [0, 90, 45, -45], intatte: 0.95, lettura: 0.02, colpi: 200, seme: 10 };

export function apri(q) {
    const { conf } = q;
    let { intatte, lettura, colpi, seme } = conf;
    const ci = q.corsa('coppie arrivate intatte', intatte, {
            min: 0.5,
            max: 1,
            passo: 0.01,
            scritto: v => percento(v, 0),
            al: v => (intatte = v)
        }),
        cl = q.corsa('errore di ogni lettura', lettura, {
            min: 0,
            max: 0.15,
            passo: 0.005,
            scritto: v => percento(v),
            al: v => (lettura = v)
        }),
        cc = q.corsa('esecuzioni per ognuno dei quattro circuiti', colpi, {
            min: 1,
            max: 4,
            passo: 0.02,
            da: x => Math.round(PER_POTENZE.da(x)),
            a: PER_POTENZE.a,
            al: v => (colpi = v)
        });
    q.comandi.append(
        pulsante('Ripeti l’esperimento', () => {
            seme++;
            q.mostra();
        })
    );
    const fatto = () => esperimento({ angoli: conf.angoli, intatte, lettura, colpi, seme });
    return {
        disegna() {
            const E = fatto(),
                x = v => 30 + (400 * v) / 4,
                mezzo = 292,
                sicuro = E.S - 2 * E.errore > 2;
            q.conti([
                ['somma misurata', `${numero(E.S, 3)} ± ${numero(E.errore, 3)}`],
                ['valore a cui tende', numero(E.vero, 3)],
                ['distanza da 2, in scarti tipici', numero((E.S - 2) / E.errore, 1)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'quattro circuiti, quattro medie'),
                    ...E.scelte.flatMap(({ angoli, trovato, errore, segno }, k) => {
                        const y = 34 + 46 * k,
                            X = v => 270 + 128 * v;
                        return [
                            sv(
                                'text',
                                { x: 14, y: y + 14, class: 'tacca sinistra nome-tappa' },
                                `${numero(angoli[0], 0)}° e ${numero(angoli[1], 0)}°`
                            ),
                            sv(
                                'text',
                                { x: 14, y: y + 30, class: 'tacca sinistra' },
                                segno > 0 ? 'si somma' : 'si sottrae'
                            ),
                            sv('rect', { x: X(-1), y: y + 6, width: 256, height: 16, rx: 3, class: 'corsia-q' }),
                            sv('rect', {
                                x: X(Math.min(0, trovato)),
                                y: y + 6,
                                width: Math.max(0.5, 128 * Math.abs(trovato)),
                                height: 16,
                                class: `barra-q ${trovato < 0 ? 'uno' : 'zero'}`
                            }),
                            sv('line', {
                                x1: X(trovato - errore),
                                y1: y + 14,
                                x2: X(trovato + errore),
                                y2: y + 14,
                                class: 'errore-e'
                            }),
                            sv('text', { x: X(1) + 6, y: y + 19, class: 'tacca sinistra' }, numero(trovato, 2))
                        ];
                    }),
                    sv(
                        'text',
                        { x: 14, y: 236, class: 'tacca sinistra' },
                        'la somma, con due scarti tipici da ogni parte'
                    ),
                    sv('rect', { x: x(0), y: mezzo - 7, width: 400, height: 14, rx: 7, class: 'corsia-q' }),
                    ...[
                        [2, 'uno', 'accordi'],
                        [2 * Math.SQRT2, 'due', 'qubit perfetti']
                    ].flatMap(([v, c, nome], k) => [
                        sv('line', { x1: x(v), y1: mezzo - 20, x2: x(v), y2: mezzo + 20, class: `limite-q ${c}` }),
                        sv(
                            'text',
                            {
                                x: x(v) + (k ? 6 : -6),
                                y: mezzo - 22,
                                class: `tacca ${k ? 'sinistra nome-due' : 'destra nome-uno'}`
                            },
                            nome
                        )
                    ]),
                    sv('line', {
                        x1: x(Math.max(0, E.S - 2 * E.errore)),
                        y1: mezzo,
                        x2: x(Math.min(4, E.S + 2 * E.errore)),
                        y2: mezzo,
                        class: 'errore-e grosso'
                    }),
                    sv('circle', { cx: x(E.S), cy: mezzo, r: 6, class: 'dato tre' }),
                    sv('text', { x: x(E.S), y: mezzo + 36, class: 'tacca nome-tappa' }, numero(E.S, 2))
                ],
                alto: 340,
                bene: sicuro,
                frase: sicuro
                    ? 'Anche togliendo due scarti tipici la somma resta sopra 2: nessun accordo preso prima la spiega.'
                    : E.vero <= 2
                      ? 'Con questi guasti la somma tende a un valore che un accordo può imitare: altre esecuzioni non aiutano.'
                      : 'La somma supera 2 in media, ma la barra d’errore è ancora troppo larga: servono più esecuzioni.'
            };
        },
        riparti() {
            ({ intatte, lettura, colpi, seme } = conf);
            ci.scrivi(intatte);
            cl.scrivi(lettura);
            cc.scrivi(colpi);
        },
        stato: () => {
            const { S, errore, vero } = fatto();
            return { intatte, lettura, colpi, S, errore, vero };
        }
    };
}
