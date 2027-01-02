/** Sviluppare: si parte da un simbolo solo e si applica una regola alla volta, fino a una fila di simboli finali. */
import { leggiGrammatica, NULLA, scriviRegola } from '../../teorica.js';
import { el, pulsante } from '../comune.js';
import { toccato } from '../piano.js';
import { disegnaAlbero } from './disegno.js';

export const titolo = 'Derivazione di una parola';
export const predefiniti = { regole: ['S -> ( S ) S | ε'], meta: '(())()' };

export function apri(q) {
    const { conf } = q;
    let G, radice, storia, scelto;
    const riquadro = q.aggiungi(el('div', { class: 'lab-bottoni' })),
        comandi = el(
            'div',
            { class: 'lab-riga' },
            pulsante('Indietro', () => {
                if (!storia.length) return;
                const n = storia.pop();
                delete n.figli;
                scelto = n;
                q.mostra();
            }),
            pulsante('Ricomincia', () => {
                parti();
                q.mostra();
            })
        );
    q.aggiungi(comandi);
    q.aggiungi(
        el('p', { class: 'lab-spiega' }, 'Il simbolo acceso è quello da sviluppare: toccane un altro per cambiarlo.')
    );
    const aperti = (n = radice) => (n.figli ? n.figli.flatMap(f => aperti(f)) : n.aperto ? [n] : []),
        foglie = (n = radice) => (n.figli ? n.figli.flatMap(f => foglie(f)) : [n.s]);
    function parti() {
        G = leggiGrammatica(conf.regole);
        radice = { s: G.inizio, aperto: true };
        storia = [];
        scelto = radice;
    }
    function applica(regola) {
        const n = scelto;
        n.figli = regola.a.map(s => ({ s, aperto: G.variabili.includes(s) }));
        storia.push(n);
        scelto = n.figli.find(f => f.aperto) ?? aperti()[0] ?? null;
        q.mostra();
    }
    parti();
    return {
        disegna() {
            const fila = foglie(),
                finita = !aperti().length,
                scritta = fila.join('') || NULLA,
                arrivata = finita && conf.meta !== null && fila.join('') === conf.meta.replaceAll(' ', ''),
                A = disegnaAlbero(radice, { classe: n => (n === scelto ? 'nuovo' : '') });
            riquadro.replaceChildren(
                ...(scelto
                    ? G.regole
                          .filter(r => r.da === scelto.s)
                          .map(r => pulsante(scriviRegola(r), () => applica(r), { disabled: storia.length >= 40 }))
                    : [])
            );
            q.conti([
                ['fila', fila.join(' ') || NULLA],
                ['regole usate', String(storia.length)],
                ...(conf.meta === null ? [] : [['parola da ottenere', conf.meta || NULLA]])
            ]);
            return {
                figura: A.figura,
                alto: Math.max(120, A.alto),
                bene: arrivata,
                frase: arrivata
                    ? `Fatto: ${scritta} appartiene al linguaggio, e l’albero dice perché.`
                    : finita
                      ? `La parola è ${scritta}. ${conf.meta === null ? 'Ricomincia e ottienine un’altra.' : 'È del linguaggio, però serviva un’altra: torna indietro.'}`
                      : `Il simbolo ${scelto.s} si può sviluppare in ${G.regole.filter(r => r.da === scelto.s).length} modi.`,
                toccato: {
                    valori: (svg, evento) => {
                        const n = A.vicino(...toccato(svg, evento));
                        return n?.aperto && !n.figli ? n : null;
                    }
                }
            };
        },
        riparti: parti,
        tocca: n => (scelto = n),
        stato: () => ({ fila: foglie().join(''), passi: storia.length, finita: !aperti().length })
    };
}
