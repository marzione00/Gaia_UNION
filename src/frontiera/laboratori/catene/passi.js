/** Una catena di spin lasciata libera dopo un cambio improvviso: la magnetizzazione esatta nel tempo e quella ottenuta con la
 * formula di Trotter, un passo dopo l'altro. */
import { numero } from '../../calcolo.js';
import { applica, base } from '../../circuiti.js';
import { evolutore, ising, limiteTrotter, magnetizzazione, passoTrotter, somiglianza } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Formula di Trotter: evoluzione esatta e a passi';
export const predefiniti = { qubit: 4, campo: 0.7, tempo: 4, passi: 8, ordine: 1 };

export function apri(q) {
    const { conf } = q;
    let { qubit, campo, tempo, passi, ordine } = conf,
        fatto;
    const rifai = () => {
        const H = { J: 1, h: campo },
            esatta = evolutore(ising(qubit, 1, campo), qubit, base(qubit)),
            passo = passoTrotter(qubit, H, tempo / passi, ordine).porte,
            punti = [[0, 1]];
        let s = base(qubit);
        for (let k = 1; k <= passi; k++) {
            for (const g of passo) s = applica(s, g);
            punti.push([(k * tempo) / passi, magnetizzazione(s)]);
        }
        fatto = {
            punti,
            curva: Array.from({ length: 81 }, (_, k) => [(k * tempo) / 80, magnetizzazione(esatta((k * tempo) / 80))]),
            uguali: somiglianza(s, esatta(tempo)),
            limite: limiteTrotter(qubit, H, tempo, passi, ordine),
            porte: 2 * (qubit - 1) * passi
        };
    };
    rifai();
    const cambia = f => v => {
            f(v);
            rifai();
        },
        cp = q.corsa('passi', passi, { min: 1, max: 40, al: cambia(v => (passi = v)) }),
        cc = q.corsa('campo trasversale h, con J = 1', campo, {
            min: 0,
            max: 2,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: cambia(v => (campo = v))
        }),
        ct = q.corsa('tempo totale', tempo, {
            min: 1,
            max: 8,
            passo: 0.5,
            scritto: v => numero(v, 1),
            al: cambia(v => (tempo = v))
        }),
        co = scelta(
            'Formula',
            [
                [1, 'primo ordine'],
                [2, 'secondo ordine']
            ],
            ordine,
            v => {
                ordine = Number(v);
                rifai();
                q.mostra();
            }
        );
    q.comandi.append(co);
    return {
        disegna() {
            const { punti, curva, uguali, limite, porte } = fatto,
                P = new Piano([0, tempo], [-1, 1], { alto: 36, basso: 236, sinistra: 48, destra: 440 });
            q.conti([
                ['somiglianza con lo stato esatto', percento(uguali)],
                ['porte a due qubit', String(porte)],
                ['errore massimo garantito', limite >= 1 ? 'nessuna garanzia' : numero(limite, 3)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, 'magnetizzazione: media di Z sugli spin'),
                    ...quote(P, [-1, 0, 1], v => numero(v, 0)),
                    P.spezzata(curva, 'spezzata uno'),
                    P.spezzata(punti, 'spezzata grigia'),
                    ...punti.map(([t, m]) => pallino({ x: P.X(t), y: P.Y(m), r: 4.4 }, 'due')),
                    ...assi(P, { quante: 6 }),
                    sv('text', { x: 440, y: 270, class: 'tacca destra' }, 'tempo'),
                    sv('text', { x: 300, y: 18, class: 'tacca sinistra nome-uno' }, 'esatta'),
                    sv('text', { x: 372, y: 18, class: 'tacca sinistra nome-due' }, 'a passi')
                ],
                alto: 282,
                bene: uguali > 0.99,
                frase:
                    uguali > 0.99
                        ? 'I punti stanno sulla curva: con questi passi le due parti dell’energia si possono alternare.'
                        : uguali > 0.8
                          ? 'I punti seguono la curva e poi se ne staccano: ogni passo aggiunge un piccolo errore.'
                          : 'Passi troppo lunghi: legami e campo non si scambiano, e alternarli porta altrove.'
            };
        },
        riparti() {
            ({ qubit, campo, tempo, passi, ordine } = conf);
            rifai();
            cp.scrivi(passi);
            cc.scrivi(campo);
            ct.scrivi(tempo);
            co.querySelector('select').value = String(ordine);
        },
        stato: () => ({ qubit, campo, tempo, passi, ordine, uguali: fatto.uguali, porte: fatto.porte })
    };
}
