/** Duemila campioni, e per ognuno la risposta di ogni stimatore: chi in media centra il valore vero, chi si disperde meno,
 * chi sbaglia meno nel complesso. */
import { numero } from '../../calcolo.js';
import { istogramma, media, provaStimatori, PROBLEMI, quantileDi } from '../../statistica.js';
import { pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, tabellina } from '../punti.js';

export const titolo = 'Confronto fra stimatori: distorsione e varianza';
export const predefiniti = { problema: 'numeri', n: 5, vero: 100, forma: 'campana', massimo: 40 };

const NOMI = {
    massimo: 'il più grande',
    doppio: 'il doppio della media, meno uno',
    allargato: 'il più grande, allargato',
    media: 'la media',
    mediana: 'la mediana',
    meta: 'il punto a metà fra gli estremi',
    conN: 'scarti quadrati divisi per n',
    conMeno: 'scarti quadrati divisi per n − 1'
};

export function apri(q) {
    const { conf } = q;
    let n = conf.n,
        seme = 1,
        esiti = [];
    const tavola = document.createElement('div'),
        corsa = q.corsa('dati in ogni campione', n, {
            min: 2,
            max: conf.massimo,
            al: v => (n = v)
        });
    q.aggiungi(
        pulsante('Altri duemila campioni', () => {
            seme++;
            q.mostra();
        })
    );
    q.aggiungi(tavola, 'sotto');
    return {
        disegna() {
            esiti = provaStimatori(conf.problema, { n, seme, vero: conf.vero, forma: conf.forma });
            const vero = PROBLEMI[conf.problema].vero(conf),
                tutte = esiti.flatMap(e => [quantileDi(e.stime, 0.005), quantileDi(e.stime, 0.995)]),
                [a, b] = [Math.min(vero, ...tutte), Math.max(vero, ...tutte)],
                finestra = [a - (b - a) * 0.05, b + (b - a) * 0.05],
                intero = conf.problema === 'numeri',
                cifre = intero ? 1 : 3,
                largo = intero ? Math.max(1, Math.round((b - a) / 40)) : (b - a) / 44,
                migliore = [...esiti].sort((x, y) => x.errore - y.errore)[0];
            q.conti([
                ['valore vero', numero(vero, 2)],
                ['campioni estratti', numero(esiti[0].stime.length, 0)]
            ]);
            tavola.replaceChildren(
                tabellina(
                    ['stimatore', 'errore tipico', 'distorsione', 'deviazione'],
                    esiti.map(e => [
                        NOMI[e.nome],
                        ...[e.errore, e.distorsione, e.deviazione].map(x => numero(x, cifre))
                    ]),
                    { qui: i => esiti[i] === migliore }
                )
            );
            const piani = [];
            return {
                figura: esiti.flatMap((e, i) => {
                    const I = istogramma(e.stime, largo, intero ? -0.5 : vero - largo / 2),
                        P = new Piano(finestra, [0, Math.max(...I.map(c => c.quanti)) * 1.05], {
                            alto: 24 + i * 92,
                            basso: 86 + i * 92,
                            sinistra: 16,
                            destra: 444
                        }),
                        m = media(e.stime);
                    piani.push(P);
                    return [
                        sv('text', { x: 16, y: 15 + i * 92, class: 'tacca sinistra' }, NOMI[e.nome]),
                        ...colonne(P, I, { scelta: () => true }),
                        sv('line', { x1: P.sinistra, y1: P.basso, x2: P.destra, y2: P.basso, class: 'asse' }),
                        P.verticale(vero, 'livella'),
                        sv('path', { d: `M${P.X(m).toFixed(1)} ${P.basso + 1}l-7 11h14Z`, class: 'perno-media' }),
                        ...(i === esiti.length - 1 ? assi(P, { sotto: 27 }) : [])
                    ];
                }),
                alto: 26 + esiti.length * 92,
                frase: `Con ${n} dati sbaglia meno, nel complesso, ${NOMI[migliore.nome]}: errore tipico ${numero(migliore.errore, cifre)}. La linea tratteggiata è il valore vero, il triangolo la media delle stime.`
            };
        },
        riparti() {
            n = conf.n;
            seme = 1;
            corsa.scrivi(n);
        },
        stato: () => ({
            n,
            esiti: esiti.map(({ nome, distorsione, deviazione, errore }) => ({ nome, distorsione, deviazione, errore }))
        })
    };
}
