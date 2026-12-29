/** Un classificatore che guarda soltanto somiglianze fra stati: a sinistra la tabella di tutte le coppie, a destra il confine che
 * ne esce, con due codifiche quantistiche e una campana ordinaria. */
import { KERNEL, tabella, vettoriDiSupporto } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { nucleoAngoli, nucleoIncrociato } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { percento } from '../punti.js';
import { dipingi, nuvola, RACCOLTE } from '../zone.js';

export const titolo = 'Kernel quantistico: tabella e confine';
export const predefiniti = { dati: 'anelli', nucleo: 'angoli', scala: 1 };
const NOMI = [
        ['angoli', 'un angolo per qubit'],
        ['incrociato', 'fasi incrociate'],
        ['gauss', 'campana, senza qubit']
    ],
    /** Quanti punti per classe: le coppie crescono con il quadrato. */
    QUANTI = 20;

export function apri(q) {
    const { conf } = q;
    let { nucleo, scala } = conf,
        fatto;
    const prepara = () => {
        const D = RACCOLTE[conf.dati](),
            // presi a intervalli regolari: alcune raccolte sono scritte zona per zona
            classe = c => {
                const suoi = D.X.filter((_, i) => D.y[i] === c);
                return Array.from({ length: QUANTI }, (_, k) => suoi[Math.floor((k * suoi.length) / QUANTI)]);
            },
            X = [...classe(0), ...classe(1)],
            y = X.map((_, i) => (i < QUANTI ? -1 : 1)),
            k = {
                angoli: () => nucleoAngoli({ scala }),
                incrociato: () => nucleoIncrociato({ scala }),
                gauss: () => KERNEL.gauss({ gamma: scala })
            }[nucleo](),
            M = vettoriDiSupporto(X, y, { C: 10, kernel: k, tolleranza: 1e-3, giri: 20000 }),
            sbaglia = (A, z) => A.filter((x, i) => +(M.f(x) > 0) !== z[i]).length / A.length;
        fatto = {
            D,
            X,
            y,
            M,
            K: tabella(X, k),
            visti: sbaglia(
                X,
                y.map(v => +(v > 0))
            ),
            nuovi: sbaglia(
                D.nuovi.X.filter((_, i) => i % 4 === 0),
                D.nuovi.y.filter((_, i) => i % 4 === 0)
            )
        };
    };
    prepara();
    const cs = q.corsa('scala dei dati nella codifica', scala, {
            min: 0.1,
            max: 4,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => {
                scala = v;
                prepara();
            }
        }),
        campo = scelta('Codifica', NOMI, nucleo, v => {
            nucleo = v;
            prepara();
            q.mostra();
        });
    q.comandi.append(campo);
    return {
        disegna() {
            const { D, X, y, M, K, visti, nuovi } = fatto,
                P = new Piano(...D.finestra, { alto: 30, basso: 214, sinistra: 232, destra: 446 }),
                lato = 184 / X.length,
                media = (a, b) => {
                    let [s, n] = [0, 0];
                    K.forEach((r, i) => r.forEach((v, j) => i !== j && y[i] === a && y[j] === b && ((s += v), n++)));
                    return s / n;
                };
            q.conti([
                ['errori sui punti visti', percento(visti)],
                ['errori su punti mai visti', percento(nuovi)],
                ['somiglianza media nella stessa classe', numero((media(1, 1) + media(-1, -1)) / 2, 2)],
                ['somiglianza media fra le due classi', numero(media(1, -1), 2)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'somiglianze, una per coppia'),
                    sv('rect', { x: 14, y: 30, width: 184, height: 184, class: 'quadrante-q' }),
                    ...K.flatMap((r, i) =>
                        r.map((v, j) =>
                            v < 0.04
                                ? null
                                : sv('rect', {
                                      x: (14 + j * lato).toFixed(1),
                                      y: (30 + i * lato).toFixed(1),
                                      width: (lato + 0.1).toFixed(1),
                                      height: (lato + 0.1).toFixed(1),
                                      'fill-opacity': v.toFixed(2),
                                      class: `zona ${y[i] === y[j] ? 'uno' : 'due'}`
                                  })
                        )
                    ),
                    sv('text', { x: 232, y: 20, class: 'tacca sinistra' }, 'il confine'),
                    ...dipingi(P, x => (M.f(x) > 0 ? 1 : 0), 6),
                    ...nuvola(
                        P,
                        X,
                        y.map(v => +(v > 0)),
                        { r: 4, segna: i => (M.a[i] > 1e-6 ? 'votante' : '') }
                    ),
                    sv(
                        'text',
                        { x: 14, y: 234, class: 'tacca sinistra' },
                        'blu: stessa classe; arancio: classi diverse'
                    )
                ],
                alto: 246,
                bene: nuovi < 0.08,
                frase:
                    media(1, 1) < 0.12
                        ? 'I dati si somigliano pochissimo: la tabella è quasi vuota e il confine impara a memoria.'
                        : nuovi < 0.08
                          ? 'Dentro la stessa classe le somiglianze sono più alte: il confine funziona anche sui punti nuovi.'
                          : 'Il confine commette ancora errori: prova un’altra scala o un’altra codifica.'
            };
        },
        riparti() {
            ({ nucleo, scala } = conf);
            prepara();
            campo.querySelector('select').value = nucleo;
            cs.scrivi(scala);
        },
        stato: () => ({ dati: conf.dati, nucleo, scala, visti: fatto.visti, nuovi: fatto.nuovi })
    };
}
