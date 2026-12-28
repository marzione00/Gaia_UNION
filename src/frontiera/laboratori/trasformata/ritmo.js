/** Un ritmo e la sua trasformata: colonne a distanza fissa diventano picchi a distanza fissa. Spostare il ritmo lascia i
 * picchi dove sono, cambiare il passo li avvicina o li allontana. */
import { pettine, quoteDi, trasforma2 } from '../../quantistica.js';
import { sv } from '../comune.js';
import { colonneQ, nomiSotto, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';

export const titolo = 'Trasformata: un ritmo diventa un pettine';
export const predefiniti = { qubit: 5, periodo: 4, inizio: 1 };

export function apri(q) {
    const { conf } = q;
    let { periodo, inizio } = conf;
    const cp = q.corsa('passo del ritmo', periodo, {
            min: 1,
            max: 16,
            al: v => {
                periodo = v;
                inizio = Math.min(inizio, periodo - 1);
                ci.scrivi(inizio);
            }
        }),
        ci = q.corsa('prima battuta', inizio, {
            min: 0,
            max: 15,
            al: v => {
                inizio = Math.min(v, periodo - 1);
                ci.scrivi(inizio);
            }
        });
    const conti = () => {
        const N = 2 ** conf.qubit,
            a = pettine(N, periodo, inizio);
        return { N, prima: a.map(v => v * v), dopo: quoteDi(trasforma2(a)) };
    };
    return {
        disegna() {
            const { N, prima, dopo } = conti(),
                A = postiPer(N, [0, Math.max(...prima)], { alto: 30, basso: 104 }),
                B = postiPer(N, [0, Math.max(...dopo)], { alto: 160, basso: 246 }),
                preciso = N % periodo === 0,
                vivi = dopo.map((p, y) => [p, y]).filter(([p]) => p > 1e-9);
            q.conti([
                ['battute nel registro', String(prima.filter(p => p > 0).length)],
                ['letture possibili dopo la trasformata', String(vivi.length)],
                ['distanza fra i picchi', preciso ? String(N / periodo) : `${N}/${periodo}`],
                ['probabilità del picco più alto', percento(Math.max(...dopo))]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra nome-uno' }, 'prima: dove si legge il ritmo'),
                    ...quote(A, [Math.max(...prima)], v => percento(v)),
                    ...colonneQ(A, prima),
                    ...nomiSotto(A, conf.qubit, 120),
                    sv('text', { x: 14, y: 148, class: 'tacca sinistra nome-due' }, 'dopo: che cosa si legge'),
                    ...quote(B, [Math.max(...dopo)], v => percento(v)),
                    ...colonneQ(B, dopo, { classe: () => 'uno' }),
                    ...nomiSotto(B, conf.qubit, 262)
                ],
                alto: 272,
                bene: preciso && periodo > 1,
                frase: preciso
                    ? periodo === 1
                        ? 'Tutte le colonne uguali: nessun ritmo, e la trasformata le raccoglie in 0.'
                        : `Si leggono soltanto i multipli di ${N / periodo}. Spostare la prima battuta non cambia nessuna probabilità.`
                    : `Il passo ${periodo} non divide ${N}: i picchi cadono fra due colonne, e quelle vicine se li dividono.`
            };
        },
        riparti() {
            ({ periodo, inizio } = conf);
            cp.scrivi(periodo);
            ci.scrivi(inizio);
        },
        stato: () => ({
            periodo,
            inizio,
            picchi: conti()
                .dopo.map((p, y) => [p, y])
                .filter(([p]) => p > 0.05)
                .map(([, y]) => y)
        })
    };
}
