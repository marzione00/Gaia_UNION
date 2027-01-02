/** Il parametro si sposta e i dati restano fermi: sopra il modello con i dati, sotto il logaritmo della probabilità che il
 * modello dà a quei dati, con il massimo e l'intervallo dei valori credibili. */
import { numero } from '../../calcolo.js';
import { LEGGI } from '../../probabilita.js';
import { credibili, erroreDaInformazione, istogramma, logVerosimiglianza, MODELLI } from '../../statistica.js';
import { fraEstremi, sv } from '../comune.js';
import { tacche } from '../leggi.js';
import { Piano } from '../piano.js';
import { assi } from '../punti.js';

export const titolo = 'Funzione di verosimiglianza e suo massimo';
export const predefiniti = { modello: 'moneta', dati: [1, 1, 0, 1, 1, 1, 0, 1, 1, 0], valore: 0.4, copie: 1 };

const NOMI = {
        moneta: 'probabilità di successo p',
        arrivi: 'media degli arrivi λ',
        attese: 'durata media μ',
        campana: 'centro μ'
    },
    MODELLO = {
        moneta: (x, p) => (x ? p : 1 - p),
        arrivi: (x, m) => LEGGI.poisson.f(x, { m }),
        attese: (x, m) => LEGGI.esponenziale.f(x, { m }),
        campana: (x, m) => LEGGI.normale.f(x, { m, s: 1 })
    };

export function apri(q) {
    const { conf } = q;
    let valore = conf.valore,
        copie = conf.copie;
    const M = () => MODELLI[conf.modello],
        dati = () => Array.from({ length: copie }, () => conf.dati).flat(),
        cursore = q.corsa('parametro', valore, {
            ...fraEstremi(() => M().estremi(conf.dati), 0.002),
            scritto: v => numero(v, 3),
            al: v => (valore = v)
        }),
        volte = q.corsa('dati ripetuti', copie, {
            min: 1,
            max: 10,
            scritto: v => (v === 1 ? 'una volta' : `${v} volte`),
            al: v => (copie = v)
        });
    /** Il disegno del modello: due colonne per la moneta, colonne per gli arrivi, una curva per le durate. */
    function modello(P, v) {
        const f = MODELLO[conf.modello],
            asta = (x, y, classe) => P.linea([x, 0], [x, y], classe);
        if (conf.modello === 'attese' || conf.modello === 'campana')
            return [
                P.curva(x => f(x, valore), 'curva'),
                ...v.map(x => asta(Math.abs(x), f(Math.abs(x), valore), x < 0 ? 'asta interrotta' : 'asta'))
            ];
        return istogramma(v, 1, -0.5).flatMap(c => {
            const x = Math.round((c.da + c.a) / 2);
            return [
                P.rettangolo(x - 0.4, x + 0.4, 0, c.quanti / v.length, 'colonna'),
                P.linea([x - 0.45, f(x, valore)], [x + 0.45, f(x, valore)], 'tetto-modello')
            ];
        });
    }
    return {
        disegna() {
            const v = dati(),
                stima = M().stima(v),
                l = x => logVerosimiglianza(conf.modello, v, x),
                [a, b] = M().estremi(conf.dati),
                cima = l(stima),
                C = credibili(conf.modello, v),
                assoluti = v.map(Math.abs),
                orizzonte = {
                    moneta: [-0.7, 1.7],
                    arrivi: [-0.7, Math.max(...v) + 2.7],
                    attese: [0, Math.max(...assoluti) * 1.12],
                    campana: [a, b]
                }[conf.modello],
                f = MODELLO[conf.modello],
                alto = {
                    moneta: 1,
                    arrivi:
                        1.15 * Math.max(...istogramma(v, 1, -0.5).map(c => c.quanti / v.length), f(Math.round(a), a)),
                    attese: Math.min(1.05 / valore, 1.6 / stima),
                    campana: 0.42
                }[conf.modello],
                P = new Piano(orizzonte, [0, alto], { alto: 12, basso: 112, sinistra: 46, destra: 448 }),
                fondo = Math.max(8, 4 * 1.92),
                L = new Piano([a, b], [cima - fondo, cima + fondo * 0.08], {
                    alto: 160,
                    basso: 292,
                    sinistra: 46,
                    destra: 448
                }),
                qui = l(valore),
                vicino = Math.abs(valore - stima) < (b - a) * 0.006;
            q.conti([
                [NOMI[conf.modello], numero(valore, 3)],
                ['logaritmo della verosimiglianza', numero(qui, 3)],
                ['massimo raggiunto in', numero(stima, 3)],
                ['valori credibili al 95%', `da ${numero(C[0], 3)} a ${numero(C[1], 3)}`],
                [
                    'errore standard dalla curvatura',
                    numero(
                        erroreDaInformazione(
                            conf.modello,
                            stima,
                            conf.modello === 'attese' ? v.filter(x => x >= 0).length : v.length
                        ),
                        3
                    )
                ]
            ]);
            return {
                figura: [
                    ...P.dentro(...modello(P, v)),
                    ...assi(P, {
                        quante: 6,
                        segni: { moneta: [0, 1], arrivi: tacche(0, orizzonte[1], 8).filter(Number.isInteger) }[
                            conf.modello
                        ]
                    }),
                    sv('text', { x: 6, y: 150, class: 'tacca sinistra' }, 'logaritmo della verosimiglianza'),
                    ...L.assi({ nx: 6, ny: 3 }),
                    ...L.dentro(
                        L.rettangolo(C[0], C[1], L.y0, L.y1, 'fascia-credibile'),
                        L.curva(l, 'curva seconda', { salto: 5 }),
                        L.verticale(stima, 'livella'),
                        L.punto(valore, qui, 'punto', 6.5)
                    )
                ],
                alto: 316,
                bene: vicino,
                frase: vicino
                    ? `${numero(stima, 3)} è il valore che rende i dati più probabili di ogni altro.`
                    : `Con ${numero(valore, 3)} i dati sono ${numero(Math.exp(Math.min(700, cima - qui)), cima - qui > 5 ? 0 : 1)} volte meno probabili che con il valore migliore.`,
                toccato: L
            };
        },
        riparti() {
            ({ valore, copie } = conf);
            cursore.scrivi(valore);
            volte.scrivi(copie);
        },
        tocca([x]) {
            valore = x;
            cursore.scrivi(x);
        },
        stato: () => ({
            valore,
            stima: M().stima(dati()),
            credibili: credibili(conf.modello, dati()),
            log: logVerosimiglianza(conf.modello, dati(), valore)
        })
    };
}
