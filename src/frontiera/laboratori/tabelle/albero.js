/** Un indice ad albero: le chiavi entrano una alla volta, i nodi pieni si dividono, una ricerca legge un nodo per piano. */
import { albero } from '../../sistemi.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Un indice che resta basso';
export const predefiniti = {
    chiavi: [5, 12, 20, 8, 15, 30, 25, 3, 18, 40, 33, 28],
    massimo: 3,
    cerca: 28,
    passo: undefined
};

export function apri(q) {
    const { conf } = q;
    let { massimo, cerca } = conf;
    const P = q.passi({ ritmo: 900, nome: 'Chiavi inserite' }),
        ordinate = () => [...conf.chiavi].sort((a, b) => a - b),
        corsaM = q.corsa('chiavi per nodo', massimo, { min: 2, max: 6, al: v => (massimo = v) }),
        corsaC = q.corsa('chiave da cercare', ordinate().indexOf(cerca), {
            min: 0,
            max: conf.chiavi.length - 1,
            scritto: k => String(ordinate()[k]),
            al: k => (cerca = ordinate()[k])
        });
    P.nuovi(conf.chiavi.length + 1, conf.passo ?? conf.chiavi.length);

    function disegna() {
        const dentro = conf.chiavi.slice(0, P.i),
            A = albero(dentro, massimo),
            L = A.livelli(),
            { strada, trovata } = A.cerca(cerca),
            piani = L.length,
            posti = new Map(),
            nuova = dentro.at(-1);
        // le foglie si dividono la larghezza secondo le chiavi che tengono; ogni padre sta in mezzo ai figli
        const cifre = n => Math.max(1, n.chiavi.length),
            foglie = L.at(-1),
            u = Math.min(27, (LARGO - 16 - 8 * (foglie.length - 1)) / foglie.reduce((s, n) => s + cifre(n), 0));
        let x = (LARGO - foglie.reduce((s, n) => s + cifre(n) * u, 0) - 8 * (foglie.length - 1)) / 2;
        for (const n of foglie) {
            posti.set(n, x + (cifre(n) * u) / 2);
            x += cifre(n) * u + 8;
        }
        for (const piano of L.toReversed().slice(1))
            for (const n of piano) posti.set(n, (posti.get(n.figli[0]) + posti.get(n.figli.at(-1))) / 2);
        const passo = Math.min(78, 210 / Math.max(1, piani - 1)),
            Y = k => 16 + k * passo;
        q.conti([
            ['piani', String(piani)],
            ['nodi letti per la ricerca', String(strada.length)],
            ['chiavi da scorrere senza indice', String(P.i)],
            ['chiavi possibili con tre piani', String((massimo + 1) ** 2 * massimo)]
        ]);
        return {
            figura: L.map((piano, k) => [
                piano.map(
                    n =>
                        n.figli &&
                        n.figli.map(f =>
                            sv('line', {
                                x1: posti.get(n),
                                y1: Y(k) + 32,
                                x2: posti.get(f),
                                y2: Y(k + 1),
                                class: `ramo-indice ${strada.includes(n) && strada.includes(f) ? 'qui' : ''}`
                            })
                        )
                ),
                piano.map(n => {
                    const w = cifre(n) * (n.figli ? 27 : u),
                        x0 = posti.get(n) - w / 2;
                    return sv(
                        'g',
                        { class: `nodo-indice ${strada.includes(n) ? 'qui' : ''}` },
                        sv('rect', { x: x0, y: Y(k), width: w, height: 32, rx: 7 }),
                        n.chiavi.map((c, i) =>
                            sv(
                                'text',
                                {
                                    x: x0 + ((i + 0.5) * w) / cifre(n),
                                    y: Y(k) + 21,
                                    class: `${!n.figli && c === cerca && trovata ? 'trovata' : ''} ${!n.figli && c === nuova ? 'nuova' : ''}`
                                },
                                c
                            )
                        )
                    );
                }),
                k === piani - 1 &&
                    piano.slice(1).map((n, i) => {
                        const p = piano[i];
                        return sv('line', {
                            x1: posti.get(p) + (cifre(p) * u) / 2,
                            y1: Y(k) + 16,
                            x2: posti.get(n) - (cifre(n) * u) / 2,
                            y2: Y(k) + 16,
                            class: 'fila-foglie'
                        });
                    })
            ]),
            alto: Y(piani - 1) + 48,
            bene: trovata,
            frase: !P.i
                ? 'L’indice è vuoto. Vai avanti per inserire le chiavi una alla volta.'
                : trovata
                  ? `La chiave ${cerca} si trova leggendo ${strada.length} nodi, uno per piano: a ogni nodo si sceglie un figlio solo.`
                  : `La chiave ${cerca} non è ancora entrata: la ricerca arriva alla foglia in cui starebbe.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ massimo, cerca } = conf);
            corsaM.scrivi(massimo);
            corsaC.scrivi(ordinate().indexOf(cerca));
            P.nuovi(conf.chiavi.length + 1, conf.passo ?? conf.chiavi.length);
        },
        stato: () => ({ massimo, cerca, piani: albero(conf.chiavi.slice(0, P.i), massimo).livelli().length })
    };
}
