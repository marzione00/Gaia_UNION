/** La diagonale: una tabella di risposte, una riga per programma, e sotto la riga che risponde sempre al contrario. */
import { contraria, doveDifferisce } from '../../teorica.js';
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Argomento diagonale: tabella delle risposte';
export const predefiniti = {
    righe: ['10110010', '01011100', '11101010', '00010111', '10010110', '01110001', '11001101', '00101011'],
    /** Che cosa dice una casella accesa e una spenta. */
    accesa: 'si ferma',
    spenta: 'gira per sempre',
    nome: 'P'
};

export function apri(q) {
    const { conf } = q;
    let T, guardata;
    const parti = () => {
        T = conf.righe.map(r => [...r].map(Number));
        guardata = null;
    };
    parti();
    return {
        disegna() {
            const n = T.length,
                c = Math.min(44, (LARGO - 76) / n),
                h = Math.min(30, 250 / n),
                x0 = 64,
                D = contraria(T),
                dove = doveDifferisce(T, D),
                Y = i => 26 + i * h + (i === n ? 12 : 0),
                fila = (r, i, sotto) => [
                    sv(
                        'text',
                        { x: x0 - 10, y: Y(i) + h / 2 + 5, class: `testata destra ${sotto ? 'forte' : ''}` },
                        sotto ? 'D' : conf.nome + (i + 1)
                    ),
                    r.map((v, k) =>
                        sv(
                            'g',
                            {
                                class: `cella-si ${v ? 'si' : 'no'} ${sotto ? 'contro' : k === i ? 'diagonale' : ''} ${guardata === i && k === i ? 'qui' : ''}`
                            },
                            sv('rect', { x: x0 + k * c + 1, y: Y(i) + 1, width: c - 2, height: h - 2, rx: 4 }),
                            sv('circle', { cx: x0 + (k + 0.5) * c, cy: Y(i) + h / 2, r: Math.min(6, h / 4) })
                        )
                    )
                ];
            q.conti([
                [`● ${conf.accesa}`, ''],
                [`○ ${conf.spenta}`, '']
            ]);
            return {
                figura: [
                    T[0].map((_, k) => sv('text', { x: x0 + (k + 0.5) * c, y: 18, class: 'testata' }, String(k + 1))),
                    T.map((r, i) => fila(r, i, false)),
                    fila(D, n, true)
                ],
                alto: Y(n) + h + 8,
                bene: false,
                frase:
                    guardata === null
                        ? `D risponde al contrario della diagonale: è diversa da ${conf.nome}1 al posto 1, da ${conf.nome}2 al posto 2, e così via. Cambia qualche casella e controlla.`
                        : `${conf.nome}${guardata + 1} e D danno risposte diverse al posto ${guardata + 1}${dove[guardata] === guardata ? '' : `, e già al posto ${dove[guardata] + 1}`}: D non è ${conf.nome}${guardata + 1}.`,
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            [i, k] = [Math.floor((y - 26) / h), Math.floor((x - x0) / c)];
                        return i >= 0 && i < n && k >= 0 && k < n ? [i, k] : null;
                    }
                }
            };
        },
        riparti: parti,
        tocca([i, k]) {
            T[i][k] = 1 - T[i][k];
            guardata = i;
        },
        stato: () => ({ contraria: contraria(T).join(''), manca: doveDifferisce(T, contraria(T)).every(k => k >= 0) })
    };
}
