/** Laboratorio «Macchina di Turing» (3.2.0): il nastro, la testina, la tabella delle regole e l'esecuzione a passi. */
import { macchina, esegui, scritto, VUOTO } from '../automi.js';
import { el, scelta, cornice, passi } from './comune.js';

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
    }
};
const MASSIMO = 600;
export function crea(radice, { macchina: quale = 'incremento', parola = null, scelte = Object.keys(MACCHINE) } = {}) {
    const L = cornice(radice, 'Macchina di Turing: il nastro e le regole', 'lab-turing');
    let id = quale,
        M = macchina(MACCHINE[id].m),
        p = parola ?? MACCHINE[id].parola,
        T;
    const nastro = el('div', { class: 'lab-nastro largo' }),
        nota = el('p', { class: 'lab-esito' }),
        regole = el('div', { class: 'lab-tabella' }),
        spiega = el('p', { class: 'lab-spiega' }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' });
    const campo = el('input', {
            type: 'text',
            value: p,
            maxlength: 16,
            spellcheck: 'false',
            autocapitalize: 'none',
            autocomplete: 'off',
            oninput: () => {
                p = campo.value.trim();
                lancia();
            }
        }),
        comandi = passi(mostra, { ritmo: 600, nome: 'Esecuzione della macchina' });
    const mossa = m => (m > 0 ? 'destra' : m < 0 ? 'sinistra' : 'ferma'),
        segno = s => (s === VUOTO ? '␣' : s);
    function lancia() {
        const fuori = [...p].find(x => !MACCHINE[id].alfabeto.includes(x));
        avviso.textContent = fuori ? `Questa macchina legge soltanto ${[...MACCHINE[id].alfabeto].join(' e ')}.` : '';
        T = esegui(M, fuori ? [...p].filter(x => MACCHINE[id].alfabeto.includes(x)).join('') : p, MASSIMO);
        comandi.nuovi(T.passi.length);
    }
    function tabella() {
        regole.replaceChildren(
            el(
                'table',
                {},
                el(
                    'thead',
                    {},
                    el(
                        'tr',
                        {},
                        ['Stato', 'Legge', 'Scrive', 'Si sposta', 'Nuovo stato'].map(t => el('th', { scope: 'col' }, t))
                    )
                ),
                el(
                    'tbody',
                    {},
                    Object.entries(M.delta).map(([k, [q, b, m]]) => {
                        const i = k.lastIndexOf(',');
                        return el(
                            'tr',
                            { 'data-regola': k },
                            el('td', {}, k.slice(0, i)),
                            el('td', {}, segno(k.slice(i + 1))),
                            el('td', {}, segno(b)),
                            el('td', {}, mossa(m)),
                            el('td', {}, q)
                        );
                    })
                )
            )
        );
        spiega.textContent = MACCHINE[id].spiega;
    }
    function mostra(i) {
        const m = T.passi[i],
            fine = i === T.passi.length - 1,
            da = Math.min(m.da, m.testa - 1) - 1,
            a = Math.max(m.da + m.celle.length - 1, m.testa + 1) + 1;
        nastro.replaceChildren(
            ...Array.from({ length: a - da + 1 }, (_, k) => {
                const x = da + k,
                    s = m.celle[x - m.da] ?? VUOTO;
                return el('span', { class: (x === m.testa ? 'qui' : '') + (s === VUOTO ? ' vuota' : '') }, segno(s));
            })
        );
        const q = nastro.querySelector('.qui');
        if (q && nastro.scrollWidth > nastro.clientWidth) nastro.scrollLeft = q.offsetLeft - nastro.clientWidth / 2;
        // La regola in evidenza è quella che si sta per applicare.
        const prossima = T.passi[i + 1]?.regola;
        regole
            .querySelectorAll('tr[data-regola]')
            .forEach(r => r.classList.toggle('qui', r.dataset.regola === prossima));
        const r = prossima ? M.delta[prossima] : null,
            letto = segno(m.celle[m.testa - m.da] ?? VUOTO);
        let t = r
            ? `Stato ${m.stato}, legge ${letto}: scrive ${segno(r[1])}, ${r[2] ? `si sposta a ${mossa(r[2])}` : 'resta ferma'} e ${r[0] === m.stato ? 'resta in questo stato' : 'passa allo stato ' + r[0]}.`
            : `Stato ${m.stato}.`;
        if (fine)
            t =
                T.esito === 'continua'
                    ? `Dopo ${MASSIMO} passi la macchina lavora ancora.`
                    : T.esito === 'accetta'
                      ? id === 'incremento'
                          ? `Finito in ${T.passi.length - 1} passi. Sul nastro c’è ${scritto(m)}.`
                          : `Accettata in ${T.passi.length - 1} passi.`
                      : `Rifiutata in ${T.passi.length - 1} passi, nello stato ${m.stato}.`;
        nota.className = 'lab-esito' + (fine ? (T.esito === 'accetta' ? ' si' : ' no') : '');
        nota.textContent = t;
        L.di(t);
    }
    if (scelte.length > 1)
        L.comandi.append(
            scelta(
                'Macchina',
                scelte.map(k => [k, MACCHINE[k].nome]),
                id,
                k => {
                    id = k;
                    M = macchina(MACCHINE[k].m);
                    p = campo.value = MACCHINE[k].parola;
                    tabella();
                    lancia();
                }
            )
        );
    L.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'Parola'), campo));
    L.corpo.append(
        el('div', { class: 'lab-largo' }, nastro, avviso, spiega),
        el('details', { class: 'lab-altro lab-largo', open: true }, el('summary', {}, 'Le regole'), regole)
    );
    L.guida.append(nota, comandi.nodo);
    tabella();
    lancia();
    return {
        chiudi() {
            comandi.ferma();
            L.chiudi();
        },
        stato: () => ({ id, esito: T.esito, passi: T.passi.length }),
        vai: comandi.vai
    };
}
