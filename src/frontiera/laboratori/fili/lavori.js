/** Lavori con precedenze divisi fra più mani: sopra le frecce che dicono che cosa va fatto prima, sotto il piano di lavoro. Il
 * cammino più lungo limita il tempo anche con mani infinite. */
import { pianifica } from '../../software.js';
import { freccia, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Lavori con precedenze: tempo parallelo';
export const predefiniti = {
    lavori: {
        A: { dura: 2, a: [0, 1] },
        B: { dura: 4, dopo: ['A'], a: [1, 0] },
        C: { dura: 3, dopo: ['A'], a: [1, 1] },
        D: { dura: 3, dopo: ['A'], a: [1, 2] },
        E: { dura: 2, dopo: ['B', 'C'], a: [2, 0.5] },
        F: { dura: 4, dopo: ['D'], a: [2, 2] },
        G: { dura: 1, dopo: ['E', 'F'], a: [3, 1] }
    },
    mani: 2
};
const numero = x => String(+x.toFixed(2)).replace('.', ',');

export function apri(q) {
    const { conf } = q;
    let mani;
    const cursore = q.corsa('Mani', conf.mani, { min: 1, max: 6, al: v => (mani = v) });
    const parti = () => {
        ({ mani } = conf);
        cursore.scrivi(mani);
    };
    parti();
    return {
        disegna() {
            const L = conf.lavori,
                nomi = Object.keys(L),
                R = pianifica(L, mani),
                colonne = Math.max(...nomi.map(n => L[n].a[0])),
                file = Math.max(1, ...nomi.map(n => L[n].a[1])),
                X = n => 34 + (L[n].a[0] / Math.max(1, colonne)) * (LARGO - 68),
                Y = n => 28 + L[n].a[1] * 48,
                sotto = 28 + file * 48 + 54,
                T = t => 30 + (t / R.lavoro) * (LARGO - 40),
                riga = 30,
                sul = n => R.critico.includes(n),
                accanto = (a, b) => R.critico.indexOf(b) === R.critico.indexOf(a) + 1 && sul(a) && sul(b);
            q.conti([
                ['lavoro in tutto', String(R.lavoro)],
                ['cammino più lungo', `${R.cammino} (${R.critico.join(', ')})`],
                ['tempo', String(R.fine)],
                ['più veloce di', R.lavoro === R.fine ? '1 volta' : `${numero(R.lavoro / R.fine)} volte`]
            ]);
            return {
                figura: [
                    nomi.flatMap(n =>
                        (L[n].dopo ?? []).map(d => {
                            const [xa, ya, xb, yb] = [X(d), Y(d), X(n), Y(n)],
                                k = Math.hypot(xb - xa, yb - ya),
                                [ux, uy] = [((xb - xa) / k) * 20, ((yb - ya) / k) * 20];
                            return freccia(xa + ux, ya + uy, xb - ux, yb - uy, {
                                classe: `arco ${accanto(d, n) ? 'scelto' : ''}`,
                                testa: 9
                            });
                        })
                    ),
                    nomi.map(n =>
                        sv(
                            'g',
                            { class: `nodo-lavoro ${sul(n) ? 'critico' : ''}` },
                            sv('circle', { cx: X(n), cy: Y(n), r: 18 }),
                            sv('text', { x: X(n), y: Y(n) + 1 }, n),
                            sv('text', { x: X(n), y: Y(n) + 13, class: 'durata' }, L[n].dura)
                        )
                    ),
                    Array.from({ length: mani }, (_, m) => [
                        sv('text', { x: 14, y: sotto + m * riga + 18, class: 'misura' }, m + 1),
                        sv('line', {
                            x1: 30,
                            y1: sotto + m * riga + 13,
                            x2: LARGO - 10,
                            y2: sotto + m * riga + 13,
                            class: 'terra'
                        })
                    ]),
                    R.piano.map(p =>
                        sv(
                            'g',
                            { class: `pezzo-piano ${sul(p.nome) ? 'critico' : ''}` },
                            sv('rect', {
                                x: T(p.da) + 0.8,
                                y: sotto + p.mano * riga,
                                width: T(p.a) - T(p.da) - 1.6,
                                height: riga - 5,
                                rx: 5
                            }),
                            sv('text', { x: (T(p.da) + T(p.a)) / 2, y: sotto + p.mano * riga + 17.5 }, p.nome)
                        )
                    ),
                    sv('line', {
                        x1: T(R.cammino),
                        y1: sotto - 6,
                        x2: T(R.cammino),
                        y2: sotto + mani * riga + 2,
                        class: 'limite-cammino'
                    })
                ],
                alto: sotto + mani * riga + 12,
                bene: R.fine === R.cammino,
                frase:
                    R.fine === R.cammino
                        ? `Il tempo è sceso fino al cammino più lungo, ${R.cammino}: altre mani resterebbero ferme.`
                        : `La linea tratteggiata è il limite del cammino più lungo, ${R.cammino}. Con ${mani} ${mani === 1 ? 'mano' : 'mani'} si finisce a ${R.fine}.`
            };
        },
        riparti: parti,
        stato: () => {
            const { fine, lavoro, cammino, critico } = pianifica(conf.lavori, mani);
            return { mani, fine, lavoro, cammino, critico };
        }
    };
}
