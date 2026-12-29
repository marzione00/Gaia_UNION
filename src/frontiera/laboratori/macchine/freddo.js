/** Il calore spinge ogni sistema verso il livello alto: si confronta il salto di energia del qubit con quello che il calore può
 * dare. Le due scale vanno per potenze di dieci. */
import { numero } from '../../calcolo.js';
import { occupato, saltoSuCalore } from '../../quantistica.js';
import { PER_POTENZE, sv } from '../comune.js';
import { aDieci } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Occupazione termica di un qubit';
export const predefiniti = { frequenza: 5, temperatura: 20 };
const LIVELLO = 214,
    gradi = T => (T < 1000 ? `${numero(T, T < 10 ? 1 : 0)} mK` : `${numero(T / 1000, T < 1e4 ? 1 : 0)} K`),
    onde = f => (f < 1000 ? `${numero(f, f < 10 ? 1 : 0)} GHz` : `${numero(f / 1000, f < 1e4 ? 1 : 0)} THz`),
    quota = p => (p > 0.001 ? percento(p, p > 0.1 ? 0 : 2) : p > 1e-60 ? aDieci(Math.log10(p), 1) : 'zero');

export function apri(q) {
    const { conf } = q;
    let { frequenza, temperatura } = conf;
    const cf = q.corsa('frequenza del salto', frequenza, {
            ...PER_POTENZE,
            min: -1,
            max: 6,
            passo: 0.01,
            scritto: onde,
            al: v => (frequenza = v)
        }),
        cT = q.corsa('temperatura', temperatura, {
            ...PER_POTENZE,
            min: 0,
            max: 6,
            passo: 0.01,
            scritto: gradi,
            al: v => (temperatura = v)
        });
    return {
        disegna() {
            const x = saltoSuCalore(frequenza, temperatura),
                p = occupato(frequenza, temperatura),
                // il salto occupa sempre la stessa altezza, il calore cresce fino al bordo del disegno
                calore = Math.min(196, 110 / x),
                F = new Piano([0, 6], [0, 0.5], { alto: 40, basso: 214, sinistra: 236, destra: 444 }),
                curva = Array.from({ length: 121 }, (_, k) => [k / 20, occupato(frequenza, 10 ** (k / 20))]);
            q.conti([
                [
                    'il salto vale, in unità di calore',
                    x > 1e4 || x < 0.01 ? aDieci(Math.log10(x), 1) : numero(x, x < 10 ? 2 : 0)
                ],
                ['quanto spesso si trova già in 1', quota(p)],
                ['temperatura in cui salto e calore sono uguali', gradi(saltoSuCalore(frequenza, 1))]
            ]);
            return {
                figura: [
                    sv('rect', {
                        x: 128,
                        y: (LIVELLO - calore).toFixed(1),
                        width: 44,
                        height: calore.toFixed(1),
                        class: 'calore-q'
                    }),
                    sv('text', { x: 150, y: LIVELLO + 18, class: 'tacca nome-due' }, 'calore'),
                    sv('line', { x1: 30, y1: LIVELLO, x2: 112, y2: LIVELLO, class: 'specchio-q' }),
                    sv('line', { x1: 30, y1: LIVELLO - 110, x2: 112, y2: LIVELLO - 110, class: 'specchio-q' }),
                    sv('text', { x: 22, y: LIVELLO + 5, class: 'tacca destra' }, '0'),
                    sv('text', { x: 22, y: LIVELLO - 105, class: 'tacca destra' }, '1'),
                    sv('text', { x: 71, y: LIVELLO - 48, class: 'tacca' }, 'salto'),
                    // dieci copie del qubit, divise fra i due livelli
                    ...Array.from({ length: 10 }, (_, k) => {
                        const su = k < Math.round(10 * p);
                        return sv('circle', {
                            cx: 38 + 7.4 * k,
                            cy: LIVELLO - (su ? 118 : 8),
                            r: 3.2,
                            class: `dato ${su ? 'due' : 'uno'}`
                        });
                    }),
                    sv('text', { x: 200, y: 24, class: 'tacca sinistra' }, 'quota in 1, secondo la temperatura'),
                    ...quote(F, [0, 0.25, 0.5], v => percento(v, 0)),
                    F.spezzata(curva, 'spezzata uno'),
                    pallino({ x: F.X(Math.log10(temperatura)), y: F.Y(p), r: 6 }, 'due'),
                    ...assi(F, { segni: [0, 2, 4], scrivi: v => gradi(10 ** v) })
                ],
                alto: 244,
                bene: p < 0.001,
                frase:
                    p < 0.001
                        ? 'Il calore non basta a fare il salto: aspettando, il qubit si prepara da solo in 0.'
                        : p > 0.4
                          ? 'Il calore copre il salto: i due livelli sono occupati quasi alla pari, e serve un altro modo per preparare lo 0.'
                          : 'Una parte dei qubit parte già sbagliata: conviene raffreddare, oppure scegliere un salto più grande.'
            };
        },
        riparti() {
            ({ frequenza, temperatura } = conf);
            cf.scrivi(frequenza);
            cT.scrivi(temperatura);
        },
        stato: () => ({ frequenza, temperatura, quota: occupato(frequenza, temperatura) })
    };
}
