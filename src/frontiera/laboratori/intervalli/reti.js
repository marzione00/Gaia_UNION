/** Cento campioni e cento intervalli per la stessa media, che qui si conosce: quanti la contengono, e con quale
 * moltiplicatore la promessa viene mantenuta. */
import { numero } from '../../calcolo.js';
import { media, reti, tDi, zDi } from '../../statistica.js';
import { pulsante, scelta, sv } from '../comune.js';
import { assi, fila, percento } from '../punti.js';

export const titolo = 'Copertura: cento intervalli per una media';
export const predefiniti = { n: 10, livello: 0.95, moltiplicatore: 'student', forma: 'campana' };

const LIVELLI = [0.5, 0.68, 0.8, 0.9, 0.95, 0.99];

export function apri(q) {
    const { conf } = q;
    let { n, livello, moltiplicatore } = conf,
        seme = 1,
        presi = 0,
        lanciati = 0,
        elenco = [];
    /** Ogni gruppo di cento si conta una volta sola, e il conto riparte quando cambiano le regole. */
    const lancia = () => {
            elenco = reti({ n, livello, moltiplicatore, forma: conf.forma, seme });
            presi += elenco.filter(r => r.presa).length;
            lanciati += elenco.length;
        },
        daCapo = () => {
            presi = lanciati = 0;
            seme = 1;
            lancia();
        },
        cn = q.corsa('dati in ogni campione', n, {
            min: 2,
            max: 60,
            al: v => {
                n = v;
                daCapo();
            }
        }),
        cl = q.corsa('fiducia promessa', livello, {
            min: 0,
            max: LIVELLI.length - 1,
            da: k => LIVELLI[k],
            a: v => LIVELLI.indexOf(v),
            scritto: v => percento(v, 0),
            al: v => {
                livello = v;
                daCapo();
            }
        }),
        campo = scelta(
            'Moltiplicatore',
            [
                ['student', 'dalla legge di Student'],
                ['campana', 'dalla campana']
            ],
            moltiplicatore,
            v => {
                moltiplicatore = v;
                daCapo();
                q.mostra();
            }
        );
    q.comandi.append(campo);
    q.aggiungi(
        pulsante('Lancia altre cento reti', () => {
            seme++;
            lancia();
            q.mostra();
        })
    );
    lancia();
    return {
        disegna() {
            const raggio = Math.max(
                    1.5 / Math.sqrt(n),
                    ...elenco.map(r => Math.min(Math.max(-r.da, r.a), 8 / Math.sqrt(n)))
                ),
                P = fila([-raggio * 1.05, raggio * 1.05], 6, 290),
                qui = elenco.filter(r => r.presa).length;
            q.conti([
                ['reti che contengono il valore', `${qui} su 100`],
                ['in tutti i lanci', `${percento(presi / lanciati)} di ${numero(lanciati, 0)}`],
                ['moltiplicatore', numero(moltiplicatore === 'student' ? tDi(livello, n - 1) : zDi(livello), 3)],
                ['semilarghezza media', numero(media(elenco.map(r => (r.a - r.da) / 2)), 3)]
            ]);
            return {
                figura: [
                    ...elenco.map((r, i) => {
                        const y = 9 + i * 2.8;
                        return sv('line', {
                            x1: Math.max(P.sinistra, P.X(r.da)).toFixed(1),
                            y1: y,
                            x2: Math.min(P.destra, P.X(r.a)).toFixed(1),
                            y2: y,
                            class: r.presa ? 'rete-buona' : 'rete-vuota'
                        });
                    }),
                    P.verticale(0, 'livella'),
                    ...assi(P)
                ],
                alto: 312,
                frase: `${100 - qui} reti su 100 mancano il valore vero, disegnato al centro. La promessa è di mancarlo circa ${numero(100 * (1 - livello), 0)} volte.`
            };
        },
        riparti() {
            ({ n, livello, moltiplicatore } = conf);
            cn.scrivi(n);
            cl.scrivi(livello);
            campo.querySelector('select').value = moltiplicatore;
            daCapo();
        },
        stato: () => ({
            n,
            livello,
            moltiplicatore,
            prese: elenco.filter(r => r.presa).length,
            lanciati,
            quota: presi / lanciati
        })
    };
}
