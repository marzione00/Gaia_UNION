/** Quanto costa una chiave: il lavoro del miglior metodo ordinario cresce molto più in fretta di quello del periodo. Le
 * stime quantistiche contano qubit già corretti e porte Toffoli. */
import { costoCrivello, costoPeriodo } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino } from '../punti.js';
import { aDieci, durata, quanto } from './misure.js';

export const titolo = 'Risorse per una chiave RSA: metodi a confronto';
export const predefiniti = { bit: 2048, ritmo: 5 };
/** Gli anni di un singolo processore spesi per la chiave di 829 bit scomposta nel 2020. */
const ANNI_829 = 2700,
    ANNO = 3.156e7;

export function apri(q) {
    const { conf } = q;
    let { bit, ritmo } = conf;
    const cb = q.corsa('lunghezza della chiave, in bit', bit, { min: 512, max: 8192, passo: 256, al: v => (bit = v) }),
        cr = q.corsa('porte Toffoli al secondo', ritmo, {
            min: 2,
            max: 8,
            scritto: v => aDieci(v),
            al: v => (ritmo = v)
        });
    return {
        disegna() {
            const { qubit, toffoli } = costoPeriodo(bit),
                ordinario = b => ANNI_829 * costoCrivello(b),
                quantistico = b => costoPeriodo(b).toffoli / 10 ** ritmo / ANNO,
                F = new Piano([512, 8192], [-6, 60], { alto: 34, basso: 248, sinistra: 58, destra: 440 }),
                curva = f => Array.from({ length: 61 }, (_, k) => 512 + 128 * k).map(b => [b, Math.log10(f(b))]);
            q.conti([
                ['qubit logici', quanto(qubit)],
                ['porte Toffoli', quanto(toffoli)],
                ['durata, una Toffoli dopo l’altra', durata(toffoli / 10 ** ritmo)],
                ['metodo ordinario, anni di un processore', quanto(ordinario(bit))]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, 'anni di lavoro, secondo i bit della chiave'),
                    ...[0, 20, 40, 60].flatMap(e => [
                        F.orizzontale(e, 'fine'),
                        sv('text', { x: 52, y: F.Y(e) + 4, class: 'tacca destra' }, e ? aDieci(e) : '1')
                    ]),
                    F.spezzata(curva(ordinario), 'spezzata uno'),
                    F.spezzata(curva(quantistico), 'spezzata due'),
                    F.verticale(bit, 'livella'),
                    pallino({ x: F.X(bit), y: F.Y(Math.log10(ordinario(bit))), r: 5 }, 'uno'),
                    pallino({ x: F.X(bit), y: F.Y(Math.log10(quantistico(bit))), r: 5 }, 'due'),
                    ...assi(F, { segni: [512, 2048, 4096, 8192], scrivi: String }),
                    sv('text', { x: 440, y: 178, class: 'tacca destra nome-uno' }, 'metodo ordinario'),
                    sv('text', { x: 440, y: 196, class: 'tacca destra nome-due' }, 'periodo quantistico')
                ],
                alto: 276,
                frase: `Raddoppiando i bit il lavoro quantistico cresce circa otto volte, quello ordinario ${quanto(costoCrivello(2 * bit) / costoCrivello(bit))} volte.`
            };
        },
        riparti() {
            ({ bit, ritmo } = conf);
            cb.scrivi(bit);
            cr.scrivi(ritmo);
        },
        stato: () => ({ bit, ritmo, ...costoPeriodo(bit), ordinario: costoCrivello(bit) })
    };
}
