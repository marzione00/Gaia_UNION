/** Due transazioni che si incrociano: chi legge, chi scrive, e se il risultato è quello di un'esecuzione una alla volta. */
import { conflitti, leggiStoria, simula } from '../../sistemi.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Transazioni che si incrociano';
export const predefiniti = {
    storia: 'r1(x) r2(x) w1(x) w2(x)',
    dati: { x: 100 },
    quote: { 1: { x: 50 }, 2: { x: -30 } },
    passo: undefined
};

export function apri(q) {
    const { conf } = q;
    const P = q.passi({ ritmo: 1200, nome: 'Azioni eseguite' });
    let S = [];
    const leggi = () => {
        S = leggiStoria(conf.storia);
        P.nuovi(S.length + 1, conf.passo ?? S.length);
    };
    leggi();
    function disegna() {
        const { conflitti: C, archi, tutte, ordine } = conflitti(S),
            corsa = simula(S, conf.dati, conf.quote),
            ora = P.i ? corsa[P.i - 1].dati : conf.dati,
            finita = P.i === S.length,
            // il risultato giusto: ogni quota aggiunta una volta
            atteso = Object.fromEntries(
                Object.entries(conf.dati).map(([d, v]) => [
                    d,
                    v +
                        tutte.reduce(
                            (s, t) =>
                                s +
                                (S.some(x => x.azione === 'w' && x.chi === t && x.dato === d)
                                    ? (conf.quote[t]?.[d] ?? 0)
                                    : 0),
                            0
                        )
                ])
            ),
            W = (LARGO - 110) / tutte.length,
            X = t => 20 + (tutte.indexOf(t) + 0.5) * W,
            passo = Math.min(36, 250 / S.length),
            Y = k => 58 + k * passo,
            scritto = d =>
                Object.entries(d)
                    .map(([n, v]) => `${n} = ${v}`.replace('-', '−'))
                    .join(', ');
        q.conti([
            ['valori ora', scritto(ora)],
            ['una alla volta', scritto(atteso)],
            ['chi viene prima', archi.map(([a, b]) => `${a} → ${b}`).join(', ') || 'nessun vincolo']
        ]);
        return {
            figura: [
                tutte.map(t => [
                    sv('text', { x: X(t), y: 24, class: 'nome-rigo' }, `T${t}`),
                    sv('line', { x1: X(t), y1: 34, x2: X(t), y2: Y(S.length - 1) + 20, class: 'fine' })
                ]),
                sv('text', { x: LARGO - 14, y: 24, class: 'nome-dati destra' }, 'dati'),
                C.filter(([, j]) => j < P.i).map(([i, j]) => {
                    const [a, b] = [X(S[i].chi), X(S[j].chi)],
                        s = b > a ? 1 : -1;
                    return sv('line', { x1: a + s * 34, y1: Y(i), x2: b - s * 34, y2: Y(j), class: 'conflitto-db' });
                }),
                S.map((x, k) => {
                    const { letto, dati } = corsa[k];
                    return sv(
                        'g',
                        {
                            class: `azione tinta-${tutte.indexOf(x.chi)} ${k >= P.i ? 'dopo' : ''} ${k === P.i - 1 ? 'ora' : ''}`
                        },
                        sv('rect', { x: X(x.chi) - 40, y: Y(k) - passo / 2 + 2, width: 80, height: passo - 4, rx: 6 }),
                        sv('text', { x: X(x.chi), y: Y(k) + 5 }, `${x.azione === 'r' ? 'legge' : 'scrive'} ${x.dato}`),
                        k < P.i &&
                            sv(
                                'text',
                                { x: LARGO - 14, y: Y(k) + 5, class: 'nome-dati destra' },
                                x.azione === 'r' ? `letto ${letto}` : `${x.dato} = ${dati[x.dato]}`.replace('-', '−')
                            )
                    );
                })
            ],
            alto: Y(S.length - 1) + 30,
            bene: finita && ordine !== null,
            frase: !finita
                ? 'Le linee uniscono due azioni sullo stesso dato quando almeno una scrive: il loro ordine conta.'
                : ordine
                  ? `Vale quanto un’esecuzione una alla volta, nell’ordine ${ordine.map(t => `T${t}`).join(', ')}.`
                  : scritto(ora) === scritto(atteso)
                    ? 'Ciascuna dovrebbe venire prima dell’altra: nessun ordine le spiega. I valori tornano per caso, perché le somme si possono scambiare.'
                    : 'Ciascuna dovrebbe venire prima dell’altra: nessun ordine le spiega, e una scrittura si è persa.'
        };
    }
    return {
        disegna,
        riparti: leggi,
        stato: () => ({ passo: P.i, ordine: conflitti(S).ordine, dati: simula(S, conf.dati, conf.quote).at(-1).dati })
    };
}
