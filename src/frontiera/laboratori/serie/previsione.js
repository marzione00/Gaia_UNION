/** Un metodo di previsione messo alla prova sul passato: ogni valore si prevede con i soli dati precedenti, e l'errore medio
 * si confronta con quello di chi ripete l'ultimo valore. */
import { numero } from '../../calcolo.js';
import { mettiAllaProva, METODI } from '../../statistica.js';
import { scelta } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi, finestraDi, percento } from '../punti.js';

export const titolo = 'Serie: prevedere il prossimo valore';
export const predefiniti = {
    valori: [12, 15, 21, 18, 14, 17, 24, 20, 15, 20, 26, 22, 18, 21, 29, 24],
    periodo: 4,
    inizio: 8,
    metodo: 'ultimo',
    alfa: 0.3,
    passi: 4
};

const NOMI = [
    ['ultimo', 'ripetere l’ultimo valore'],
    ['stesso', 'ripetere lo stesso posto del ciclo'],
    ['media', 'la media di tutto il passato'],
    ['liscio', 'lisciamento esponenziale'],
    ['stagioni', 'livello, pendenza e stagione']
];

export function apri(q) {
    const { conf } = q;
    let { metodo, alfa } = conf;
    const c = q.corsa('peso dell’ultimo errore α', alfa, {
            min: 0.05,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (alfa = v)
        }),
        campo = scelta('Metodo', NOMI, metodo, v => {
            metodo = v;
            q.mostra();
        });
    q.comandi.append(campo);
    const opzioni = () => ({ alfa, periodo: conf.periodo }),
        prova = m => mettiAllaProva(m, conf.valori, conf.inizio, opzioni());
    return {
        disegna() {
            const y = conf.valori,
                E = prova(metodo),
                base = prova('ultimo').errore,
                futuro = METODI[metodo](y, conf.passi, opzioni()),
                n = y.length,
                P = new Piano([0, n - 1 + conf.passi], finestraDi([...y, ...futuro, ...E.previsti], 0.08), {
                    alto: 12,
                    basso: 280,
                    sinistra: 40,
                    destra: 448
                }),
                usaAlfa = metodo === 'liscio' || metodo === 'stagioni';
            c.nodo.hidden = !usaAlfa;
            q.conti([
                ['errore assoluto medio', numero(E.errore, 3)],
                ['ripetendo l’ultimo valore', numero(base, 3)],
                ['rapporto fra i due', numero(E.errore / base, 2)],
                [
                    `prossimi ${conf.passi} valori`,
                    futuro
                        .slice(0, 4)
                        .map(v => numero(v, 1))
                        .join('; ')
                ]
            ]);
            return {
                figura: [
                    ...altezze(P),
                    P.rettangolo(n - 1, n - 1 + conf.passi, P.y0, P.y1, 'fascia-futuro'),
                    P.linea([conf.inizio, P.y0], [conf.inizio, P.y1], 'guida'),
                    P.spezzata(
                        y.map((v, i) => [i, v]),
                        'corsa'
                    ),
                    P.spezzata(
                        E.previsti.map((v, k) => [conf.inizio + k, v]),
                        'curva pallida'
                    ),
                    P.spezzata([[n - 1, y.at(-1)], ...futuro.map((v, k) => [n + k, v])], 'futuro'),
                    ...assi(P)
                ],
                alto: 302,
                bene: E.errore < base * 0.95,
                frase:
                    metodo === 'ultimo'
                        ? `Ripetere l’ultimo valore sbaglia in media di ${numero(E.errore, 2)}: ogni altro metodo va confrontato con questo.`
                        : E.errore < base
                          ? `Questo metodo sbaglia il ${percento(1 - E.errore / base, 0)} in meno di chi ripete l’ultimo valore.`
                          : `Questo metodo sbaglia più di chi ripete l’ultimo valore: ${numero(E.errore, 2)} contro ${numero(base, 2)}.`
            };
        },
        riparti() {
            ({ metodo, alfa } = conf);
            c.scrivi(alfa);
            campo.querySelector('select').value = metodo;
        },
        stato: () => ({
            metodo,
            alfa,
            errore: prova(metodo).errore,
            base: prova('ultimo').errore,
            futuro: METODI[metodo](conf.valori, conf.passi, opzioni())
        })
    };
}
