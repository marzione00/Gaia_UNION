/** Il gioco delle due domande: Ada e Bruno, separati, ricevono un bit ciascuno e rispondono con un bit. Chi si accorda prima
 * arriva a tre vittorie su quattro; una coppia intrecciata va oltre. */
import { numero } from '../../calcolo.js';
import { DOMANDE, LIMITI_GIOCO, STRATEGIE_GIOCO, vinceConAccordo, vinceConCoppia } from '../../quantistica.js';
import { pulsante, scelta, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Gioco CHSH: strategie classiche e quantistiche';
export const predefiniti = { modo: 'coppia', angoli: [0, 90, 45, 90], accordo: [0, 0, 0, 0] };
const MIGLIORI = [0, 90, 45, -45],
    NOMI = ['Ada, domanda 0', 'Ada, domanda 1', 'Bruno, domanda 0', 'Bruno, domanda 1'];

export function apri(q) {
    const { conf } = q;
    let modo, angoli, accordo;
    const copia = () => {
        modo = conf.modo;
        angoli = [...conf.angoli];
        accordo = [...conf.accordo];
    };
    copia();
    const ca = NOMI.map((nome, k) =>
            q.corsa(nome, angoli[k], {
                min: -180,
                max: 180,
                passo: 5,
                scritto: v => `${numero(v, 0)}°`,
                al: v => (angoli[k] = v)
            })
        ),
        cr = NOMI.map((nome, k) =>
            q.corsa(`${nome}: risposta`, accordo[k], { min: 0, max: 1, al: v => (accordo[k] = v) })
        ),
        menu = scelta(
            'Che cosa condividono',
            [
                ['accordo', 'un accordo preso prima'],
                ['coppia', 'una coppia intrecciata']
            ],
            modo,
            v => {
                modo = v;
                veste();
                q.mostra();
            }
        ),
        migliore = pulsante('Angoli migliori', () => {
            angoli = [...MIGLIORI];
            ca.forEach((c, k) => c.scrivi(angoli[k]));
            q.mostra();
        });
    q.aggiungi(menu);
    q.comandi.append(migliore);
    const veste = () => {
        ca.forEach(c => (c.nodo.hidden = modo !== 'coppia'));
        cr.forEach(c => (c.nodo.hidden = modo === 'coppia'));
        migliore.hidden = modo !== 'coppia';
    };
    veste();
    const quote = () => (modo === 'coppia' ? vinceConCoppia(angoli) : vinceConAccordo(accordo).map(Number)),
        media = () => quote().reduce((s, v) => s + v, 0) / 4;
    return {
        disegna() {
            const Q = quote(),
                tutto = media(),
                x = v => 40 + 380 * v,
                migliori = STRATEGIE_GIOCO.filter(s => s.vinte === 3).length;
            q.conti([
                ['vittorie, in media sulle quattro domande', percento(tutto)],
                ['limite di chi si accorda prima', percento(LIMITI_GIOCO[0], 0)],
                ['limite di una coppia intrecciata', percento(LIMITI_GIOCO[1])],
                modo === 'coppia'
                    ? ['somma di Clauser, Horne, Shimony e Holt', numero(8 * tutto - 4, 3)]
                    : ['accordi che vincono tre volte su quattro', `${migliori} su 16`]
            ]);
            return {
                figura: [
                    ...DOMANDE.flatMap(([a, b], k) => {
                        const y = 34 + 44 * k;
                        return [
                            sv(
                                'text',
                                { x: 14, y: y + 12, class: 'tacca sinistra nome-tappa' },
                                `Ada ${a}, Bruno ${b}`
                            ),
                            sv(
                                'text',
                                { x: 14, y: y + 28, class: 'tacca sinistra' },
                                a && b ? 'serve: diverse' : 'serve: uguali'
                            ),
                            sv('rect', { x: 150, y: y + 2, width: 230, height: 22, rx: 4, class: 'corsia-q' }),
                            Q[k] > 1e-4
                                ? sv('rect', {
                                      x: 150,
                                      y: y + 2,
                                      width: 230 * Q[k],
                                      height: 22,
                                      rx: 4,
                                      class: `barra-q ${a && b ? 'uno' : 'zero'}`
                                  })
                                : null,
                            sv('text', { x: 388, y: y + 18, class: 'tacca sinistra' }, percento(Q[k]))
                        ];
                    }),
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'domande, e quota di vittorie'),
                    sv('rect', { x: x(0), y: 236, width: 380, height: 18, rx: 9, class: 'corsia-q' }),
                    sv('rect', { x: x(0), y: 236, width: 380 * tutto, height: 18, rx: 9, class: 'barra-q terzo' }),
                    ...LIMITI_GIOCO.map((v, k) => [
                        sv('line', { x1: x(v), y1: 230, x2: x(v), y2: 262, class: `limite-q ${k ? 'due' : 'uno'}` }),
                        sv(
                            'text',
                            {
                                x: x(v) + (k ? 6 : -6),
                                y: 278,
                                class: `tacca ${k ? 'sinistra nome-due' : 'destra nome-uno'}`
                            },
                            k ? 'con la coppia' : 'con l’accordo'
                        )
                    ])
                ],
                alto: 292,
                bene: tutto > LIMITI_GIOCO[0] + 1e-9,
                frase:
                    tutto > LIMITI_GIOCO[1] - 1e-6
                        ? 'È il massimo che la meccanica quantistica permette.'
                        : tutto > LIMITI_GIOCO[0] + 1e-9
                          ? 'Oltre tre volte su quattro: nessun accordo preso prima ci arriva.'
                          : modo === 'accordo' && tutto > 0.74
                            ? 'Tre domande su quattro: con un accordo è il massimo.'
                            : 'Si può fare meglio.'
            };
        },
        riparti() {
            copia();
            ca.forEach((c, k) => c.scrivi(angoli[k]));
            cr.forEach((c, k) => c.scrivi(accordo[k]));
            menu.querySelector('select').value = modo;
            veste();
        },
        stato: () => ({ modo, angoli: [...angoli], accordo: [...accordo], vittorie: media() })
    };
}
