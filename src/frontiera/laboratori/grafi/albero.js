/** Collegare tutto spendendo il meno possibile: gli archi dal meno costoso, saltando quelli che chiudono un giro. */
import { kruskal } from '../../discreta.js';

export const titolo = 'Albero di costo minimo: algoritmo di Kruskal';
export const predefiniti = {};

export const calcola = G => kruskal(G);

export function mostra(G, passi, i, conf, q) {
    const p = passi[i],
        fine = i === passi.length - 1,
        nome = k => G.nomi[G.archi[k].a] + G.nomi[G.archi[k].b],
        gruppi = [...new Set(p.gruppo)];
    q.conti([
        ['archi presi', p.presi.map(nome).join(', ') || 'nessuno'],
        ['archi scartati', p.scartati.map(nome).join(', ') || 'nessuno'],
        ['costo fin qui', String(p.costo)],
        ['gruppi ancora separati', String(gruppi.length)]
    ]);
    return {
        segni: {
            pesi: true,
            nodo: k => `tinta-${gruppi.indexOf(p.gruppo[k]) % 6}`,
            arco: k =>
                p.presi.includes(k) ? (k === p.arco ? 'scelto' : 'preso') : p.scartati.includes(k) ? 'scartato' : ''
        },
        bene: fine && gruppi.length === 1,
        frase: fine
            ? gruppi.length === 1
                ? `Tutto collegato con ${p.presi.length} archi, al costo ${p.costo}: nessun altro modo costa meno.`
                : `Gli archi sono finiti e restano ${gruppi.length} parti separate.`
            : p.arco === null
              ? 'Ogni nodo fa gruppo a sé. Si guardano gli archi dal meno costoso.'
              : p.preso
                ? `${nome(p.arco)} costa ${G.archi[p.arco].peso} e unisce due gruppi diversi: si prende.`
                : `${nome(p.arco)} costa ${G.archi[p.arco].peso} e collega due nodi già uniti: chiuderebbe un giro, si scarta.`
    };
}
