/** Cento ipotesi provate insieme: poche hanno un effetto vero, e ogni regola decide quali dichiarare. Una casella per ipotesi
 * mostra dichiarazioni giuste, falsi allarmi ed effetti mancati. */
import { numero } from '../../calcolo.js';
import { correggi, moltiTest } from '../../statistica.js';
import { pulsante, scelta, sv } from '../comune.js';
import { percento, scriviP } from '../punti.js';

export const titolo = 'Confronti multipli: cento ipotesi';
export const predefiniti = { quanti: 100, veri: 10, effetto: 0.6, n: 25, regola: 'nessuna', seme: 1 };

const REGOLE = [
        ['nessuna', 'p sotto 0,05'],
        ['bonferroni', 'di Bonferroni'],
        ['holm', 'di Holm'],
        ['benjamini', 'di Benjamini e Hochberg']
    ],
    COLONNE = 20,
    LATO = 21.4;

export function apri(q) {
    const { conf } = q;
    let { veri, effetto, regola, seme } = conf;
    const cv = q.corsa('ipotesi con un effetto vero', veri, { min: 0, max: conf.quanti, al: v => (veri = v) }),
        ce = q.corsa('effetto, in deviazioni standard', effetto, {
            min: 0.1,
            max: 1.2,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (effetto = v)
        }),
        campo = scelta('Regola', REGOLE, regola, v => {
            regola = v;
            q.mostra();
        });
    q.comandi.append(campo);
    q.aggiungi(
        pulsante('Ripeti le cento prove', () => {
            seme++;
            q.mostra();
        })
    );
    const conto = () => {
        const p = moltiTest({ quanti: conf.quanti, veri, effetto, n: conf.n, seme }),
            scelti = new Set(correggi(p)[regola]),
            giusti = [...scelti].filter(i => i < veri).length;
        return { p, scelti, giusti, falsi: scelti.size - giusti, mancati: veri - giusti };
    };
    return {
        disegna() {
            const { p, scelti, giusti, falsi, mancati } = conto(),
                caselle = p.map((v, i) => {
                    const preso = scelti.has(i),
                        vero = i < veri,
                        x = 16 + (i % COLONNE) * LATO,
                        y = 8 + Math.floor(i / COLONNE) * LATO;
                    return sv(
                        'g',
                        { class: `ipotesi ${preso ? (vero ? 'giusta' : 'abbaglio') : vero ? 'sfuggita' : 'ignota'}` },
                        sv('rect', { x, y, width: LATO - 3, height: LATO - 3, rx: 3 }),
                        preso ? sv('text', { x: x + (LATO - 3) / 2, y: y + 14 }, vero ? '✓' : '✗') : null,
                        sv('title', {}, `p = ${scriviP(v)}`)
                    );
                }),
                righe = Math.ceil(conf.quanti / COLONNE),
                sottoY = 20 + righe * LATO,
                legenda = [
                    ['giusta', 'effetto vero, dichiarato'],
                    ['abbaglio', 'falso allarme'],
                    ['sfuggita', 'effetto vero, mancato'],
                    ['ignota', 'nessun effetto, nessun allarme']
                ];
            q.conti([
                ['dichiarati', String(scelti.size)],
                ['falsi allarmi', String(falsi)],
                ['falsi fra i dichiarati', scelti.size ? percento(falsi / scelti.size, 0) : 'nessuno'],
                ['effetti mancati', `${mancati} su ${veri}`]
            ]);
            return {
                figura: [
                    ...caselle,
                    ...legenda.map(([classe, nome], k) =>
                        sv(
                            'g',
                            { class: `ipotesi ${classe}` },
                            sv('rect', {
                                x: 16 + (k % 2) * 200,
                                y: sottoY + Math.floor(k / 2) * 24,
                                width: 14,
                                height: 14,
                                rx: 3
                            }),
                            sv(
                                'text',
                                {
                                    x: 37 + (k % 2) * 200,
                                    y: sottoY + 12 + Math.floor(k / 2) * 24,
                                    class: 'tacca sinistra'
                                },
                                nome
                            )
                        )
                    )
                ],
                alto: sottoY + 52,
                frase: `Effetti dichiarati: ${scelti.size}. Di questi, veri ${giusti} e falsi allarmi ${falsi}. Effetti veri rimasti nascosti: ${mancati}.`
            };
        },
        riparti() {
            ({ veri, effetto, regola, seme } = conf);
            cv.scrivi(veri);
            ce.scrivi(effetto);
            campo.querySelector('select').value = regola;
        },
        stato: () => {
            const { scelti, giusti, falsi, mancati } = conto();
            return { regola, veri, dichiarati: scelti.size, giusti, falsi, mancati };
        }
    };
}
