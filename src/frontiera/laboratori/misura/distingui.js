/** Due stati a un angolo minore di novanta gradi, e una misura sola per dire quale dei due è arrivato. Si gira l'asse e si
 * cerca l'errore più piccolo; sotto un certo valore non si scende. */
import { minimo, sbaglia, senzaErrori } from '../../quantistica.js';
import { numero } from '../../calcolo.js';
import { freccia, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote as altezze } from '../punti.js';

export const titolo = 'Discriminazione di due stati: errore minimo';
export const predefiniti = { apertura: 45, asse: 0, quota: 0.5 };
const [CX, CY, R] = [124, 196, 104];

export function apri(q) {
    const { conf } = q;
    let { apertura, asse, quota } = conf;
    const ca = q.corsa('angolo fra i due stati', apertura, {
            min: 5,
            max: 90,
            passo: 1,
            scritto: v => `${v}°`,
            al: v => (apertura = v)
        }),
        cx = q.corsa('asse della misura', asse, {
            min: -90,
            max: 90,
            passo: 0.5,
            scritto: v => `${numero(v, 1)}°`,
            al: v => (asse = v)
        }),
        cq = q.corsa('quanto spesso arriva il primo', quota, {
            min: 0.05,
            max: 0.95,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: v => (quota = v)
        });
    q.comandi.append(
        pulsante('Trova l’asse migliore', () => {
            asse = Math.round(2 * minimo(apertura, quota).asse) / 2;
            cx.scrivi(asse);
            q.mostra();
        })
    );
    return {
        disegna() {
            const M = minimo(apertura, quota),
                errore = sbaglia(apertura, asse, quota),
                punta = (g, r) => {
                    const a = (g * Math.PI) / 180;
                    return [CX + r * Math.sin(a), CY - r * Math.cos(a)];
                },
                raggio = (g, r, classe) => freccia(CX, CY, ...punta(g, r), { classe }),
                scritto = (g, r, testo, classe) => {
                    const [x, y] = punta(g, r);
                    return sv('text', { x, y: y + 4, class: `tacca ${classe}` }, testo);
                },
                F = new Piano([-90, 90], [0, 1], { alto: 60, basso: 262, sinistra: 288, destra: 446 }),
                curva = Array.from({ length: 121 }, (_, k) => [-90 + 1.5 * k, sbaglia(apertura, -90 + 1.5 * k, quota)]);
            q.conti([
                ['errore con questo asse', percento(errore)],
                ['errore più piccolo possibile', percento(M.errore)],
                ['errore di chi tira a indovinare', percento(Math.min(quota, 1 - quota))],
                ...(Math.abs(quota - 0.5) < 1e-9
                    ? [
                          [
                              'risposte sicure, per chi preferisce tacere invece di sbagliare',
                              percento(senzaErrori(apertura))
                          ]
                      ]
                    : [])
            ]);
            return {
                figura: [
                    sv('line', {
                        x1: punta(asse, 118)[0],
                        y1: punta(asse, 118)[1],
                        x2: CX,
                        y2: CY,
                        class: 'asse-misura'
                    }),
                    sv('line', {
                        x1: punta(asse + 90, 118)[0],
                        y1: punta(asse + 90, 118)[1],
                        x2: CX,
                        y2: CY,
                        class: 'asse-misura'
                    }),
                    scritto(asse, 134, '1', 'nome-tappa'),
                    scritto(asse + 90, 134, '2', 'nome-tappa'),
                    raggio(-apertura / 2, R, 'freccia-q'),
                    raggio(apertura / 2, R, 'freccia-q totale'),
                    sv('text', { x: 14, y: 22, class: 'tacca sinistra nome-uno' }, 'primo stato'),
                    sv('text', { x: 14, y: 40, class: 'tacca sinistra nome-due' }, 'secondo stato'),
                    sv('text', { x: 288, y: 42, class: 'tacca sinistra' }, 'errore, secondo l’asse'),
                    ...altezze(F, [0.5, 1], v => percento(v, 0)),
                    F.orizzontale(M.errore, 'livella'),
                    F.spezzata(curva, 'spezzata due'),
                    ...assi(F, { segni: [-90, 0, 90], scrivi: v => `${numero(v, 0)}°` }),
                    pallino({ x: F.X(asse), y: F.Y(errore), r: 5 }, 'due')
                ],
                alto: 320,
                bene: errore - M.errore < 1e-4,
                frase:
                    errore - M.errore < 1e-4
                        ? 'È l’asse migliore: nessuna misura sbaglia di meno.'
                        : errore > 0.5
                          ? 'Con questo asse si sbaglia più spesso che a indovinare: converrebbe rispondere il contrario.'
                          : 'Si può fare meglio girando l’asse.'
            };
        },
        riparti() {
            ({ apertura, asse, quota } = conf);
            ca.scrivi(apertura);
            cx.scrivi(asse);
            cq.scrivi(quota);
        },
        stato: () => ({
            apertura,
            asse,
            quota,
            errore: sbaglia(apertura, asse, quota),
            minimo: minimo(apertura, quota)
        })
    };
}
