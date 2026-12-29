/** Un'asta in equilibrio su un carretto: la regola che spinge ha quattro pesi, e le partite lunghe dicono in che verso
 * cambiarli. */
import { numero } from '../../calcolo.js';
import { allenaAsta, equilibra, LIMITI } from '../../neurali.js';
import { generatore } from '../../probabilita.js';
import { media } from '../../statistica.js';
import { pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Gradiente della strategia: equilibrio di un’asta';
export const predefiniti = { seme: 1, gruppo: 0, massimo: 500 };
const allenate = new Map();
/** L'allenamento con un certo seme, fatto una volta sola. */
export function allenata(seme) {
    if (!allenate.has(seme)) allenate.set(seme, allenaAsta({ seme }));
    return allenate.get(seme);
}
const SALTO = 5;

export function apri(q) {
    const { conf } = q;
    let { gruppo } = conf,
        fortuna = 1,
        partita;
    const P = q.passi({ ritmo: 60 });
    const gioca = () => {
        const storia = allenata(conf.seme);
        partita = equilibra(storia[Math.min(gruppo, storia.length - 1)].pesi, generatore(fortuna * 31 + 7), {
            massimo: conf.massimo
        });
        P.nuovi(Math.floor((partita.via.length - 1) / SALTO) + 1, 0);
    };
    gioca();
    const cg = q.corsa('gruppi di partite usati per imparare', gruppo, {
        min: 0,
        max: allenata(conf.seme).length - 1,
        al: v => {
            gruppo = v;
            gioca();
        }
    });
    q.comandi.append(
        pulsante('Un’altra partita', () => {
            fortuna++;
            gioca();
            q.mostra();
        })
    );
    return {
        disegna() {
            const storia = allenata(conf.seme),
                medie = storia.slice(1).map((s, k) => [k + 1, media(s.durate)]),
                qui = Math.min(P.i * SALTO, partita.via.length - 1),
                [x, , angolo] = partita.via[qui],
                C = new Piano([-3, 3], [0, 1], { alto: 20, basso: 170, sinistra: 20, destra: 440 }),
                F = new Piano([0, storia.length - 1], [0, 500], { alto: 222, basso: 316 }),
                [cx, cy] = [C.X(x), 150],
                pesi = storia[gruppo].pesi;
            q.conti([
                ['durata di questa partita', `${partita.durata} passi`],
                ['passo mostrato', String(qui)],
                ['peso della posizione', numero(pesi[0], 2)],
                ['peso della velocità', numero(pesi[1], 2)],
                ['peso dell’angolo', numero(pesi[2], 2)],
                ['peso della velocità dell’angolo', numero(pesi[3], 2)]
            ]);
            return {
                figura: [
                    sv('line', { x1: C.X(-LIMITI.posto), x2: C.X(LIMITI.posto), y1: 162, y2: 162, class: 'rotaia' }),
                    ...[-1, 1].map(s =>
                        sv('line', {
                            x1: C.X(s * LIMITI.posto),
                            x2: C.X(s * LIMITI.posto),
                            y1: 152,
                            y2: 172,
                            class: 'rotaia'
                        })
                    ),
                    sv('rect', { x: cx - 24, y: cy - 10, width: 48, height: 20, rx: 4, class: 'carretto' }),
                    sv('line', {
                        x1: cx,
                        y1: cy - 8,
                        x2: (cx + 110 * Math.sin(angolo)).toFixed(1),
                        y2: (cy - 8 - 110 * Math.cos(angolo)).toFixed(1),
                        class: 'asta'
                    }),
                    pallino({ x: cx, y: cy - 8, r: 4 }, 'forte'),
                    sv('text', { x: 52, y: 208, class: 'tacca sinistra' }, 'durata media, gruppo dopo gruppo'),
                    ...quote(F, [250, 500]),
                    ...assi(F, { segni: [0, 20, 40, 60, 80] }),
                    ...F.dentro(F.spezzata(medie, 'spezzata due')),
                    F.verticale(gruppo, 'livella')
                ],
                alto: 342,
                bene: partita.durata >= conf.massimo,
                frase:
                    partita.durata >= conf.massimo
                        ? 'L’asta resta in piedi fino alla fine della partita.'
                        : gruppo === 0
                          ? `Con i pesi a zero le spinte sono a caso: l’asta cade dopo ${partita.durata} passi.`
                          : `L’asta cade, oppure il carretto esce, dopo ${partita.durata} passi.`
            };
        },
        riparti() {
            ({ gruppo } = conf);
            cg.scrivi(gruppo);
            gioca();
        },
        stato: () => ({ gruppo, durata: partita.durata, pesi: allenata(conf.seme)[gruppo].pesi })
    };
}
