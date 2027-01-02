/** L'albero delle fusioni: si uniscono sempre i due gruppi più vicini, e l'altezza del ramo dice quanto erano lontani. Un
 * taglio orizzontale decide quanti gruppi restano. */
import { fusioni, macchie, ordineDi, taglia } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { finestraDi, TINTE } from '../punti.js';
import { Piano } from '../piano.js';
import { nuvola } from '../zone.js';

export const titolo = 'Raggruppamento gerarchico: dendrogramma';
export const predefiniti = { punti: null, legame: 'medio', taglio: 0.5 };
/** Diciotto punti in tre gruppi, più due che fanno da ponte. */
const DI_SOLITO = () => [
    ...macchie(
        [
            { centro: [1.4, 1.5], larga: [0.4, 0.45], quanti: 6 },
            { centro: [4.6, 1.6], larga: [0.45, 0.4], quanti: 6 },
            { centro: [3, 4.8], larga: [0.5, 0.4], quanti: 6 }
        ],
        12
    ).flat(),
    [2.5, 1.5],
    [3.3, 1.7]
];

export function apri(q) {
    const { conf } = q;
    let { legame, taglio } = conf,
        X,
        F,
        ordine;
    const prepara = () => {
        X = conf.punti ?? DI_SOLITO();
        F = fusioni(X, legame);
        ordine = ordineDi(X.length, F);
    };
    prepara();
    const cima = () => F.at(-1).altezza,
        ct = q.corsa('altezza del taglio', taglio, {
            min: 0,
            max: 1.02,
            passo: 0.01,
            scritto: v => numero(v * cima(), 2),
            al: v => (taglio = v)
        }),
        campo = scelta(
            'Distanza fra gruppi',
            [
                ['singolo', 'fra i due punti più vicini'],
                ['completo', 'fra i due più lontani'],
                ['medio', 'media di tutte le coppie']
            ],
            legame,
            v => {
                legame = v;
                prepara();
                ct.scrivi(taglio);
                q.mostra();
            }
        );
    q.comandi.append(campo);
    return {
        disegna() {
            const n = X.length,
                h = taglio * cima(),
                g = taglia(n, F, h),
                quanti = Math.max(...g) + 1,
                tinta = m => TINTE[m] ?? 'spento',
                P = new Piano(
                    finestraDi(
                        X.map(p => p[0]),
                        0.1
                    ),
                    finestraDi(
                        X.map(p => p[1]),
                        0.1
                    ),
                    { alto: 8, basso: 172, sinistra: 90, destra: 370 }
                ),
                A = new Piano([-0.5, n - 0.5], [0, cima() * 1.04], {
                    alto: 190,
                    basso: 330,
                    sinistra: 40,
                    destra: 446
                }),
                posto = new Map(ordine.map((p, k) => [p, { x: k, y: 0, g: g[p] }]));
            const rami = F.flatMap(({ a, b, altezza }, k) => {
                const [u, v] = [posto.get(a), posto.get(b)],
                    mio = altezza <= h ? u.g : -1;
                posto.set(n + k, { x: (u.x + v.x) / 2, y: altezza, g: mio });
                return sv('path', {
                    d: `M${A.X(u.x)} ${A.Y(u.y)}V${A.Y(altezza)}H${A.X(v.x)}V${A.Y(v.y)}`,
                    class: `fusione ${mio < 0 ? '' : tinta(mio)}`
                });
            });
            q.conti([
                ['gruppi sotto il taglio', String(quanti)],
                [
                    'punti per gruppo',
                    Array.from({ length: quanti }, (_, m) => g.filter(v => v === m).length).join('; ')
                ],
                ['ultima fusione, a distanza', numero(cima(), 2)],
                ['penultima', numero(F.at(-2).altezza, 2)]
            ]);
            return {
                figura: [
                    ...nuvola(P, X, g, { r: 5.5 }),
                    ...rami,
                    ...ordine.map((p, k) =>
                        sv('circle', { cx: A.X(k), cy: A.basso + 7, r: 4, class: `dato ${tinta(g[p])}` })
                    ),
                    ...A.assi({ nx: 0, ny: 4 }).filter(e => e.getAttribute('class')?.includes('destra')),
                    A.orizzontale(h, 'livella')
                ],
                alto: 346,
                frase:
                    quanti === 1
                        ? 'Il taglio sta sopra l’ultima fusione: un gruppo solo.'
                        : quanti === n
                          ? 'Il taglio sta sotto ogni fusione: ogni punto è un gruppo.'
                          : `Tagliando a ${numero(h, 2)} restano ${quanti} gruppi. Dove i rami sono lunghi il numero dei gruppi è più sicuro.`
            };
        },
        riparti() {
            ({ legame, taglio } = conf);
            prepara();
            ct.scrivi(taglio);
            campo.querySelector('select').value = legame;
        },
        stato: () => ({ legame, taglio, gruppi: Math.max(...taglia(X.length, F, taglio * cima())) + 1, cima: cima() })
    };
}
