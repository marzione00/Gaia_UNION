/** L'area sotto una curva come somma di strisce, con quattro regole e l'errore che si riduce. */
import { integrale, somma, strisce } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { scelta } from '../comune.js';
import { altezza, Piano } from '../piano.js';

export const titolo = 'Integrale definito: somme di rettangoli';
export const predefiniti = { f: 'x^2', x: [0, 1], n: 4, regola: 'sinistra' };

const QUANTE = [1, 2, 4, 6, 8, 12, 16, 32, 64, 128],
    REGOLE = [
        ['sinistra', 'altezza a sinistra'],
        ['destra', 'altezza a destra'],
        ['centro', 'altezza al centro'],
        ['trapezi', 'strisce a trapezio']
    ],
    ZERO = 1e-9;

/** Quanto aiuta raddoppiare le strisce. */
function confronto(errore, doppio) {
    if (Math.abs(doppio) < ZERO) return 'Raddoppiando le strisce l’errore sparisce.';
    if (Math.abs(errore) < ZERO) return 'L’errore è zero.';
    return `Raddoppiando le strisce l’errore si divide per ${numero(errore / doppio, 1)}.`;
}

export function apri(q) {
    const { conf } = q;
    let quante = conf.n,
        regola = conf.regola;
    const numeri = q.corsa('numero di strisce', quante, {
        min: 0,
        max: QUANTE.length - 1,
        da: k => QUANTE[k],
        a: n => Math.max(0, QUANTE.indexOf(n)),
        al: v => (quante = v)
    });
    q.comandi.append(
        scelta('Regola', REGOLE, regola, v => {
            regola = v;
            q.mostra();
        })
    );
    const esatta = () => conf.esatta ?? integrale(q.f, ...conf.x),
        stima = n => somma(strisce(q.f, ...conf.x, n, regola));

    function piano() {
        const bordo = (conf.x[1] - conf.x[0]) * 0.06,
            [basso, alto] = altezza(q.f, ...conf.x);
        return new Piano([conf.x[0] - bordo, conf.x[1] + bordo], conf.y || [Math.min(0, basso), Math.max(0, alto)]);
    }

    function disegna() {
        const P = piano(),
            elenco = strisce(q.f, ...conf.x, quante, regola),
            trovata = somma(elenco),
            vera = esatta(),
            errore = trovata - vera,
            doppio = stima(quante * 2) - vera,
            striscia = ({ x, h, y: [sinistra, destra], area }) =>
                P.spezzata(
                    [
                        [x, 0],
                        [x, sinistra],
                        [x + h, destra],
                        [x + h, 0]
                    ],
                    'striscia' + (area < 0 ? ' sotto-zero' : ''),
                    { chiusa: true }
                );
        q.conti([
            ['somma delle strisce', numero(trovata, 5)],
            ['area esatta', numero(vera, 5)],
            ['errore della somma', numero(errore, 5)],
            ['errore con il doppio delle strisce', numero(doppio, 5)]
        ]);
        return {
            figura: [
                P.assi(),
                P.dentro(...elenco.map(striscia), P.curva(q.f, 'curva', { a: conf.x[0], b: conf.x[1], passi: 600 }))
            ],
            bene: Math.abs(errore) < 1e-3 * Math.max(1, Math.abs(vera)),
            frase: `Con ${quante === 1 ? 'una striscia' : `${quante} strisce`} la somma è ${numero(trovata, 4)} e l’area ${numero(vera, 4)}. ${confronto(errore, doppio)}`
        };
    }

    return {
        disegna,
        riparti() {
            quante = conf.n;
            numeri.scrivi(quante);
        },
        stato: () => ({ n: quante, regola, stima: stima(quante), esatta: esatta() })
    };
}
