/** Due mondi e una soglia: nel primo l'effetto manca, nel secondo c'è. La stessa soglia decide i falsi allarmi dell'uno e gli
 * effetti mancati dell'altro. */
import { numero } from '../../calcolo.js';
import { normale, numerosita, potenza } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, sottoLaCurva } from '../punti.js';

export const titolo = 'Verifica: falsi allarmi ed effetti mancati';
export const predefiniti = { effetto: 0.5, n: 20, alfa: 0.05, code: 2, massimo: 200 };

const ALFA = [0.001, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2];

export function apri(q) {
    const { conf } = q;
    let { effetto, n, alfa, code } = conf;
    const ce = q.corsa('effetto, in deviazioni standard', effetto, {
            min: 0,
            max: 1.5,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (effetto = v)
        }),
        cn = q.corsa('osservazioni', n, { min: 2, max: conf.massimo, al: v => (n = v) }),
        ca = q.corsa('falsi allarmi ammessi', alfa, {
            min: 0,
            max: ALFA.length - 1,
            da: k => ALFA[k],
            a: v => ALFA.indexOf(v),
            scritto: v => percento(v),
            al: v => (alfa = v)
        }),
        una = casella('Conta un verso solo', code === 1, v => {
            code = v ? 1 : 2;
            q.mostra();
        });
    q.aggiungi(una);
    const conto = () => potenza({ effetto, n, alfa, code });
    return {
        disegna() {
            const { soglia, centro, potenza: forza } = conto(),
                P = new Piano([-4, Math.max(5, Math.min(12, centro + 4))], [0, 0.46], {
                    alto: 26,
                    basso: 262,
                    sinistra: 16,
                    destra: 444
                }),
                f0 = normale.f,
                f1 = x => normale.f(x - centro);
            q.conti([
                ['soglia, in errori standard', numero(soglia, 3)],
                ['distanza fra i due mondi', numero(centro, 3)],
                ['potenza', percento(forza)],
                ['effetti mancati', percento(1 - forza)],
                [
                    'osservazioni per una potenza dell’80%',
                    effetto >= 0.05 ? numero(numerosita({ effetto, alfa, code }), 0) : 'nessun effetto da cercare'
                ]
            ]);
            return {
                figura: [
                    sottoLaCurva(P, f1, soglia, P.x1, 'area-potenza'),
                    code === 2 ? sottoLaCurva(P, f1, P.x0, -soglia, 'area-potenza') : null,
                    sottoLaCurva(P, f0, soglia, P.x1, 'area-errore'),
                    code === 2 ? sottoLaCurva(P, f0, P.x0, -soglia, 'area-errore') : null,
                    P.curva(f0, 'curva seconda'),
                    P.curva(f1, 'curva'),
                    P.verticale(soglia, 'livella'),
                    code === 2 ? P.verticale(-soglia, 'livella') : null,
                    ...(centro > 0.3
                        ? [
                              sv('text', { x: P.X(centro / 2) - 8, y: 16, class: 'tacca destra' }, 'effetto assente'),
                              sv('text', { x: P.X(centro / 2) + 8, y: 16, class: 'tacca sinistra' }, 'effetto presente')
                          ]
                        : []),
                    ...assi(P)
                ],
                alto: 284,
                bene: forza >= 0.8,
                frase: `Se l’effetto c’è, questo esperimento lo dichiara nel ${percento(forza, 0)} dei casi. Se manca, dà comunque un allarme nel ${percento(alfa)}.`
            };
        },
        riparti() {
            ({ effetto, n, alfa, code } = conf);
            ce.scrivi(effetto);
            cn.scrivi(n);
            ca.scrivi(alfa);
            una.querySelector('input').checked = code === 1;
        },
        stato: () => ({ effetto, n, alfa, code, ...conto() })
    };
}
