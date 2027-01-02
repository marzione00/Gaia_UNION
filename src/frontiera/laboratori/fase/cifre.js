/** Le cifre di una fase una alla volta, dall'ultima. Ogni giro ripete la porta la metà delle volte del precedente, toglie le
 * cifre già lette e chiede: la lancetta sta vicino a zero o a mezzo giro? */
import { numero } from '../../calcolo.js';
import { cifraPerCifra } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';
import { quadrante } from '../trasformata/quadrante.js';

export const titolo = 'Stima iterativa: una cifra per esecuzione';
export const predefiniti = { cifre: 4, fase: 0.6875, passo: 0, seme: 1 };

export function apri(q) {
    const { conf } = q;
    let { fase, seme } = conf,
        L;
    const P = q.passi({ nome: 'Cifre lette', ritmo: 1600 }),
        rifai = passo => {
            L = cifraPerCifra(conf.cifre, fase, seme);
            P.nuovi(conf.cifre + 1, passo);
        },
        cf = q.corsa('fase, in giri', fase, {
            min: 0,
            max: 0.999,
            passo: 0.0005,
            scritto: v => numero(v, 4),
            al: v => {
                fase = v;
                rifai(0);
            }
        });
    q.comandi.append(
        pulsante('Ripeti le letture', () => {
            seme++;
            rifai(0);
            q.mostra();
        })
    );
    rifai(conf.passo);
    return {
        disegna() {
            const m = conf.cifre,
                passo = 440 / m,
                lette = L.giri.slice(0, P.i),
                qui = L.giri[P.i],
                fine = P.i === m,
                valore = lette.reduce((s, g) => s + g.cifra / 2 ** (g.j + 1), 0);
            q.conti([
                ['volte che la porta agisce in tutto', String(lette.reduce((s, g) => s + g.potenza, 0))],
                [
                    'cifre lette',
                    `0${VIRGOLA}${Array.from({ length: m }, (_, j) => (j >= m - P.i ? L.cifre[j] : '?')).join('')}`
                ],
                ['valore', fine ? numero(valore, 4) : '?'],
                ['probabilità di questa cifra', P.i ? percento(cheVinca(lette.at(-1))) : '?']
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 20, class: 'tacca sinistra' },
                        'ogni quadrante è un giro: grigia la lancetta grezza'
                    ),
                    ...L.giri.flatMap((g, k) => {
                        const cx = 10 + passo * (m - 1 - k + 0.5),
                            fatto = k < P.i;
                        return [
                            quadrante(cx, 118, Math.min(44, passo / 2 - 10), g.corretta, {
                                vuoto: !fatto,
                                ombra: fatto ? g.grezza : null,
                                classe: g.cifra ? 'due' : 'uno',
                                nome: g.potenza === 1 ? 'una porta' : `${g.potenza} porte`
                            }),
                            sv(
                                'text',
                                {
                                    x: cx,
                                    y: 206,
                                    class: `tacca cifra-q ${fatto ? (g.cifra ? 'nome-due' : 'nome-uno') : 'spenta'}`
                                },
                                fatto ? String(g.cifra) : '?'
                            )
                        ];
                    }),
                    sv('text', { x: 14, y: 232, class: 'tacca sinistra' }, 'le cifre dopo la virgola, in base due')
                ],
                alto: 244,
                bene: fine && Math.abs(valore - fase) < 2 ** -m,
                frase: fine
                    ? Math.abs(valore - fase) < 1e-9
                        ? 'La fase ha esattamente queste cifre, e ogni lettura era certa.'
                        : `La fase vera è ${numero(fase, 4)}: la lettura ne dista ${numero(Math.abs(valore - fase), 4)}.`
                    : P.i
                      ? `Adesso la porta agisce ${qui.potenza === 1 ? 'una volta' : `${qui.potenza} volte`}, e si tolgono le cifre già note.`
                      : `Si comincia dall’ultima cifra, ripetendo la porta ${qui.potenza} volte.`
            };
        },
        riparti() {
            ({ fase, seme } = conf);
            cf.scrivi(fase);
            rifai(conf.passo);
        },
        stato: () => ({ fase, passo: P.i, cifre: [...L.cifre], valore: L.valore })
    };
}
/** Il segno dei decimali nella lingua della pagina. */
const VIRGOLA = numero(0.5, 1)[1];
const cheVinca = g => (g.cifra ? 1 - g.p0 : g.p0);
