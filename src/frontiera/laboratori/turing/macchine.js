/** Le macchine pronte del laboratorio di Turing (3.2.0), i castori operosi e il testo che descrive una macchina (3.11.0): una
 * regola per riga, `stato letto : scritto mossa stato`, con `>` per destra, `<` per sinistra e `=` per restare ferma. */
import { macchina, VUOTO } from '../../automi.js';

const FRECCE = { '>': 1, '<': -1, '=': 0 };
/** Una macchina che parte da un nastro vuoto e scrive il più possibile prima di fermarsi: due regole per stato, per casella
 * vuota e per 1. */
function castoro(nome, regole) {
    const delta = {};
    regole.forEach((r, k) => {
        delta[`${'ABCDE'[k >> 1]},${k % 2 ? '1' : VUOTO}`] = [r[2], r[0], FRECCE[r[1]]];
    });
    return {
        nome,
        alfabeto: '1',
        parola: '',
        spiega: 'Parte dal nastro vuoto. Fra le macchine con lo stesso numero di stati che prima o poi si fermano, nessuna lavora più a lungo.',
        m: { iniziale: 'A', accetta: 'H', delta }
    };
}
const righe = (stato, l) => Object.fromEntries(l.map(([a, q, b, m]) => [`${stato},${a}`, [q, b, m]]));
export const MACCHINE = {
    incremento: {
        nome: 'Aggiungi 1 a un numero binario',
        alfabeto: '01',
        parola: '1011',
        spiega: 'La testina va in fondo a destra, poi torna indietro: ogni 1 diventa 0 e riporta, il primo 0 diventa 1.',
        m: {
            iniziale: 'scorri',
            accetta: 'fine',
            delta: {
                ...righe('scorri', [
                    ['0', 'scorri', '0', 1],
                    ['1', 'scorri', '1', 1],
                    ['_', 'riporto', '_', -1]
                ]),
                ...righe('riporto', [
                    ['1', 'riporto', '0', -1],
                    ['0', 'fine', '1', 0],
                    ['_', 'fine', '1', 0]
                ])
            }
        }
    },
    palindromi: {
        nome: 'Riconosci i palindromi',
        alfabeto: 'ab',
        parola: 'abba',
        spiega: 'La macchina cancella il primo simbolo, lo ricorda nello stato e controlla che l’ultimo sia uguale; poi ricomincia.',
        m: {
            iniziale: 'inizio',
            accetta: 'sì',
            rifiuta: 'no',
            delta: {
                ...righe('inizio', [
                    ['a', 'ho a', '_', 1],
                    ['b', 'ho b', '_', 1],
                    ['_', 'sì', '_', 0]
                ]),
                ...righe('ho a', [
                    ['a', 'ho a', 'a', 1],
                    ['b', 'ho a', 'b', 1],
                    ['_', 'cerca a', '_', -1]
                ]),
                ...righe('ho b', [
                    ['a', 'ho b', 'a', 1],
                    ['b', 'ho b', 'b', 1],
                    ['_', 'cerca b', '_', -1]
                ]),
                ...righe('cerca a', [
                    ['a', 'torna', '_', -1],
                    ['b', 'no', 'b', 0],
                    ['_', 'sì', '_', 0]
                ]),
                ...righe('cerca b', [
                    ['b', 'torna', '_', -1],
                    ['a', 'no', 'a', 0],
                    ['_', 'sì', '_', 0]
                ]),
                ...righe('torna', [
                    ['a', 'torna', 'a', -1],
                    ['b', 'torna', 'b', -1],
                    ['_', 'inizio', '_', 1]
                ])
            }
        }
    },
    uguali: {
        nome: 'Tante a quante b, prima le a',
        alfabeto: 'ab',
        parola: 'aabb',
        spiega: 'A ogni giro si segnano una a con X e una b con Y; la parola è buona se finiscono insieme. Un automa finito qui fallisce, perché dovrebbe contare.',
        m: {
            iniziale: 'segna a',
            accetta: 'sì',
            rifiuta: 'no',
            delta: {
                ...righe('segna a', [
                    ['a', 'segna b', 'X', 1],
                    ['Y', 'controlla', 'Y', 1],
                    ['b', 'no', 'b', 0],
                    ['_', 'sì', '_', 0]
                ]),
                ...righe('segna b', [
                    ['a', 'segna b', 'a', 1],
                    ['Y', 'segna b', 'Y', 1],
                    ['b', 'torna', 'Y', -1],
                    ['_', 'no', '_', 0]
                ]),
                ...righe('torna', [
                    ['a', 'torna', 'a', -1],
                    ['Y', 'torna', 'Y', -1],
                    ['X', 'segna a', 'X', 1]
                ]),
                ...righe('controlla', [
                    ['Y', 'controlla', 'Y', 1],
                    ['b', 'no', 'b', 0],
                    ['_', 'sì', '_', 0]
                ])
            }
        }
    },
    somma: {
        nome: 'Somma due numeri fatti di trattini',
        alfabeto: '1+',
        parola: '111+11',
        spiega: 'Il segno + diventa un trattino, e in cambio se ne cancella uno in fondo: restano tanti trattini quanti la somma.',
        m: {
            iniziale: 'cerca +',
            accetta: 'fine',
            delta: {
                ...righe('cerca +', [
                    ['1', 'cerca +', '1', 1],
                    ['+', 'al fondo', '1', 1]
                ]),
                ...righe('al fondo', [
                    ['1', 'al fondo', '1', 1],
                    ['_', 'togli', '_', -1]
                ]),
                ...righe('togli', [['1', 'fine', '_', 0]])
            }
        }
    },
    castoro2: castoro('Castoro a due stati', ['1>B', '1<B', '1<A', '1>H']),
    castoro3: castoro('Castoro a tre stati', ['1>B', '1>H', '1<B', '_>C', '1<C', '1<A']),
    castoro4: castoro('Castoro a quattro stati', ['1>B', '1<B', '1<A', '_<C', '1>H', '1<D', '1>D', '_>A'])
};

const MOSSA = { 1: '>', '-1': '<', 0: '=' };
/** La macchina come testo, una regola per riga. */
export const scriviMacchina = M =>
    Object.entries(M.delta)
        .map(([k, [q, b, m]]) => {
            const i = k.lastIndexOf(',');
            return `${k.slice(0, i)} ${k.slice(i + 1)} : ${b} ${MOSSA[m]} ${q}`;
        })
        .join('\n');
/** Legge una macchina scritta come testo. Parte dallo stato della prima riga; uno stato senza regole la ferma, e se si chiama
 * `no` la parola è rifiutata. */
export function leggiMacchina(testo) {
    const delta = {},
        arrivi = [];
    let iniziale = null;
    for (const [n, riga] of testo.split('\n').entries()) {
        if (!riga.trim()) continue;
        const m = /^\s*(\S.*?)\s+(\S)\s*:\s*(\S)\s*([<>=])\s*(\S.*?)\s*$/u.exec(riga);
        if (!m) throw new Error(`riga ${n + 1}: serve la forma A _ : 1 > B`);
        const [, stato, letto, scritto, freccia, arrivo] = m,
            k = `${stato},${letto}`;
        if (k in delta) throw new Error(`riga ${n + 1}: ${stato} ha già una regola per ${letto}`);
        delta[k] = [arrivo, scritto, FRECCE[freccia]];
        iniziale ??= stato;
        arrivi.push(arrivo);
    }
    if (!iniziale) throw new Error('serve almeno una regola');
    const conRegole = new Set(Object.keys(delta).map(k => k.slice(0, k.lastIndexOf(',')))),
        ferme = [...new Set(arrivi)].filter(q => !conRegole.has(q));
    return macchina({
        iniziale,
        accetta: ferme.find(q => q !== 'no') ?? 'fine',
        rifiuta: ferme.includes('no') ? 'no' : null,
        delta
    });
}
/** I simboli che una macchina sa leggere, senza la casella vuota. */
export const alfabetoDi = M =>
    [...new Set(Object.keys(M.delta).map(k => k.slice(k.lastIndexOf(',') + 1)))].filter(x => x !== VUOTO).join('');
