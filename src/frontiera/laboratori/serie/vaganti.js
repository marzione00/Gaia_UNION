/** Due serie nate da dadi diversi, eppure correlate: chi vaga trova facilmente un compagno. Sotto, le correlazioni di
 * quattrocento coppie senza alcun legame, prima sui valori e poi sulle variazioni. */
import { numero } from '../../calcolo.js';
import { istogramma, pIngenuo, senzaLegame } from '../../statistica.js';
import { casella, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, finestraDi, percento, scriviP } from '../punti.js';

export const titolo = 'Correlazioni spurie fra serie vaganti';
export const predefiniti = { memoria: 1, n: 100, variazioni: false, quale: 0 };

const QUANTE = 400;

export function apri(q) {
    const { conf } = q;
    let { memoria, n, variazioni, quale } = conf,
        elenco = null,
        chiave = '';
    const cm = q.corsa('memoria φ', memoria, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (memoria = v)
        }),
        cn = q.corsa('lunghezza', n, { min: 20, max: 300, passo: 10, al: v => (n = v) }),
        spunta = casella('Correla le variazioni', variazioni, v => {
            variazioni = v;
            q.mostra();
        });
    q.aggiungi(spunta);
    q.aggiungi(
        pulsante('Un’altra coppia', () => {
            quale = (quale + 1) % QUANTE;
            q.mostra();
        })
    );
    const coppie = () => {
            const k = `${memoria} ${n}`;
            if (k !== chiave) {
                elenco = senzaLegame({ memoria, n, quante: QUANTE });
                chiave = k;
            }
            return elenco;
        },
        di = c => (variazioni ? c.variazioni : c.r);
    return {
        disegna() {
            const C = coppie(),
                qui = C[quale],
                r = di(qui),
                valori = C.map(di),
                forti = valori.filter(v => Math.abs(v) > 0.5).length,
                P = k =>
                    new Piano([0, n - 1], finestraDi(k ? qui.b : qui.a, 0.1), {
                        alto: 10,
                        basso: 130,
                        sinistra: 16,
                        destra: 444
                    }),
                I = istogramma(valori, 0.05, -1),
                H = new Piano([-1, 1], [0, Math.max(...I.map(c => c.quanti)) * 1.06], {
                    alto: 172,
                    basso: 276,
                    sinistra: 16,
                    destra: 444
                });
            q.conti([
                ['correlazione di questa coppia', numero(r, 3)],
                ['p, se i dati fossero indipendenti', scriviP(pIngenuo(r, variazioni ? n - 1 : n))],
                ['coppie oltre 0,5, in un verso o nell’altro', percento(forti / QUANTE)]
            ]);
            return {
                figura: [
                    ...[qui.a, qui.b].map((v, k) =>
                        P(k).spezzata(
                            v.map((x, i) => [i, x]),
                            k ? 'corsa av' : 'corsa'
                        )
                    ),
                    sv('line', { x1: 16, y1: 130, x2: 444, y2: 130, class: 'asse' }),
                    sv(
                        'text',
                        { x: 16, y: 162, class: 'tacca sinistra' },
                        'correlazioni di quattrocento coppie senza legame'
                    ),
                    ...colonne(H, I, { scelta: c => Math.abs((c.da + c.a) / 2) > 0.5 }),
                    H.verticale(r, 'livella'),
                    ...assi(H)
                ],
                alto: 298,
                frase: `Coppie oltre 0,5: ${percento(forti / QUANTE, 0)}, e nessuna ha un legame. ${variazioni ? 'Sulle variazioni l’illusione sparisce.' : memoria > 0.8 ? 'Due serie che vagano si somigliano per caso.' : 'Con poca memoria succede di rado.'}`
            };
        },
        riparti() {
            ({ memoria, n, variazioni, quale } = conf);
            cm.scrivi(memoria);
            cn.scrivi(n);
            spunta.querySelector('input').checked = variazioni;
        },
        stato: () => ({
            memoria,
            n,
            variazioni,
            r: di(coppie()[quale]),
            forti: coppie().filter(c => Math.abs(di(c)) > 0.5).length / QUANTE
        })
    };
}
