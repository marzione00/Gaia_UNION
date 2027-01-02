/** Una firma fatta con catene di impronte. Ogni cifra del messaggio dice fin dove si sale sulla sua catena; le cifre di controllo
 * si muovono al contrario. Chi vuole cambiare messaggio deve scendere almeno una catena, e scendere è invertire l'impronta. */
import { conControllo, daRisalire, firmaSlh, SLHDSA, winternitz } from '../../quantistica.js';
import { numero } from '../../calcolo.js';
import { freccia, sv } from '../comune.js';
import { toccato } from '../piano.js';

export const titolo = 'Firma con catene di impronte';
export const predefiniti = { firmato: [6, 1, 4], falso: [6, 1, 4], w: 8, controllo: true };
const PASSO = 44,
    [X0, Y0] = [92, 40],
    ALTA = 36;

export function apri(q) {
    const { conf } = q;
    let falso = [...conf.falso];
    const X = k => X0 + k * ((PASSO * 8) / conf.w),
        Y = i => Y0 + ALTA * i;
    return {
        disegna() {
            const { w } = conf,
                A = conControllo(conf.firmato, w),
                B = conControllo(falso, w),
                [a, b] = conf.controllo ? [A.tutte, B.tutte] : [A.cifre, B.cifre],
                giu = daRisalire(a, b),
                uguali = a.every((c, k) => c === b[k]),
                vera = winternitz(32, 16),
                S = SLHDSA[0];
            q.conti([
                ['messaggio firmato', conf.firmato.join(' ')],
                ['messaggio del falsario', falso.join(' ')],
                ['catene da risalire all’indietro', uguali ? 'nessuna: è lo stesso messaggio' : String(giu.length)],
                ['firma vera di un’impronta di 32 byte', `${vera.catene} catene, ${vera.byte} byte`],
                [S.nome, `${firmaSlh(S)} byte`]
            ]);
            return {
                figura: [
                    sv('text', { x: X0, y: 18, class: 'tacca sinistra' }, 'segreto'),
                    sv('text', { x: X(w - 1), y: 18, class: 'tacca' }, 'pubblico'),
                    ...a.flatMap((c, i) => {
                        const nome = i < A.cifre.length ? `cifra ${i + 1}` : `controllo ${i - A.cifre.length + 1}`,
                            indietro = b[i] < c;
                        return [
                            sv(
                                'text',
                                {
                                    x: 78,
                                    y: Y(i) + 4,
                                    class: `tacca destra ${i < A.cifre.length ? '' : 'nome-quattro'}`
                                },
                                nome
                            ),
                            sv('line', { x1: X(0), y1: Y(i), x2: X(w - 1), y2: Y(i), class: 'filo-s' }),
                            sv('line', { x1: X(c), y1: Y(i), x2: X(w - 1), y2: Y(i), class: 'limite-q uno' }),
                            ...Array.from({ length: w }, (_, k) => [
                                sv('circle', {
                                    cx: X(k),
                                    cy: Y(i),
                                    r: 9,
                                    class: `qubit-s ${k === b[i] && indietro ? 'colpito' : ''}`
                                }),
                                k === c ? sv('circle', { cx: X(k), cy: Y(i), r: 13, class: 'anello-s' }) : null,
                                sv('text', { x: X(k), y: Y(i) + 4, class: 'tacca cifre-q' }, String(k))
                            ]).flat(),
                            b[i] !== c
                                ? freccia(X(c), Y(i) - 15, X(b[i]), Y(i) - 15, {
                                      classe: `freccia-q ${indietro ? 'totale' : ''}`,
                                      testa: 7
                                  })
                                : null
                        ];
                    }),
                    sv('text', { x: 20, y: Y(a.length) + 2, class: 'tacca sinistra' }, 'anello verde: la firma'),
                    sv(
                        'text',
                        { x: 20, y: Y(a.length) + 20, class: 'tacca sinistra' },
                        'azzurra: si calcola in avanti; gialla: bisogna invertire'
                    )
                ],
                alto: Y(a.length) + 34,
                toccato: {
                    valori(disegno, evento) {
                        const [x, y] = toccato(disegno, evento),
                            [i, k] = [Math.round((y - Y0) / ALTA), Math.round((x - X0) / (X(1) - X(0)))];
                        return i >= 0 && i < A.cifre.length && k >= 0 && k < w ? [i, k] : null;
                    }
                },
                bene: !uguali && giu.length > 0,
                frase: uguali
                    ? 'Tocca un numero nelle prime righe, e cambia il messaggio come farebbe un falsario.'
                    : giu.length
                      ? `Per questo messaggio ${giu.length === 1 ? 'bisogna invertire una catena' : `bisogna invertire ${numero(giu.length, 0)} catene`}: la firma falsa è fuori portata.`
                      : 'Tutte le catene salgono: il falsario calcola le impronte in avanti e firma il suo messaggio. Mancano le cifre di controllo.'
            };
        },
        tocca([i, k]) {
            falso[i] = k;
        },
        riparti() {
            falso = [...conf.falso];
        },
        stato() {
            const A = conControllo(conf.firmato, conf.w),
                B = conControllo(falso, conf.w);
            return {
                firmato: [...conf.firmato],
                falso: [...falso],
                controllo: A.controllo,
                giu: daRisalire(conf.controllo ? A.tutte : A.cifre, conf.controllo ? B.tutte : B.cifre)
            };
        }
    };
}
