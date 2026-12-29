/** La mappa delle classi: che cosa sta dentro che cosa, un problema per ciascuna, e quali confini nessuno ha ancora
 * dimostrato. */
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Mappa delle classi di complessità';
export const predefiniti = { classe: 'P' };

/** Dalla più grande alla più piccola: `r` è un rettangolo x, y, larghezza, altezza; `o` un ovale cx, cy, rx, ry. */
const CLASSI = [
    {
        id: 'EXP',
        r: [6, 6, 448, 330],
        nome: [24, 28],
        cosa: 'tempo 2 elevato a una potenza di n',
        esempio: 'gli scacchi su una scacchiera grande quanto si vuole',
        noto: 'È certo che P è più piccola di EXP: più tempo permette davvero di risolvere di più.'
    },
    {
        id: 'PSPACE',
        r: [26, 40, 408, 286],
        nome: [62, 62],
        cosa: 'memoria limitata da una potenza di n, tempo libero',
        esempio: 'chi vince un gioco in cui si scelgono valori a turno',
        noto: 'Contiene NP e BQP. Nessuno ha dimostrato che sia più grande di P.'
    },
    {
        id: 'NP',
        o: [168, 190, 122, 112],
        nome: [92, 142],
        cosa: 'una soluzione si controlla in tempo polinomiale',
        esempio: 'soddisfare una formula, scegliere numeri con una certa somma',
        noto: 'Se P fosse uguale a NP, trovare sarebbe facile quanto controllare. Quasi tutti pensano di no, e manca la dimostrazione.'
    },
    {
        id: 'BQP',
        o: [288, 196, 128, 98],
        nome: [382, 150],
        cosa: 'tempo polinomiale con un calcolatore quantistico, sbagliando di rado',
        esempio: 'scomporre un numero in fattori primi',
        noto: 'Sta dentro PSPACE. Si pensa che esca da P, e che non contenga tutto NP.'
    },
    {
        id: 'BPP',
        o: [246, 200, 72, 70],
        nome: [286, 160],
        cosa: 'tempo polinomiale tirando monete, sbagliando di rado',
        esempio: 'controllare se due formule con molte variabili sono lo stesso polinomio',
        noto: 'Molti pensano che sia uguale a P: le monete sarebbero comode, e se ne potrebbe fare a meno.'
    },
    {
        id: 'P',
        o: [232, 208, 48, 50],
        nome: [232, 184],
        cosa: 'tempo limitato da una potenza di n',
        esempio: 'ordinare, trovare il cammino più corto, dire se un numero è primo',
        noto: 'È la classe dei problemi che si considerano trattabili.'
    },
    {
        id: 'L',
        o: [232, 226, 22, 20],
        nome: [232, 231],
        cosa: 'memoria proporzionale al logaritmo di n, oltre ai dati',
        esempio: 'dire se da un punto di un labirinto si arriva a un altro',
        noto: 'Sta dentro P. Nessuno sa se sia più piccola.'
    }
];
const dentro = ({ r, o }, x, y) =>
    r
        ? x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]
        : ((x - o[0]) / o[2]) ** 2 + ((y - o[1]) / o[3]) ** 2 < 1;

export function apri(q) {
    const { conf } = q;
    let scelta = conf.classe;
    return {
        disegna() {
            const c = CLASSI.find(x => x.id === scelta);
            q.conti([
                ['classe', c.id],
                ['che cosa è concesso', c.cosa],
                ['un problema', c.esempio]
            ]);
            return {
                figura: CLASSI.map(({ id, r, o, nome }) => [
                    r
                        ? sv('rect', {
                              x: r[0],
                              y: r[1],
                              width: r[2],
                              height: r[3],
                              rx: 18,
                              class: `classe-mappa ${id === scelta ? 'qui' : ''}`,
                              'data-classe': id
                          })
                        : sv('ellipse', {
                              cx: o[0],
                              cy: o[1],
                              rx: o[2],
                              ry: o[3],
                              class: `classe-mappa ${id === scelta ? 'qui' : ''}`,
                              'data-classe': id
                          }),
                    sv('text', { x: nome[0], y: nome[1], class: `testata ${id === scelta ? 'forte' : ''}` }, id)
                ]),
                alto: 342,
                bene: false,
                frase: c.noto,
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento);
                        return CLASSI.toReversed().find(k => dentro(k, x, y))?.id ?? null;
                    }
                }
            };
        },
        riparti: () => (scelta = conf.classe),
        tocca: id => (scelta = id),
        stato: () => ({ classe: scelta, larga: LARGO })
    };
}
