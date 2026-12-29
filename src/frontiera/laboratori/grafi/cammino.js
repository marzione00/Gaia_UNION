/** Il cammino più breve: si fissa ogni volta il nodo più vicino fra quelli ancora aperti. */
import { cammino, dijkstra } from '../../discreta.js';
import { partenza } from './esecuzione.js';

export const titolo = 'Cammini minimi: algoritmo di Dijkstra';
export const predefiniti = { da: 'A', a: undefined };
export const parte = true;

export const calcola = (G, conf) => dijkstra(G, partenza(G, conf));

export function mostra(G, passi, i, conf, q) {
    const p = passi[i],
        fine = i === passi.length - 1,
        meta = conf.a ? G.nomi.indexOf(conf.a) : G.nomi.length - 1,
        scritta = d => (d === Infinity ? '∞' : String(d)),
        via = fine && p.distanza[meta] < Infinity ? cammino(G, p.padre, meta) : [];
    q.conti([
        ['fissati', p.fissati.map(k => `${G.nomi[k]} ${p.distanza[k]}`).join(', ') || 'nessuno'],
        [
            'ancora aperti',
            G.nomi
                .map((n, k) => [n, k])
                .filter(([, k]) => !p.fissati.includes(k) && p.distanza[k] < Infinity)
                .map(([n, k]) => `${n} ${p.distanza[k]}`)
                .join(', ') || 'nessuno'
        ],
        [`distanza di ${G.nomi[meta]}`, scritta(p.distanza[meta])]
    ]);
    return {
        segni: {
            pesi: true,
            nodo: k =>
                k === p.nodo ? 'qui' : p.fissati.includes(k) ? 'fatto' : p.distanza[k] < Infinity ? 'attesa' : '',
            arco: k => (via.includes(k) ? 'scelto' : p.padre.includes(k) ? 'preso' : ''),
            nota: k => scritta(p.distanza[k])
        },
        bene: fine,
        frase: fine
            ? p.distanza[meta] < Infinity
                ? `Tutto fissato. Fino a ${G.nomi[meta]} il cammino più breve costa ${p.distanza[meta]}.`
                : `Tutto fissato, e ${G.nomi[meta]} resta irraggiungibile.`
            : p.nodo === null
              ? 'La partenza dista zero, gli altri infinito. Tocca un nodo per partire da lì.'
              : p.migliorati.length
                ? `${G.nomi[p.nodo]} è il più vicino fra gli aperti, a ${p.distanza[p.nodo]}. Passando di qui si accorcia la strada verso ${p.migliorati.map(k => G.nomi[k]).join(', ')}.`
                : `${G.nomi[p.nodo]} è il più vicino fra gli aperti, a ${p.distanza[p.nodo]}. Passando di qui nessuna strada si accorcia.`
    };
}
