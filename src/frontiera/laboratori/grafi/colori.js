/** Colorare i nodi in modo che due vicini siano sempre diversi: l'ordine in cui si procede cambia quanti colori servono. */
import { colora, gradi, numeroCromatico } from '../../discreta.js';
import { scelta } from '../comune.js';

export const titolo = 'Colorazione golosa dei nodi';
export const predefiniti = { ordine: 'nome' };

export function comandi(q, rifai) {
    const campo = scelta(
        'Ordine',
        [
            ['nome', 'per nome'],
            ['grado', 'dal più collegato']
        ],
        q.conf.ordine,
        v => {
            q.conf.ordine = v;
            rifai();
        }
    );
    q.comandi.append(campo);
    return () => (campo.querySelector('select').value = q.conf.ordine);
}
export function calcola(G, { ordine }) {
    const g = gradi(G),
        fila = G.nomi.map((_, k) => k);
    return colora(G, ordine === 'grado' ? fila.sort((a, b) => g[b] - g[a] || a - b) : fila);
}
export function mostra(G, passi, i, conf, q) {
    const p = passi[i],
        fine = i === passi.length - 1,
        usati = new Set(p.colori.filter(c => c !== null)).size,
        minimo = numeroCromatico(G).quanti;
    q.conti([
        ['colori usati', String(usati)],
        ['colori indispensabili', fine ? String(minimo) : 'alla fine'],
        ['nodo più collegato', `${Math.max(...gradi(G))} vicini`]
    ]);
    return {
        segni: {
            nodo: k => (p.colori[k] === null ? '' : `tinta-${p.colori[k] % 6}`) + (k === p.nodo ? ' appena' : ''),
            arco: k => (p.nodo !== null && [G.archi[k].a, G.archi[k].b].includes(p.nodo) ? 'preso' : '')
        },
        bene: fine && usati === minimo,
        frase: fine
            ? usati === minimo
                ? `Bastano ${usati} colori, e con meno è impossibile.`
                : `Con quest’ordine servono ${usati} colori, e ne basterebbero ${minimo}.`
            : p.nodo === null
              ? 'A ogni nodo il primo colore che nessun vicino ha già.'
              : `${G.nomi[p.nodo]} prende il primo colore libero fra quelli dei suoi vicini: il numero ${p.colori[p.nodo] + 1}.`
    };
}
