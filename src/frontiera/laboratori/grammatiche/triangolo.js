/** La tabella triangolare: per ogni tratto della parola, i simboli che lo ricavano. Un tratto si taglia in due pezzi più
 * corti, già risolti. */
import { leggiGrammatica, pezziDi, scriviRegola, triangolo } from '../../teorica.js';
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';
import { campoParola, elencoRegole } from './disegno.js';

export const titolo = 'Algoritmo di Cocke, Younger e Kasami';
export const predefiniti = {
    regole: ['S -> A B | A C | S S', 'C -> S B', 'A -> (', 'B -> )'],
    parola: '(())()',
    passo: undefined
};

export function apri(q) {
    const { conf } = q;
    let G,
        parola,
        pezzi,
        R,
        scelta = null,
        elenco = null,
        ultimo = -1;
    const P = q.passi({ ritmo: 500, nome: 'Tratti esaminati' }),
        casella = campoParola('Parola', conf.parola, v => {
            parola = v;
            calcola();
            q.mostra();
        });
    q.comandi.append(casella.nodo);
    const quante = () => (pezzi.length * (pezzi.length + 1)) / 2,
        /** La casella numero k: prima i tratti lunghi uno, poi due, e così via. */
        casellaDi = k => {
            for (let l = 0; ; l++) {
                const n = pezzi.length - l;
                if (k < n) return [l, k];
                k -= n;
            }
        },
        numeroDi = ([l, i]) => l * pezzi.length - (l * (l - 1)) / 2 + i;
    function calcola() {
        pezzi = pezziDi(G, parola).slice(0, 9);
        R = triangolo(G, pezzi.length ? pezzi : ['?']);
        if (!pezzi.length) pezzi = ['?'];
        scelta = null;
        P.nuovi(quante() + 1, conf.passo ?? quante());
        ultimo = P.i;
    }
    function parti() {
        G = leggiGrammatica(conf.regole);
        ({ parola } = conf);
        casella.campo.value = parola;
        elenco?.nodo.remove();
        elenco = elencoRegole(G, scriviRegola);
        q.aggiungi(elenco.nodo);
        calcola();
    }
    parti();
    const tratto = (i, l) => pezzi.slice(i, i + l + 1).join('');
    function racconta([l, i]) {
        const c = R.T[l][i],
            nomi = c.map(x => x.s).join(', ');
        if (!l) return c.length ? `${pezzi[i]} si ricava da ${nomi}.` : `Nessun simbolo ricava ${pezzi[i]} da solo.`;
        if (!c.length)
            return `${tratto(i, l)}: nessuno dei ${l} modi di tagliarlo in due dà due simboli che stanno insieme in una regola.`;
        const { taglio, a } = c[0].modi[0];
        return `${tratto(i, l)} si ricava da ${nomi}: ${tratto(i, taglio)} viene da ${a[0]}, ${tratto(i + taglio + 1, l - taglio - 1)} da ${a[1]}.`;
    }
    return {
        disegna() {
            if (P.i !== ultimo) scelta = null;
            ultimo = P.i;
            const n = pezzi.length,
                tutte = P.i === quante(),
                c = Math.min(62, (LARGO - 16) / n),
                h = Math.min(42, 270 / n),
                x0 = (LARGO - c * n) / 2,
                X = i => x0 + i * c,
                Y = l => 8 + (n - 1 - l) * h,
                ora = scelta ?? (P.i && !tutte ? casellaDi(P.i - 1) : null),
                modo = ora && R.T[ora[0]][ora[1]][0]?.modi[0],
                fonti = modo
                    ? [
                          [modo.taglio, ora[1]],
                          [ora[0] - modo.taglio - 1, ora[1] + modo.taglio + 1]
                      ].map(String)
                    : [];
            return {
                figura: [
                    R.T.map((riga, l) =>
                        riga.map((v, i) => {
                            const k = String([l, i]),
                                piena = numeroDi([l, i]) < P.i,
                                cima = tutte && !ora && l === n - 1;
                            return sv(
                                'g',
                                {
                                    class: `casella-tab ${piena ? '' : 'vuota'} ${String(ora) === k ? 'ora' : fonti.includes(k) ? 'fonte' : cima && R.accetta ? 'via' : ''}`
                                },
                                sv('rect', { x: X(i) + 1, y: Y(l) + 1, width: c - 2, height: h - 2, rx: 4 }),
                                piena &&
                                    sv(
                                        'text',
                                        { x: X(i) + c / 2, y: Y(l) + h / 2 + 5 },
                                        v.map(x => x.s).join(' ') || '·'
                                    )
                            );
                        })
                    ),
                    pezzi.map((t, i) => sv('text', { x: X(i) + c / 2, y: 8 + n * h + 20, class: 'testata' }, t))
                ],
                alto: 8 + n * h + 32,
                bene: tutte && !ora && R.accetta,
                frase: ora
                    ? racconta(ora)
                    : tutte
                      ? R.accetta
                          ? `In cima c’è ${G.inizio}: tutta la parola si ricava, ed è del linguaggio. Tocca una casella per vedere come.`
                          : `In cima manca ${G.inizio}: la parola è fuori dal linguaggio.`
                      : 'La riga in basso guarda un pezzo alla volta, quelle sopra tratti sempre più lunghi.',
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            l = n - 1 - Math.floor((y - 8) / h),
                            i = Math.floor((x - x0) / c);
                        return l >= 0 && i >= 0 && l < n && i < n - l && numeroDi([l, i]) < P.i ? [l, i] : null;
                    }
                }
            };
        },
        riparti: parti,
        tocca: k => (scelta = String(scelta) === String(k) ? null : k),
        stato: () => ({ parola: pezzi.join(''), accetta: R.accetta, passo: P.i, scelta })
    };
}
