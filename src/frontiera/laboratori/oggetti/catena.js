/** Una catena di trasformazioni: tutta la fila davanti a uno stadio e poi al successivo, oppure un elemento per volta fino in
 * fondo. Il numero piccolo in ogni casella dice in che momento è stata calcolata. */
import { catena } from '../../software.js';
import { casella, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Composizione di trasformazioni: ordini di esecuzione';
export const predefiniti = {
    valori: [3, 8, 5, 12, 7, 10, 4, 9],
    stadi: [
        { fa: 'filtra', con: 'x % 2 == 0' },
        { fa: 'trasforma', con: 'x * x' },
        { fa: 'prendi', con: 2 }
    ],
    pigra: false,
    passo: 0
};
const RIGA = 72;

export function apri(q) {
    const { conf } = q;
    let C, pigra;
    const P = q.passi({ ritmo: 520, nome: 'Elementi lavorati' }),
        modo = casella('Un elemento per volta', false, x => {
            pigra = x;
            calcola(0);
            q.mostra();
        });
    q.comandi.append(modo);
    const nome = s =>
        s.fa === 'trasforma'
            ? `trasforma: ${s.con}`
            : s.fa === 'filtra'
              ? `filtra: ${s.con}`
              : `prendi i primi ${s.con}`;
    function calcola(da) {
        C = catena(conf.valori, conf.stadi, pigra);
        P.nuovi(C.eventi.length + 1, da);
    }
    function parti() {
        pigra = conf.pigra;
        modo.querySelector('input').checked = pigra;
        calcola(Math.min(conf.passo, 1000));
    }
    parti();
    return {
        disegna() {
            const n = conf.valori.length,
                largo = Math.min(50, (LARGO - 16) / n),
                x0 = (LARGO - largo * n) / 2,
                X = k => x0 + k * largo,
                Y = r => 30 + r * RIGA,
                fatti = C.eventi.slice(0, P.i),
                ora = fatti.at(-1),
                fine = P.i === C.eventi.length,
                calcoli = fatti.filter(e => conf.stadi[e.stadio].fa !== 'prendi').length;
            const cella = (r, k, testo, classe, quando) => [
                sv(
                    'g',
                    { class: `casella-tab ${classe}` },
                    sv('rect', { x: X(k) + 2, y: Y(r), width: largo - 4, height: 34, rx: 6 }),
                    testo !== null && sv('text', { x: X(k) + largo / 2, y: Y(r) + 22 }, testo)
                ),
                quando && sv('text', { x: X(k) + largo / 2, y: Y(r) + 46, class: 'momento' }, quando)
            ];
            q.conti([
                ['calcoli fatti', `${calcoli}${fine ? '' : ` su ${C.calcoli}`}`],
                ['valori tenuti da parte', fine ? String(C.memoria) : '…'],
                ['risultato', fine ? `[${C.risultato.join(', ')}]` : '…']
            ]);
            return {
                figura: [
                    sv('text', { x: x0 + 2, y: 20, class: 'didascalia' }, 'fila di partenza'),
                    conf.valori.map((v, k) => cella(0, k, v, '', '')),
                    conf.stadi.map((s, r) => [
                        sv('text', { x: x0 + 2, y: Y(r + 1) - 8, class: 'didascalia' }, nome(s)),
                        conf.valori.map((_, k) => {
                            const i = fatti.findIndex(e => e.stadio === r && e.k === k);
                            if (i < 0) return cella(r + 1, k, null, 'vuota', '');
                            const e = fatti[i],
                                classe = e === ora && !fine ? 'ora' : e.esce === null ? 'fermata' : 'via';
                            return cella(r + 1, k, e.esce === null ? '✕' : e.esce, classe, String(i + 1));
                        })
                    ])
                ],
                alto: Y(conf.stadi.length) + 54,
                bene: fine,
                frase: !ora
                    ? pigra
                        ? 'Ogni elemento percorrerà tutta la catena prima che parta il successivo.'
                        : 'Ogni stadio lavorerà tutta la fila prima di consegnarla al successivo.'
                    : fine
                      ? `Finito con ${C.calcoli} calcoli, tenendo da parte ${C.memoria === 1 ? 'un valore per volta' : `fino a ${C.memoria} valori insieme`}.`
                      : ora.esce === null
                        ? `${ora.x} si ferma qui: gli stadi seguenti non lo vedranno.`
                        : conf.stadi[ora.stadio].fa === 'trasforma'
                          ? `${ora.x} diventa ${ora.esce}.`
                          : conf.stadi[ora.stadio].fa === 'filtra'
                            ? `${ora.x} supera il filtro.`
                            : `${ora.x} entra nel risultato.`
            };
        },
        riparti: parti,
        stato: () => ({ pigra, passo: P.i, calcoli: C.calcoli, memoria: C.memoria, risultato: C.risultato })
    };
}
