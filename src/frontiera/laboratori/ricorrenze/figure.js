/** Il passo induttivo in figura: lo strato numero n si aggiunge a ciò che c'era, e la formula continua a valere. */
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Somme notevoli: passo induttivo in figura';
/** `figura`: `dispari` (1 + 3 + 5 + …) oppure `triangolari` (1 + 2 + 3 + …). */
export const predefiniti = { figura: 'dispari', n: 5 };

const MASSIMO = 12,
    ALTO = 292;

const SOMME = {
    dispari: {
        strato: n => 2 * n - 1,
        totale: n => n * n,
        tex: '1+3+5+\\dots+(2n-1)=n^2',
        /** Ogni strato è una squadra attorno al quadrato di prima. */
        caselle: n =>
            Array.from({ length: n * n }, (_, k) => {
                const [i, j] = [k % n, Math.floor(k / n)];
                return { i, j, strato: Math.max(i, j) + 1 };
            }),
        larga: n => n
    },
    triangolari: {
        strato: n => n,
        totale: n => (n * (n + 1)) / 2,
        tex: '1+2+3+\\dots+n=\\dfrac{n(n+1)}2',
        /** La scala e la sua copia capovolta riempiono un rettangolo n × (n + 1). */
        caselle: n =>
            Array.from({ length: n * (n + 1) }, (_, k) => {
                const [i, j] = [k % (n + 1), Math.floor(k / (n + 1))];
                return i <= j ? { i, j, strato: j + 1 } : { i, j, strato: 0 };
            }),
        larga: n => n + 1
    }
};

export function apri(q) {
    const { conf } = q;
    let { n } = conf;
    const corsaN = q.corsa('strati', n, { min: 1, max: MASSIMO, al: v => (n = v) });

    function disegna() {
        const S = SOMME[conf.figura],
            lato = Math.min(ALTO / n, (LARGO - 40) / S.larga(n), 46),
            x0 = (LARGO - lato * S.larga(n)) / 2,
            y0 = 12 + (ALTO + lato * n) / 2,
            prima = S.totale(n - 1),
            strato = S.strato(n);
        q.conti([
            ['somma dei primi strati', numero(prima, 0)],
            ['strato che si aggiunge', numero(strato, 0)],
            ['nuova somma', numero(prima + strato, 0)],
            ['valore della formula', numero(S.totale(n), 0)]
        ]);
        return {
            figura: S.caselle(n).map(({ i, j, strato: s }) =>
                sv('rect', {
                    x: x0 + i * lato + 1,
                    y: y0 - (j + 1) * lato + 1,
                    width: lato - 2,
                    height: lato - 2,
                    rx: 3,
                    class: s === 0 ? 'mattone copia' : s === n ? 'mattone nuovo' : s % 2 ? 'mattone' : 'mattone pari'
                })
            ),
            bene: false,
            frase:
                n === 1
                    ? 'Il primo strato: un quadretto solo. È la base da cui si parte.'
                    : `Da ${n - 1} a ${n} strati: a ${numero(prima, 0)} si aggiunge ${numero(strato, 0)}, e si arriva a ${numero(prima + strato, 0)}, come dice la formula.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ n } = conf);
            corsaN.scrivi(n);
        },
        scritta: () => SOMME[conf.figura].tex,
        stato: () => ({ n, totale: SOMME[conf.figura].totale(n) })
    };
}
