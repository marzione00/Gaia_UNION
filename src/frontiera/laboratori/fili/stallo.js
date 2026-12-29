/** Due fili che prendono serrature, come una passeggiata su una griglia: verso destra va avanti il primo, verso l'alto il secondo.
 * Le caselle vietate vogliono la stessa serratura in due mani. */
import { griglia, leggiFili } from '../../software.js';
import { pulsante, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Stallo: diagramma dei due fili';
export const predefiniti = {
    fili: [
        ['prendi A', 'prendi B', 'lascia B', 'lascia A'],
        ['prendi B', 'prendi A', 'lascia A', 'lascia B']
    ],
    strada: []
};
const [SINISTRA, SOPRA, ALTO] = [92, 14, 330];

export function apri(q) {
    const { conf } = q;
    let M, G, strada, viste;
    const muovi = k => {
        const [i, j] = dove(),
            c = k ? G[i][j + 1] : G[i + 1]?.[j];
        if (!c || c.vietata) return false;
        strada.push(k);
        return true;
    };
    const dove = () => [strada.filter(k => !k).length, strada.filter(k => k).length];
    const tasti = [0, 1].map(k =>
        pulsante(
            `Avanti il filo ${k + 1}`,
            () => {
                muovi(k);
                q.mostra();
            },
            { class: `tasto-filo filo-${k}` }
        )
    );
    q.comandi.append(
        ...tasti,
        pulsante('Mostra le caselle senza uscita', () => {
            viste = !viste;
            q.mostra();
        }),
        pulsante('Da capo', () => {
            strada = [];
            q.mostra();
        })
    );
    function parti() {
        M = leggiFili(conf);
        G = griglia(M);
        strada = [];
        viste = false;
        conf.strada.forEach(muovi);
    }
    parti();
    const passo = () => {
        const [a, b] = M.fili.map(f => f.length + 1);
        return [(LARGO - SINISTRA - 8) / a, (ALTO - SOPRA - 78) / b];
    };
    return {
        disegna() {
            const [A, B] = M.fili,
                [w, h] = passo(),
                fondo = SOPRA + h * (B.length + 1),
                X = i => SINISTRA + i * w,
                Y = j => fondo - (j + 1) * h,
                C = ([i, j]) => [X(i) + w / 2, Y(j) + h / 2],
                [i, j] = dove(),
                qui = G[i][j],
                fine = i === A.length && j === B.length;
            tasti[0].disabled = !G[i + 1] || G[i + 1][j].vietata;
            tasti[1].disabled = !G[i][j + 1] || G[i][j + 1].vietata;
            let p = [0, 0];
            const punti = [C(p), ...strada.map(k => C((p = k ? [p[0], p[1] + 1] : [p[0] + 1, p[1]])))];
            q.conti([
                ['filo 1', i ? A[i - 1].testo : 'fermo all’inizio'],
                ['filo 2', j ? B[j - 1].testo : 'fermo all’inizio']
            ]);
            const righeA = A.map((r, k) =>
                sv(
                    'text',
                    {
                        x: X(k + 1),
                        y: fondo + 18,
                        class: 'riga-asse',
                        transform: `rotate(24 ${X(k + 1)} ${fondo + 18})`
                    },
                    r.testo
                )
            );
            const righeB = B.map((r, k) =>
                sv('text', { x: SINISTRA - 8, y: Y(k) + 5, class: 'riga-asse destra' }, r.testo)
            );
            return {
                figura: [
                    G.flatMap((r, a) =>
                        r.map((c, b) =>
                            sv('rect', {
                                x: X(a) + 1.5,
                                y: Y(b) + 1.5,
                                width: w - 3,
                                height: h - 3,
                                rx: 5,
                                class: `casella-attesa ${c.vietata ? 'vietata' : viste && c.trappola ? 'trappola' : ''} ${a === A.length && b === B.length ? 'arrivo' : ''}`
                            })
                        )
                    ),
                    righeA,
                    righeB,
                    sv('polyline', { points: punti.map(p => p.join(' ')).join(','), class: 'strada-attesa' }),
                    sv('circle', { cx: punti.at(-1)[0], cy: punti.at(-1)[1], r: 8, class: 'stato-qui' })
                ],
                alto: ALTO,
                bene: fine,
                frase: fine
                    ? 'Tutti e due hanno finito, e le serrature sono di nuovo libere.'
                    : qui.stallo
                      ? 'Stallo: le due mosse possibili sono tutte e due vietate, e resteranno vietate per sempre.'
                      : qui.trappola && viste
                        ? 'Da qui la fine è già irraggiungibile, anche se una mossa resta.'
                        : !strada.length
                          ? 'Si parte in basso a sinistra e si vuole arrivare in alto a destra. Nelle caselle rosse una serratura avrebbe due padroni.'
                          : 'Ogni passo a destra è una riga del filo 1, ogni passo in alto una riga del filo 2.',
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            [a, b] = [Math.floor((x - SINISTRA) / w), Math.floor((fondo - y) / h)];
                        return G[a]?.[b] ? [a, b] : null;
                    }
                }
            };
        },
        /** Si tocca la casella accanto, a destra o in alto. */
        tocca([a, b]) {
            const [i, j] = dove();
            if (a === i + 1 && b === j) muovi(0);
            if (a === i && b === j + 1) muovi(1);
        },
        riparti: parti,
        stato: () => {
            const [i, j] = dove();
            return {
                strada,
                stallo: Boolean(G[i][j].stallo),
                fine: i === M.fili[0].length && j === M.fili[1].length,
                senzaUscita: G.flat().filter(c => c.trappola).length
            };
        }
    };
}
