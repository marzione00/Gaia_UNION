/** Quanto costa simulare una catena di spin: la memoria di un calcolatore ordinario che scrive tutte le ampiezze, e le porte di
 * uno quantistico che segue la formula di Trotter. */
import { numero } from '../../calcolo.js';
import { costoTrotter, memoriaStato } from '../../quantistica.js';
import { PER_POTENZE, sv } from '../comune.js';
import { aDieci, quanto } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Costo classico e quantistico di una simulazione';
export const predefiniti = { qubit: 40, tempo: 10, errore: 0.01, guasto: 0.001 };
const [DA, A] = [10, 100],
    UNITA = [
        [1e24, 'yottabyte'],
        [1e21, 'zettabyte'],
        [1e18, 'exabyte'],
        [1e15, 'petabyte'],
        [1e12, 'terabyte'],
        [1e9, 'gigabyte'],
        [1e6, 'megabyte'],
        [1e3, 'kilobyte']
    ];
/** Una quantità di memoria con la sua unità: 17 592 186 044 416 byte diventano «17,6 terabyte». */
export function scriviMemoria(b) {
    const [u, nome] = UNITA.find(([v]) => b >= v) ?? [1, 'byte'];
    return `${numero(b / u, b / u >= 100 ? 0 : 1)} ${nome}`;
}

export function apri(q) {
    const { conf } = q;
    let { qubit, tempo, errore, guasto } = conf;
    const H = { J: 1, h: 1 },
        costo = n => costoTrotter(n, H, tempo, errore),
        cn = q.corsa('spin da simulare', qubit, { min: DA, max: A, passo: 2, al: v => (qubit = v) }),
        ct = q.corsa('durata, in unità di 1/J', tempo, { min: 1, max: 100, al: v => (tempo = v) }),
        ce = q.corsa('errore ammesso', errore, {
            min: -4,
            max: -1,
            passo: 0.5,
            ...PER_POTENZE,
            scritto: v => numero(v, 4),
            al: v => (errore = v)
        }),
        cg = q.corsa('errore di una porta a due qubit', guasto, {
            min: -10,
            max: -2,
            passo: 0.5,
            ...PER_POTENZE,
            scritto: v => (v < 1e-5 ? aDieci(Math.log10(v), 1) : numero(v, 5)),
            al: v => (guasto = v)
        });
    return {
        disegna() {
            const { passi, porte } = costo(qubit),
                riesce = Math.exp(porte * Math.log1p(-guasto)),
                M = new Piano([DA, A], [0, 32], { alto: 40, basso: 134, sinistra: 58, destra: 440 }),
                G = new Piano([DA, A], [2, 8], { alto: 182, basso: 262, sinistra: 58, destra: 440 }),
                ns = Array.from({ length: (A - DA) / 2 + 1 }, (_, k) => DA + 2 * k);
            q.conti([
                ['memoria per tutte le ampiezze', scriviMemoria(memoriaStato(qubit))],
                ['passi della formula del secondo ordine', quanto(passi)],
                ['porte a due qubit', quanto(porte)],
                ['esecuzioni senza guasti', riesce < 0.001 ? 'meno di una su mille' : percento(riesce)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'byte di memoria, in potenze di dieci'),
                    ...quote(M, [0, 12, 24], aDieci),
                    M.spezzata(
                        ns.map(n => [n, Math.log10(memoriaStato(n))]),
                        'spezzata due'
                    ),
                    // la memoria delle macchine più grandi, una decina di petabyte
                    M.orizzontale(16, 'limite-q vera'),
                    sv('text', { x: 440, y: M.Y(16) - 6, class: 'tacca destra' }, 'il più grande calcolatore'),
                    pallino({ x: M.X(qubit), y: M.Y(Math.log10(memoriaStato(qubit))), r: 5 }, 'due'),
                    sv('text', { x: 14, y: 168, class: 'tacca sinistra' }, 'porte a due qubit, in potenze di dieci'),
                    ...quote(G, [2, 4, 6, 8], aDieci),
                    G.spezzata(
                        ns.map(n => [n, Math.min(8.4, Math.log10(costo(n).porte))]),
                        'spezzata uno'
                    ),
                    pallino({ x: G.X(qubit), y: G.Y(Math.min(8.4, Math.log10(porte))), r: 5 }, 'uno'),
                    ...assi(G, { segni: [20, 40, 60, 80, 100] })
                ],
                alto: 290,
                bene: riesce > 0.5 && memoriaStato(qubit) > 1e16,
                frase:
                    memoriaStato(qubit) < 1e16
                        ? 'Un calcolatore ordinario può ancora scrivere tutte le ampiezze: la macchina quantistica serve come controllo.'
                        : riesce > 0.5
                          ? 'Le ampiezze superano ogni memoria, e le porte reggono: è la zona in cui la simulazione quantistica conviene.'
                          : 'Le ampiezze superano ogni memoria, ma le porte sono troppe per questo errore: servono qubit corretti.'
            };
        },
        riparti() {
            ({ qubit, tempo, errore, guasto } = conf);
            cn.scrivi(qubit);
            ct.scrivi(tempo);
            ce.scrivi(errore);
            cg.scrivi(guasto);
        },
        stato: () => ({ qubit, tempo, errore, guasto, ...costo(qubit) })
    };
}
