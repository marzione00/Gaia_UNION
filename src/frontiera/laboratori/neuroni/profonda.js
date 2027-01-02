/** Un segnale attraversa trenta strati: se ogni strato lo moltiplica per qualcosa di diverso da uno, alla fine sparisce o
 * esplode, e lo stesso succede al gradiente che torna. */
import { numero } from '../../calcolo.js';
import { attraversa } from '../../neurali.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi } from '../punti.js';

export const titolo = 'Stabilità del segnale in una rete profonda';
export const predefiniti = { attivazione: 'tanh', scala: 1, strati: 30, scorciatoie: false, seme: 1 };
const ESPONENTI = [-12, -9, -6, -3, 0, 3];
const SOPRA = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
/** Un numero molto piccolo o molto grande, con la sua potenza di dieci. */
const potenza = v => {
    if (v >= 0.001 && v < 1000) return numero(v, 3);
    const e = Math.floor(Math.log10(v)),
        alto = Array.from(String(Math.abs(e)), c => SOPRA[c]).join('');
    return `${numero(v / 10 ** e, 1)} · 10${e < 0 ? '⁻' : ''}${alto}`;
};

export function apri(q) {
    const { conf } = q;
    let { scala, scorciatoie } = conf;
    const cs = q.corsa('larghezza dei pesi all’inizio', scala, {
            min: 0.5,
            max: 2,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (scala = v)
        }),
        spunta = casella('Scorciatoie attorno a ogni strato', scorciatoie, v => {
            scorciatoie = v;
            q.mostra();
        });
    q.aggiungi(spunta);
    const segnale = () =>
        attraversa({ strati: conf.strati, attivazione: conf.attivazione, scala, scorciatoie, seme: conf.seme });
    return {
        disegna() {
            const { avanti, indietro } = segnale(),
                P = new Piano([0, conf.strati], [-13, 4], { alto: 40, basso: 296 }),
                y = v => Math.max(-13, Math.min(4, Math.log10(Math.max(v, 1e-30)))),
                ultimo = avanti.at(-1),
                primo = indietro[0],
                sano = v => v > 0.05 && v < 20;
            q.conti([
                ['ampiezza del segnale all’ultimo strato', potenza(ultimo)],
                ['ampiezza del gradiente al primo strato', potenza(primo)]
            ]);
            return {
                figura: [
                    P.rettangolo(0, conf.strati, Math.log10(0.05), Math.log10(20), 'fascia-sana'),
                    ...ESPONENTI.flatMap(e => [
                        P.orizzontale(e, e ? 'fine' : 'asse'),
                        sv(
                            'text',
                            { x: P.sinistra - 5, y: P.Y(e) + 4, class: 'tacca destra' },
                            potenza(10 ** e).replace('1 · ', '')
                        )
                    ]),
                    ...assi(P, { segni: [0, 10, 20, 30].filter(v => v <= conf.strati) }),
                    ...P.dentro(
                        P.spezzata(
                            avanti.map((v, k) => [k, y(v)]),
                            'spezzata uno'
                        ),
                        P.spezzata(
                            indietro.map((v, k) => [k, y(v)]),
                            'spezzata due'
                        )
                    ),
                    sv('text', { x: 48, y: 22, class: 'tacca sinistra nome-uno' }, 'segnale, da sinistra a destra'),
                    sv('text', { x: 448, y: 22, class: 'tacca destra nome-due' }, 'gradiente, da destra a sinistra'),
                    sv('text', { x: 244, y: 328, class: 'tacca' }, 'strato')
                ],
                alto: 336,
                bene: sano(ultimo) && sano(primo),
                frase:
                    sano(ultimo) && sano(primo)
                        ? 'Segnale e gradiente attraversano tutti gli strati con un’ampiezza utile.'
                        : primo < 0.05
                          ? 'Il gradiente arriva ai primi strati quasi nullo: loro smettono di imparare.'
                          : primo > 20
                            ? 'Il gradiente cresce strato dopo strato: i primi pesi ricevono spinte enormi.'
                            : 'Il segnale si spegne prima di arrivare in fondo.'
            };
        },
        riparti() {
            ({ scala, scorciatoie } = conf);
            cs.scrivi(scala);
            spunta.querySelector('input').checked = scorciatoie;
        },
        stato: () => {
            const { avanti, indietro } = segnale();
            return { scala, scorciatoie, ultimo: avanti.at(-1), primo: indietro[0] };
        }
    };
}
