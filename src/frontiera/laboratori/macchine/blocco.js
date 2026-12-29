/** Due atomi neutri e lo stesso laser. Vicini, si impediscono a vicenda di eccitarsi insieme, e il laser li muove come un corpo
 * solo; lontani, ognuno fa per sé. */
import { numero } from '../../calcolo.js';
import { coppiaAtomi, raggioBlocco } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, quote } from '../punti.js';

export const titolo = 'Blocco di Rydberg fra due atomi neutri';
export const predefiniti = { distanza: 5, forza: 2 };
const SCALA = 13,
    [AX, AY] = [170, 78];

export function apri(q) {
    const { conf } = q;
    let { distanza, forza } = conf;
    const cd = q.corsa('distanza fra i due atomi', distanza, {
            min: 3,
            max: 16,
            passo: 0.5,
            scritto: v => `${numero(v, 1)} µm`,
            al: v => (distanza = v)
        }),
        cf = q.corsa('forza del laser', forza, {
            min: 0.5,
            max: 6,
            passo: 0.5,
            scritto: v => `${numero(v, 1)} MHz`,
            al: v => (forza = v)
        }),
        corri = () => {
            const f = coppiaAtomi(distanza, forza),
                fine = 2 / forza;
            return Array.from({ length: 201 }, (_, k) => [(k * fine) / 200, f((k * fine) / 200)]);
        };
    return {
        disegna() {
            const R = raggioBlocco(forza),
                corsa = corri(),
                fine = corsa.at(-1)[0],
                F = new Piano([0, fine], [0, 1], { alto: 190, basso: 312, sinistra: 48, destra: 428 }),
                insieme = Math.max(...corsa.map(([, p]) => p.due));
            q.conti([
                ['raggio di blocco', `${numero(R, 1)} µm`],
                ['eccitati tutti e due, al massimo', percento(insieme, insieme < 0.01 ? 2 : 0)],
                ['il laser da solo muoverebbe un atomo in', `${numero(1000 / (2 * forza), 0)} ns`]
            ]);
            return {
                figura: [
                    sv('circle', { cx: AX, cy: AY, r: Math.min(158, SCALA * R).toFixed(1), class: 'raggio-blocco' }),
                    sv('line', { x1: AX, y1: AY, x2: AX + SCALA * distanza, y2: AY, class: 'asse-misura' }),
                    ...[0, distanza].map(x =>
                        sv('circle', { cx: AX + SCALA * x, cy: AY, r: 9, class: `atomo-q ${x < R ? 'dentro' : ''}` })
                    ),
                    sv(
                        'text',
                        { x: AX + (SCALA * distanza) / 2, y: AY + 22, class: 'tacca' },
                        `${numero(distanza, 1)} µm`
                    ),
                    sv('rect', { x: 0, y: 156, width: 460, height: 190, class: 'fondo-q' }),
                    sv('text', { x: 14, y: 178, class: 'tacca sinistra' }, 'quanto spesso si trovano eccitati'),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    F.spezzata(
                        corsa.map(([t, p]) => [t, p.uno]),
                        'spezzata uno'
                    ),
                    F.spezzata(
                        corsa.map(([t, p]) => [t, p.due]),
                        'spezzata due'
                    ),
                    ...assi(F, { segni: [0, fine / 2, fine], scrivi: v => `${numero(1000 * v, 0)} ns` }),
                    sv('text', { x: 300, y: 178, class: 'tacca sinistra nome-uno' }, 'uno solo'),
                    sv('text', { x: 372, y: 178, class: 'tacca sinistra nome-due' }, 'tutti e due')
                ],
                alto: 338,
                bene: insieme < 0.01,
                frase:
                    insieme < 0.01
                        ? 'Bloccati: se ne eccita uno solo, e nessuno sa quale. È uno stato intrecciato.'
                        : insieme > 0.9
                          ? 'Troppo lontani: ognuno risponde al laser per conto suo.'
                          : 'Una via di mezzo: la repulsione disturba il secondo atomo senza fermarlo, e una porta fatta così sbaglia.'
            };
        },
        riparti() {
            ({ distanza, forza } = conf);
            cd.scrivi(distanza);
            cf.scrivi(forza);
        },
        stato: () => ({ distanza, forza, insieme: Math.max(...corri().map(([, p]) => p.due)) })
    };
}
