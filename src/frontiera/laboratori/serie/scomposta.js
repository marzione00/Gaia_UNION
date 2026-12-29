/** Una serie divisa in tre: la tendenza, che viene da una media mobile, il ciclo che si ripete, il resto. */
import { numero } from '../../calcolo.js';
import { deviazione, scomponi } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi, finestraDi } from '../punti.js';

export const titolo = 'Scomposizione: tendenza, stagione, resto';
export const predefiniti = {
    valori: [12, 15, 21, 18, 14, 17, 24, 20, 15, 20, 26, 22, 18, 21, 29, 24],
    periodo: 4,
    massimo: 14,
    unita: ''
};

export function apri(q) {
    const { conf } = q;
    let periodo = conf.periodo;
    const c = q.corsa('lunghezza del ciclo', periodo, { min: 2, max: conf.massimo, al: v => (periodo = v) }),
        resti = p => scomponi(conf.valori, p).resto.filter(v => v !== null);
    return {
        disegna() {
            const y = conf.valori,
                D = scomponi(y, periodo),
                dentro = D.resto.filter(v => v !== null),
                ampio = Math.max(...D.ciclo) - Math.min(...D.ciclo),
                fascia = (v, alto, basso) =>
                    new Piano([0, y.length - 1], finestraDi(v, 0.1), { alto, basso, sinistra: 46, destra: 448 }),
                P = fascia(y, 22, 150),
                lato = Math.max(...D.ciclo.map(Math.abs), ...dentro.map(Math.abs)),
                S = fascia([-lato, lato], 176, 224),
                R = fascia([-lato, lato], 250, 298),
                via = (Q, v, classe) =>
                    Q.spezzata(
                        v.flatMap((x, i) => (x === null ? [] : [[i, x]])),
                        classe
                    ),
                nome = (alto, testo) => sv('text', { x: 46, y: alto - 7, class: 'tacca sinistra' }, testo),
                migliore = conf.periodo === periodo;
            q.conti([
                ['ampiezza del ciclo', numero(ampio, 2)],
                ['deviazione del resto', numero(deviazione(dentro), 2)],
                ['deviazione dei dati', numero(deviazione(y), 2)]
            ]);
            return {
                figura: [
                    nome(22, 'dati e tendenza'),
                    ...altezze(P, 4),
                    via(P, y, 'corsa'),
                    via(P, D.tendenza, 'curva'),
                    nome(176, 'ciclo che si ripete'),
                    S.orizzontale(0, 'asse'),
                    via(S, D.stagione, 'corsa terza'),
                    nome(250, 'resto'),
                    R.orizzontale(0, 'asse'),
                    via(R, D.resto, 'corsa quinta'),
                    ...assi(R)
                ],
                alto: 320,
                bene: migliore,
                frase: `Con un ciclo di ${periodo} il resto ha deviazione ${numero(deviazione(dentro), 2)}. Il ciclo giusto lascia un resto piccolo e senza disegni riconoscibili.`
            };
        },
        riparti() {
            periodo = conf.periodo;
            c.scrivi(periodo);
        },
        stato: () => ({ periodo, resto: deviazione(resti(periodo)), ciclo: scomponi(conf.valori, periodo).ciclo })
    };
}
