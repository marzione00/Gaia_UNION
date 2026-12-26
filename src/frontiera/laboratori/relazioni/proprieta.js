/** Una relazione fra gli elementi di un solo insieme: riflessiva, simmetrica, transitiva, e che cosa manca per esserlo. */
import { chiusura, classi, diEquivalenza, diOrdine, inFila, proprieta } from '../../discreta.js';
import { el, freccia, pulsante, sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { caselle } from './caselle.js';

export const titolo = 'Le proprietà di una relazione';
export const predefiniti = { righe: ['1100', '0110', '0010', '0001'], nomi: ['a', 'b', 'c', 'd'] };

const CENTRO = [LARGO / 2, 158],
    RAGGIO = 104,
    NODO = 19,
    NOMI = {
        riflessiva: 'riflessiva',
        simmetrica: 'simmetrica',
        antisimmetrica: 'antisimmetrica',
        transitiva: 'transitiva'
    },
    /** Le tre proprietà di un'equivalenza: tutte tranne l'antisimmetria, che sta al terzo posto. */
    STRADA = Object.keys(NOMI).filter((_, k) => k !== 2);

export function apri(q) {
    const C = caselle(() => q.mostra());
    C.leggi(q.conf);
    const chiudi = quale => () => {
        C.R = chiusura(C.R, { [quale]: true });
        q.mostra();
    };
    q.aggiungi(C.nodo);
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            el('span', { class: 'lab-nome' }, 'Aggiungi ciò che manca per renderla'),
            STRADA.map(k => pulsante(NOMI[k], chiudi(k)))
        )
    );

    /** I nodi su un cerchio; se la relazione divide in classi, ogni classe ha il suo colore. */
    function grafo(R, risalto, gruppi) {
        const n = R.length,
            posto = k => {
                const t = -Math.PI / 2 + (2 * Math.PI * k) / n;
                return [CENTRO[0] + RAGGIO * 1.35 * Math.cos(t), CENTRO[1] + RAGGIO * Math.sin(t), t];
            },
            viva = (a, b) => risalto.some(([p, r]) => p === a && r === b),
            tratti = [];
        const segmento = (a, b, classe) => {
            const [xa, ya, t] = posto(a);
            if (a === b) {
                const [cx, cy] = [xa + 25 * Math.cos(t), ya + 25 * Math.sin(t)];
                return sv('circle', { cx, cy, r: 13, class: 'cappio ' + classe });
            }
            const [xb, yb] = posto(b),
                d = Math.hypot(xb - xa, yb - ya),
                // le due frecce di una coppia simmetrica corrono affiancate
                scarto = R[b][a] ? 4 : 0,
                [ux, uy] = [(xb - xa) / d, (yb - ya) / d],
                p = (x, y, l) => [x + ux * l - uy * scarto, y + uy * l + ux * scarto];
            return freccia(...p(xa, ya, NODO), ...p(xb, yb, -NODO), { classe: 'legame ' + classe, testa: 10 });
        };
        for (let a = 0; a < n; a++)
            for (let b = 0; b < n; b++) {
                if (R[a][b]) tratti.push(segmento(a, b, viva(a, b) ? 'vivo' : ''));
                else if (viva(a, b)) tratti.push(segmento(a, b, 'manca'));
            }
        return [
            ...tratti,
            ...R.map((_, k) => {
                const [x, y] = posto(k),
                    classe = gruppi ? gruppi.findIndex(g => g.includes(k)) % 6 : 0;
                return sv(
                    'g',
                    { class: `elemento pieno tinta-${classe}` },
                    sv('circle', { cx: x, cy: y, r: NODO }),
                    sv('text', { x, y: y + 6 }, C.x[k])
                );
            })
        ];
    }

    function disegna() {
        const { R, x: nomi } = C,
            p = proprieta(R),
            equivalenza = diEquivalenza(R),
            ordine = !equivalenza && diOrdine(R),
            gruppi = equivalenza ? classi(R) : null,
            fila = ordine ? inFila(R) : null,
            // si mostra il primo ostacolo, nell'ordine in cui di solito si controlla
            ostacolo = STRADA.map(k => p[k]).find(x => x !== true),
            coppia = ([a, b]) => `(${nomi[a]}, ${nomi[b]})`,
            perche = {
                riflessiva: v => `no: manca ${coppia(v[0])}`,
                simmetrica: v => `no: c’è ${coppia(v[0])}, manca ${coppia(v[1])}`,
                antisimmetrica: v => `no: ci sono ${coppia(v[0])} e ${coppia(v[1])}`,
                transitiva: v => `no: ${coppia(v[0])} e ${coppia(v[1])}, manca ${coppia(v[2])}`
            };
        C.segna(ostacolo || []);
        q.conti(Object.keys(NOMI).map(k => [NOMI[k], p[k] === true ? 'sì' : perche[k](p[k])]));
        return {
            figura: grafo(R, ordine ? [] : ostacolo || [], gruppi),
            bene: equivalenza || ordine,
            frase: equivalenza
                ? `È una relazione di equivalenza: divide l’insieme in ${gruppi.length} classi, ${gruppi.map(g => `{${g.map(k => nomi[k]).join(', ')}}`).join(' ')}.`
                : ordine
                  ? `È un ordine. Una fila che lo rispetta: ${fila.map(k => nomi[k]).join(', ')}.`
                  : 'Il primo ostacolo sulla strada di un’equivalenza è acceso nel disegno; il tratteggio è ciò che manca.'
        };
    }
    return {
        disegna,
        riparti: () => C.leggi(q.conf),
        stato: () => ({ ...proprieta(C.R), equivalenza: diEquivalenza(C.R), ordine: diOrdine(C.R) })
    };
}
