/** Somiglianze fra dati presi a caso, al crescere dei qubit: la media si dimezza a ogni qubit, e distinguerla da zero chiede un
 * numero di esecuzioni che raddoppia. Lo stesso accade alla pendenza di un costo che guarda tutto il registro. */
import { numero } from '../../calcolo.js';
import { colpiPerSomiglianza, mediaSomiglianza, somiglianzeACaso, varianzaDerivata } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { aDieci, quanto } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Concentrazione di somiglianze e derivate';
export const predefiniti = { qubit: 4, guarda: 'somiglianze' };
const MASSIMO = 20,
    COSE = [
        ['somiglianze', 'somiglianze fra dati'],
        ['pendenze', 'pendenze di un costo']
    ],
    lg = v => Math.log10(v);

export function apri(q) {
    const { conf } = q;
    let { qubit, guarda } = conf;
    const cn = q.corsa('qubit', qubit, { min: 1, max: MASSIMO, al: v => (qubit = v) }),
        campo = scelta('Che cosa', COSE, guarda, v => {
            guarda = v;
            q.mostra();
        }),
        ns = Array.from({ length: MASSIMO }, (_, k) => k + 1);
    q.comandi.append(campo);
    return {
        disegna() {
            const P = new Piano([0.5, MASSIMO + 0.5], [-10, 0], { alto: 36, basso: 232, sinistra: 58, destra: 440 }),
                somiglia = guarda === 'somiglianze',
                { media, varianza } = mediaSomiglianza(qubit),
                V = varianzaDerivata(qubit),
                punti = somiglia
                    ? somiglianzeACaso(qubit, 60, qubit).map((v, k) => [
                          qubit + ((k % 7) - 3) * 0.06,
                          lg(Math.max(1e-10, v))
                      ])
                    : [],
                colpi = somiglia ? colpiPerSomiglianza(media, 0.1) : Math.ceil(1 / (0.01 * V.insieme));
            q.conti(
                somiglia
                    ? [
                          ['somiglianza media', numero(media, media < 0.001 ? 7 : 4)],
                          ['scarto tipico', numero(Math.sqrt(varianza), varianza < 1e-6 ? 6 : 4)],
                          ['esecuzioni per conoscerla al 10%', quanto(colpi)]
                      ]
                    : [
                          ['pendenza tipica, costo d’insieme', numero(Math.sqrt(V.insieme), 6)],
                          ['pendenza tipica, costo qubit per qubit', numero(Math.sqrt(V.unoPerUno), 4)],
                          ['esecuzioni per vederla al 10%, costo d’insieme', quanto(colpi)]
                      ]
            );
            const linea = (f, c) =>
                P.spezzata(
                    ns.map(n => [n, lg(f(n))]),
                    `spezzata ${c}`
                );
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 20, class: 'tacca sinistra' },
                        somiglia ? 'somiglianza, in potenze di dieci' : 'pendenza tipica, in potenze di dieci'
                    ),
                    ...quote(P, [-10, -8, -6, -4, -2, 0], v => (v ? aDieci(v) : '1')),
                    ...(somiglia
                        ? [
                              linea(n => mediaSomiglianza(n).media, 'uno'),
                              ...punti.map(([x, y]) => pallino({ x: P.X(x), y: P.Y(Math.max(-10, y)), r: 2.6 }, 'due')),
                              pallino({ x: P.X(qubit), y: P.Y(lg(media)), r: 6 }, 'uno')
                          ]
                        : [
                              linea(n => Math.sqrt(varianzaDerivata(n).insieme), 'due'),
                              linea(n => Math.sqrt(varianzaDerivata(n).unoPerUno), 'uno'),
                              pallino({ x: P.X(qubit), y: P.Y(lg(Math.sqrt(V.insieme))), r: 6 }, 'due'),
                              pallino({ x: P.X(qubit), y: P.Y(lg(Math.sqrt(V.unoPerUno))), r: 6 }, 'uno'),
                              sv(
                                  'text',
                                  { x: 440, y: P.Y(-1.2) - 8, class: 'tacca destra nome-uno' },
                                  'qubit per qubit'
                              ),
                              sv('text', { x: 440, y: P.Y(-2.6), class: 'tacca destra nome-due' }, 'tutto insieme')
                          ]),
                    ...assi(P, { segni: [1, 5, 10, 15, 20] }),
                    sv('text', { x: 440, y: 266, class: 'tacca destra' }, 'qubit')
                ],
                alto: 278,
                frase: somiglia
                    ? qubit < 5
                        ? 'Con pochi qubit le somiglianze sono ben distinte, e poche migliaia di esecuzioni bastano.'
                        : 'Dati diversi hanno tutti somiglianza quasi zero: la tabella dice soltanto che ogni dato è uguale a sé stesso.'
                    : qubit < 5
                      ? 'Con pochi qubit le due pendenze si vedono entrambe.'
                      : 'Il costo d’insieme è diventato una pianura: la pendenza c’è ancora, e per misurarla servono troppe esecuzioni.'
            };
        },
        riparti() {
            ({ qubit, guarda } = conf);
            cn.scrivi(qubit);
            campo.querySelector('select').value = guarda;
        },
        stato: () => ({
            qubit,
            guarda,
            media: mediaSomiglianza(qubit).media,
            pendenza: Math.sqrt(varianzaDerivata(qubit).insieme)
        })
    };
}
