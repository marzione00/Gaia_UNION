/** Casi tirati a sorte finché uno tradisce una proprietà, e poi la riduzione: si toglie e si rimpicciolisce ciò che si può,
 * purché il caso continui a fallire. */
import { cerca, fallisce, riduci } from '../../software.js';
import { codice } from '../codice.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Il caso più piccolo che fallisce';
export const predefiniti = {
    codice: [
        'def massimo(v):',
        '    m = 0',
        '    for x in v:',
        '        if x > m:',
        '            m = x',
        '    return m'
    ],
    proprieta: 'len(v) == 0 or esito == max(v)',
    seme: 5,
    passo: 0
};
const segno = v => String(v).replace('-', '−'),
    scritto = v => `[${v.map(segno).join(', ')}]`;

export function apri(q) {
    const { conf } = q;
    let seme, R, D;
    const P = q.passi({ ritmo: 650, nome: 'Tentativi di riduzione' }),
        C = codice('Funzione da provare'),
        detta = el('p', { class: 'lab-proprieta' });
    q.aggiungi(el('div', { class: 'lab-due-colonne' }, C.nodo, detta), 'sotto');
    q.comandi.append(
        pulsante('Tira altri casi', () => {
            seme++;
            calcola(0);
            q.mostra();
        })
    );
    function calcola(da) {
        R = cerca(conf.codice, conf.proprieta, { seme });
        D = R.trovato
            ? riduci(v => fallisce(conf.codice, conf.proprieta, v), R.trovato)
            : { tentativi: [], minimo: null };
        P.nuovi(D.tentativi.length + 1, Math.min(da, D.tentativi.length));
    }
    function parti() {
        ({ seme } = conf);
        C.scrivi(conf.codice);
        detta.replaceChildren('Deve valere sempre: ', el('code', {}, conf.proprieta));
        calcola(conf.passo);
    }
    parti();
    /** Un caso come fila di caselle, larga quanto il caso di partenza. */
    const fila = (v, y, classe, lungo) => {
        const largo = Math.min(46, (LARGO - 20) / Math.max(1, lungo));
        return v.length
            ? v.map((x, k) =>
                  sv(
                      'g',
                      { class: `casella-tab ${classe}` },
                      sv('rect', { x: 11 + k * largo, y, width: largo - 3, height: 32, rx: 6 }),
                      sv('text', { x: 10 + (k + 0.5) * largo, y: y + 21 }, segno(x))
                  )
              )
            : sv('text', { x: 12, y: y + 21, class: 'didascalia' }, 'elenco vuoto');
    };
    return {
        disegna() {
            const lungo = R.trovato?.length ?? 1,
                t = D.tentativi[P.i - 1],
                ora = t?.ora ?? R.trovato,
                fine = P.i === D.tentativi.length;
            q.conti([
                ['casi tirati a sorte', String(R.provati.length)],
                ['tentativi di riduzione', `${P.i} su ${D.tentativi.length}`],
                ['caso più piccolo finora', ora ? scritto(ora) : 'nessuno']
            ]);
            return {
                figura: R.trovato && [
                    sv('text', { x: 11, y: 20, class: 'didascalia' }, 'il primo caso che fallisce'),
                    fila(R.trovato, 28, '', lungo),
                    sv('text', { x: 11, y: 92, class: 'didascalia' }, 'l’ultimo tentativo'),
                    t && fila(t.v, 100, t.male ? 'fermata' : 'via', lungo),
                    sv('text', { x: 11, y: 164, class: 'didascalia' }, 'ciò che resta'),
                    fila(ora, 172, 'ora', lungo)
                ],
                alto: 218,
                bene: Boolean(R.trovato) && fine,
                frase: !R.trovato
                    ? `${R.provati.length} casi a sorte, e la proprietà regge in tutti: nessun errore trovato, nessuna certezza guadagnata.`
                    : !t
                      ? `Al caso numero ${R.provati.length} la proprietà è falsa. Quanto di questo elenco serve davvero a farla fallire?`
                      : fine
                        ? `Fine: ${scritto(ora)} fallisce ancora, e ogni passo ulteriore lo guarirebbe. Il difetto adesso si vede.`
                        : t.male
                          ? `${scritto(t.v)} fallisce ancora: si continua da qui.`
                          : `${scritto(t.v)} va bene: ciò che si è tolto serviva, e si rimette.`
            };
        },
        riparti: parti,
        stato: () => ({
            seme,
            provati: R.provati.length,
            trovato: R.trovato,
            minimo: D.minimo,
            tentativi: D.tentativi.length,
            passo: P.i
        })
    };
}
