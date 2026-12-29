/** Una coda fra chi produce e chi consuma: il tempo scorre verso destra, sopra chi produce, in mezzo i posti occupati, sotto chi
 * consuma. Il cursore cambia il numero di posti. */
import { coda } from '../../software.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Produttore e consumatore: coda limitata';
export const predefiniti = {
    produce: [1, 1, 1, 1, 6, 1, 1, 1, 1, 4],
    consuma: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    posti: 1
};
const [SINISTRA, SOPRA, SOTTO] = [10, 28, 214];

export function apri(q) {
    const { conf } = q;
    let posti;
    const cursore = q.corsa('Posti in coda', conf.posti, { min: 0, max: 8, al: v => (posti = v) });
    const parti = () => {
        ({ posti } = conf);
        cursore.scrivi(posti);
    };
    parti();
    return {
        disegna() {
            const C = coda({ ...conf, posti }),
                largaCoda = Math.max(...Array.from({ length: 9 }, (_, p) => coda({ ...conf, posti: p }).fine)),
                X = t => SINISTRA + (t / largaCoda) * (LARGO - 2 * SINISTRA),
                minimo = coda({ ...conf, posti: conf.produce.length }).fine,
                lavoro = (da, a, y, k, chi) =>
                    a > da && [
                        sv('rect', {
                            x: X(da) + 0.8,
                            y,
                            width: X(a) - X(da) - 1.6,
                            height: 34,
                            rx: 5,
                            class: `tratto-lavoro ${chi} ${k % 2 ? 'dispari' : ''}`
                        }),
                        X(a) - X(da) > 11 &&
                            sv('text', { x: (X(da) + X(a)) / 2, y: y + 22, class: 'numero-pezzo' }, k + 1)
                    ],
                fermo = (da, a, y) =>
                    a > da &&
                    sv('rect', { x: X(da), y: y + 14, width: X(a) - X(da), height: 6, class: 'tratto-fermo' }),
                tempi = Array.from({ length: Math.ceil(C.fine) }, (_, t) => t),
                alti = Math.max(1, C.massimo),
                gradino = Math.min(20, 84 / alti);
            q.conti([
                ['finito al tempo', String(C.fine)],
                ['attese di chi produce', String(C.fermo)],
                ['attese di chi consuma', String(C.ozio)],
                ['posti usati al massimo', posti ? `${C.massimo} su ${posti}` : 'nessuno: si passa di mano']
            ]);
            return {
                figura: [
                    sv('text', { x: SINISTRA, y: SOPRA - 8, class: 'didascalia' }, 'chi produce'),
                    sv('text', { x: SINISTRA, y: SOPRA + 58, class: 'didascalia' }, 'pezzi in coda'),
                    sv('text', { x: SINISTRA, y: SOTTO - 8, class: 'didascalia' }, 'chi consuma'),
                    C.pezzi.map((p, k) => [
                        lavoro(p.da, p.pronto, SOPRA, k, 'produce'),
                        fermo(p.pronto, p.entra, SOPRA),
                        lavoro(p.esce, p.fine, SOTTO, k, 'consuma'),
                        fermo(k ? C.pezzi[k - 1].fine : 0, p.esce, SOTTO)
                    ]),
                    tempi.map(t => {
                        const n = C.dentro(t);
                        return (
                            n > 0 &&
                            sv('rect', {
                                x: X(t),
                                y: SOTTO - 24 - n * gradino,
                                width: X(t + 1) - X(t) + 0.4,
                                height: n * gradino,
                                class: 'pieno-coda'
                            })
                        );
                    }),
                    sv('line', { x1: SINISTRA, y1: SOTTO - 24, x2: LARGO - SINISTRA, y2: SOTTO - 24, class: 'terra' }),
                    sv('text', { x: X(0), y: SOTTO + 58, class: 'misura a-sinistra' }, '0'),
                    sv('text', { x: X(C.fine), y: SOTTO + 58, class: 'misura a-destra' }, C.fine)
                ],
                alto: SOTTO + 68,
                bene: C.fine === minimo,
                frase:
                    posti === 0
                        ? 'Senza coda i due si danno appuntamento: chi arriva prima aspetta l’altro.'
                        : C.fine === minimo
                          ? `Con ${posti} ${posti === 1 ? 'posto' : 'posti'} si finisce al tempo ${C.fine}, e aggiungerne altri non cambia più niente.`
                          : `Con ${posti} ${posti === 1 ? 'posto' : 'posti'} si finisce al tempo ${C.fine}. Le linee sottili sono le attese: dove si può guadagnare ancora?`
            };
        },
        riparti: parti,
        stato: () => {
            const { fine, fermo, ozio, massimo } = coda({ ...conf, posti });
            return { posti, fine, fermo, ozio, massimo };
        }
    };
}
