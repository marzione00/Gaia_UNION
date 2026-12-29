/** Un intervallo per una quota promette il 95%. Qui si calcola, per ogni quota vera, quanto spesso la promessa è mantenuta. */
import { numero } from '../../calcolo.js';
import { copertura, tutteLeQuote } from '../../statistica.js';
import { scelta } from '../comune.js';
import { Piano } from '../piano.js';
import { percento } from '../punti.js';

export const titolo = 'Intervalli per una proporzione: copertura effettiva';
export const predefiniti = { n: 20, metodo: 'semplice', quota: 0.1 };

const METODI = [
    ['semplice', 'stima più o meno 1,96 errori'],
    ['wilson', 'di Wilson'],
    ['esatto', 'di Clopper e Pearson']
];

export function apri(q) {
    const { conf } = q;
    let { n, metodo, quota } = conf;
    const cn = q.corsa('prove', n, { min: 5, max: 120, al: v => (n = v) }),
        cq = q.corsa('quota vera', quota, {
            min: 0.01,
            max: 0.99,
            passo: 0.01,
            scritto: v => numero(v, 2),
            al: v => (quota = v)
        }),
        campo = scelta('Metodo', METODI, metodo, v => {
            metodo = v;
            q.mostra();
        });
    q.comandi.append(campo);
    return {
        disegna() {
            // gli intervalli si calcolano una volta sola per ogni numero di successi
            const reti = tutteLeQuote(metodo, n),
                f = p => copertura(metodo, n, p, reti),
                P = new Piano([0, 1], [0.5, 1.005]),
                griglia = Array.from({ length: 197 }, (_, k) => 0.01 + k * 0.005),
                valori = griglia.map(f),
                qui = f(quota),
                attesi = Math.round(n * quota),
                [a, b] = reti[attesi];
            q.conti([
                ['copertura con questa quota', percento(qui)],
                ['la peggiore fra 0,01 e 0,99', percento(Math.min(...valori))],
                [`intervallo con ${attesi} successi su ${n}`, `da ${numero(a, 3)} a ${numero(b, 3)}`]
            ]);
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        P.orizzontale(0.95, 'livella'),
                        P.spezzata(
                            griglia.map((p, i) => [p, valori[i]]),
                            'curva seconda'
                        ),
                        P.punto(quota, Math.max(0.5, qui), 'punto', 6.5)
                    )
                ],
                alto: 316,
                bene: qui >= 0.945,
                frase:
                    qui >= 0.945
                        ? `Con quota vera ${numero(quota, 2)} la promessa del 95% è mantenuta: ${percento(qui)}.`
                        : `Con quota vera ${numero(quota, 2)} l’intervallo la contiene soltanto nel ${percento(qui)} dei casi, invece del 95%.`,
                toccato: P
            };
        },
        riparti() {
            ({ n, metodo, quota } = conf);
            cn.scrivi(n);
            cq.scrivi(quota);
            campo.querySelector('select').value = metodo;
        },
        tocca([x]) {
            quota = Math.min(0.99, Math.max(0.01, +x.toFixed(2)));
            cq.scrivi(quota);
        },
        stato: () => ({ n, metodo, quota, copertura: copertura(metodo, n, quota) })
    };
}
