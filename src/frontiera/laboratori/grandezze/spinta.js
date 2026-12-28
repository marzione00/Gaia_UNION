/** Un qubit fermo in |0⟩ e un'onda che lo spinge: se la frequenza è giusta passa tutto in |1⟩ e torna indietro, se è sbagliata
 * oscilla più in fretta e arriva meno in alto. */
import { numero } from '../../calcolo.js';
import { spinto } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Grandezze: spingere un qubit al ritmo giusto';
export const predefiniti = { spinta: 1, scarto: 0, tempo: 0.5 };
const DURA = 3;

export function apri(q) {
    const { conf } = q;
    let { spinta, scarto, tempo } = conf;
    const mega = v => `${numero(v, 2)} MHz`,
        cp = q.corsa('forza dell’onda', spinta, { min: 0.2, max: 3, passo: 0.1, scritto: mega, al: v => (spinta = v) }),
        cs = q.corsa('errore di frequenza', scarto, {
            min: -4,
            max: 4,
            passo: 0.1,
            scritto: mega,
            al: v => (scarto = v)
        }),
        ct = q.corsa('durata della spinta', tempo, {
            min: 0,
            max: DURA,
            passo: 0.01,
            scritto: v => `${numero(v, 2)} µs`,
            al: v => (tempo = v)
        });
    return {
        disegna() {
            const p = spinto(spinta, scarto, tempo),
                tutto = Math.hypot(spinta, scarto),
                massimo = (spinta / tutto) ** 2,
                T = new Piano([0, DURA], [0, 1], { alto: 34, basso: 142, sinistra: 44, destra: 444 }),
                S = new Piano([-4, 4], [0, 1], { alto: 204, basso: 292, sinistra: 44, destra: 444 }),
                nelTempo = Array.from({ length: 401 }, (_, k) => [
                    (DURA * k) / 400,
                    spinto(spinta, scarto, (DURA * k) / 400)
                ]),
                nellaFrequenza = Array.from({ length: 401 }, (_, k) => [
                    -4 + k / 50,
                    spinto(spinta, -4 + k / 50, tempo)
                ]);
            q.conti([
                ['probabilità di trovarlo in |1⟩', percento(p)],
                ['altezza massima raggiungibile', percento(massimo)],
                ['durata di un’andata e ritorno', `${numero(1 / tutto, 2)} µs`]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 44, y: 20, class: 'tacca sinistra' },
                        'probabilità di |1⟩, secondo la durata in microsecondi'
                    ),
                    ...quote(T, [0.5, 1], v => percento(v, 0)),
                    T.orizzontale(massimo, 'livella'),
                    T.spezzata(nelTempo, 'spezzata due'),
                    ...assi(T, { segni: [0, 1, 2, 3] }),
                    pallino({ x: T.X(tempo), y: T.Y(p), r: 5 }, 'due'),
                    sv(
                        'text',
                        { x: 44, y: 190, class: 'tacca sinistra' },
                        'la stessa durata, secondo l’errore di frequenza in MHz'
                    ),
                    ...quote(S, [0.5, 1], v => percento(v, 0)),
                    S.spezzata(nellaFrequenza, 'spezzata uno'),
                    ...assi(S, { segni: [-4, -2, 0, 2, 4] }),
                    pallino({ x: S.X(scarto), y: S.Y(p), r: 5 }, 'uno')
                ],
                alto: 320,
                bene: p > 0.995,
                frase:
                    p > 0.995
                        ? 'Durata e frequenza giuste: il qubit è passato tutto in |1⟩. È la porta X.'
                        : Math.abs(scarto) < 1e-9 && Math.abs(p - 0.5) < 0.005
                          ? 'A metà strada, con la frequenza giusta: una sovrapposizione alla pari.'
                          : Math.abs(scarto) > 1e-9
                            ? 'La frequenza è sbagliata: l’oscillazione è più rapida e più bassa.'
                            : 'La frequenza è giusta: con la durata adatta si arriva fino in cima.'
            };
        },
        riparti() {
            ({ spinta, scarto, tempo } = conf);
            cp.scrivi(spinta);
            cs.scrivi(scarto);
            ct.scrivi(tempo);
        },
        stato: () => ({ spinta, scarto, tempo, p: spinto(spinta, scarto, tempo) })
    };
}
