/** Una linea lunga con dei ripetitori: la fibra tutta intera contro tanti tratti brevi, con memorie che aspettano e legami che si
 * uniscono. Il tempo crolla, e la qualità paga ogni unione. */
import { numero } from '../../calcolo.js';
import { fedeltaTrasporto, ripetitori, SENZA_COPPIA } from '../../quantistica.js';
import { sv } from '../comune.js';
import { aDieci, durata } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Ripetitori quantistici';
export const predefiniti = { km: 1000, tratti: 8, F: 0.98 };
const TRATTI = [1, 2, 4, 8, 16, 32],
    lg = Math.log10,
    /** Dieci secondi alla meno quattro, e il tempo di un anno, in potenze di dieci. */
    [BASSO, CIMA] = [-5, 13];

export function apri(q) {
    const { conf } = q;
    let { km, tratti, F } = conf;
    const ck = q.corsa('lunghezza della linea', km, {
            min: 50,
            max: 2000,
            passo: 50,
            scritto: v => `${numero(v, 0)} km`,
            al: v => (km = v)
        }),
        ct = q.corsa('tratti', tratti, {
            min: 0,
            max: TRATTI.length - 1,
            da: k => TRATTI[k],
            a: v => TRATTI.indexOf(v),
            al: v => (tratti = v)
        }),
        cF = q.corsa('fedeltà di ogni tratto', F, {
            min: 0.9,
            max: 1,
            passo: 0.005,
            scritto: v => numero(v, 3),
            al: v => (F = v)
        });
    return {
        disegna() {
            const R = ripetitori({ km, n: tratti, F }),
                P = new Piano([0, 2000], [BASSO, CIMA], { alto: 92, basso: 250, sinistra: 62, destra: 440 }),
                xs = Array.from({ length: 79 }, (_, k) => 50 + 25 * k),
                linea = (n, c) =>
                    P.spezzata(
                        xs.map(x => [x, lg(ripetitori({ km: x, n, F }).secondi)]),
                        `spezzata ${c}`
                    ),
                X = k => 30 + (400 * k) / tratti,
                t = lg(R.secondi),
                serve = fedeltaTrasporto(R.F) > SENZA_COPPIA;
            q.conti([
                ['tempo medio per una coppia', durata(R.secondi)],
                [
                    'fotoni che superano un tratto',
                    R.p > 0.001 ? `${numero(100 * R.p, 1)}%` : `uno su ${aDieci(-lg(R.p), 1)}`
                ],
                ['fedeltà fra i due estremi', numero(R.F, 3)]
            ]);
            return {
                figura: [
                    ...Array.from({ length: tratti }, (_, k) =>
                        sv('path', {
                            d: `M${X(k)} 34Q${(X(k) + X(k + 1)) / 2} ${34 - Math.min(26, 260 / tratti)} ${X(k + 1)} 34`,
                            class: 'filo-c scelto'
                        })
                    ),
                    ...Array.from({ length: tratti + 1 }, (_, k) =>
                        sv('circle', {
                            cx: X(k),
                            cy: 34,
                            r: k % tratti ? (tratti > 16 ? 3.5 : 5) : 8,
                            class: `atomo-q ${k % tratti ? 'dentro' : ''}`
                        })
                    ),
                    sv('text', { x: 30, y: 62, class: 'tacca sinistra' }, 'Ada'),
                    sv('text', { x: 430, y: 62, class: 'tacca destra' }, 'Bruno'),
                    sv('text', { x: 14, y: 84, class: 'tacca sinistra' }, 'attesa per una coppia'),
                    ...quote(P, [-3, 0, 3.556, 7.499, 10.5], v =>
                        v === -3
                            ? '1 ms'
                            : v === 0
                              ? '1 s'
                              : v === 3.556
                                ? '1 ora'
                                : v === 7.499
                                  ? '1 anno'
                                  : '10³ anni'
                    ),
                    ...P.dentro(linea(1, 'grigia'), tratti > 1 ? linea(tratti, 'uno') : null),
                    t < CIMA ? pallino({ x: P.X(km), y: P.Y(t), r: 6 }, 'due') : null,
                    ...assi(P, { segni: [0, 500, 1000, 1500, 2000] }),
                    sv('text', { x: 440, y: 284, class: 'tacca destra' }, 'chilometri'),
                    sv('text', { x: 62, y: 284, class: 'tacca sinistra' }, 'grigia: un tratto solo')
                ],
                alto: 294,
                bene: serve && R.secondi < 1 && km >= 500,
                frase:
                    R.secondi > 3.156e7
                        ? 'Più di un anno per una coppia sola: la fibra si mangia quasi tutti i fotoni. Dividi la linea.'
                        : !serve
                          ? 'Le coppie arrivano in fretta e valgono poco: troppe unioni, e ognuna porta il suo errore.'
                          : tratti === 1
                            ? 'Su questa distanza un tratto solo può ancora bastare.'
                            : 'Ogni tratto riprova per conto suo, e le memorie aspettano: l’attesa si accorcia di molte potenze di dieci.'
            };
        },
        riparti() {
            ({ km, tratti, F } = conf);
            ck.scrivi(km);
            ct.scrivi(tratti);
            cF.scrivi(F);
        },
        stato: () => ({
            km,
            tratti,
            F,
            ...ripetitori({ km, n: tratti, F }),
            catena: ripetitori({ km, n: tratti, F }).F
        })
    };
}
