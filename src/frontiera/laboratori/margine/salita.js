/** Punti su una retta che nessun taglio divide. Sollevandoli secondo il quadrato della loro posizione una linea basta. Accanto,
 * la tabella delle somiglianze di tutte le coppie: è tutto ciò che il metodo guarda. */
import { KERNEL, tabella } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { pallino, TINTE } from '../punti.js';

export const titolo = 'Trasformazione dei dati e tabella del kernel';
export const predefiniti = {
    x: [-2.6, -2.2, -1.9, -0.9, -0.5, 0, 0.3, 0.8, 1.7, 2.1, 2.5],
    y: [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
    quanto: 0,
    kernel: 'polinomio',
    gamma: 1,
    coppia: [2, 6]
};
const NOMI = [
    ['lineare', 'prodotto: xy'],
    ['polinomio', 'quadrato: (xy + 1)²'],
    ['gauss', 'campana: exp(−γ(x − y)²)']
];

export function apri(q) {
    const { conf } = q;
    let { quanto, kernel, gamma, coppia } = conf;
    const cq = q.corsa('quanto si sollevano', quanto, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (quanto = v)
        }),
        cg = q.corsa('γ della campana', gamma, {
            min: -10,
            max: 10,
            da: k => 10 ** (k / 10),
            a: v => Math.round(10 * Math.log10(v)),
            scritto: v => numero(v, 2),
            al: v => (gamma = v)
        }),
        campo = scelta('Somiglianza', NOMI, kernel, v => {
            kernel = v;
            q.mostra();
        });
    q.comandi.append(campo);
    const K = () =>
        tabella(
            conf.x.map(v => [v]),
            KERNEL[kernel]({ gamma })
        );
    return {
        disegna() {
            cg.nodo.hidden = kernel !== 'gauss';
            const P = new Piano([-3, 3], [-0.7, 7.4], { alto: 14, basso: 292, sinistra: 26, destra: 236 }),
                alti = conf.x.map(v => quanto * v * v),
                [dentro, fuori] = [1, 0].map(c => alti.filter((_, i) => conf.y[i] === c)),
                divisi = Math.max(...dentro) < Math.min(...fuori) - 0.05,
                taglio = (Math.max(...dentro) + Math.min(...fuori)) / 2,
                G = K(),
                n = conf.x.length,
                lato = 190 / n,
                forte = Math.max(...G.flat().map(Math.abs)),
                [i, j] = coppia;
            q.conti([
                ['coppia scelta', `${numero(conf.x[i], 1)} e ${numero(conf.x[j], 1)}`],
                ['la loro somiglianza', numero(G[i][j], 3)],
                ['coppie nella tabella', `${n} × ${n}`]
            ]);
            return {
                figura: [
                    ...P.assi({ nx: 5, ny: 5 }),
                    P.curva(v => quanto * v * v, 'curva-vera'),
                    divisi ? P.orizzontale(taglio, 'migliore') : null,
                    ...(divisi ? [-1, 1].map(s => P.verticale(s * Math.sqrt(taglio / quanto), 'livella')) : []),
                    ...conf.x.map((v, k) =>
                        pallino(
                            { x: P.X(v), y: P.Y(alti[k]), r: 5.5 },
                            `${TINTE[conf.y[k]]}${coppia.includes(k) ? ' votante' : ''}`
                        )
                    ),
                    ...G.flatMap((r, a) =>
                        r.map((v, b) =>
                            sv('rect', {
                                x: (256 + b * lato).toFixed(1),
                                y: (40 + a * lato).toFixed(1),
                                width: (lato - 0.8).toFixed(1),
                                height: (lato - 0.8).toFixed(1),
                                class: `quota ${v < 0 ? 'cinque' : 'tre'}${a === i && b === j ? ' segnata' : ''}`,
                                'fill-opacity': (0.06 + (0.94 * Math.abs(v)) / forte).toFixed(3)
                            })
                        )
                    ),
                    ...conf.x.flatMap((_, k) => [
                        pallino({ x: 256 + (k + 0.5) * lato, y: 32, r: 3.5 }, TINTE[conf.y[k]]),
                        pallino({ x: 248, y: 40 + (k + 0.5) * lato, r: 3.5 }, TINTE[conf.y[k]])
                    ]),
                    sv('text', { x: 256, y: 18, class: 'tacca sinistra' }, 'somiglianze fra le coppie')
                ],
                alto: 316,
                bene: divisi,
                toccato: {
                    valori: (disegno, e) => {
                        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(disegno.getScreenCTM().inverse()),
                            [b, a] = [Math.floor((p.x - 256) / lato), Math.floor((p.y - 40) / lato)];
                        return a >= 0 && b >= 0 && a < n && b < n ? [a, b] : null;
                    }
                },
                frase: divisi
                    ? 'Sollevati abbastanza, i due gruppi si dividono con una linea. Riportata in basso, la linea diventa due tagli.'
                    : 'Sulla retta un taglio solo è insufficiente, perché un gruppo sta in mezzo all’altro. Solleva i punti.'
            };
        },
        tocca(dove) {
            coppia = dove;
        },
        riparti() {
            ({ quanto, kernel, gamma, coppia } = conf);
            cq.scrivi(quanto);
            cg.scrivi(gamma);
            campo.querySelector('select').value = kernel;
        },
        stato: () => ({ quanto, kernel, gamma, coppia, somiglianza: K()[coppia[0]][coppia[1]] })
    };
}
