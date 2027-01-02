/** Un percorso che usa ogni arco una volta sola, come un disegno senza staccare la matita. */
import { euleriano, gradi } from '../../discreta.js';

export const titolo = 'Cammino euleriano di un grafo';
export const predefiniti = {};

/** I passi del percorso: gli archi già usati e il nodo in cui ci si trova. Se il percorso manca, un passo solo. */
export function calcola(G) {
    const { via, dispari } = euleriano(G);
    if (!via) return [{ dispari, usati: [], qui: null, via: null }];
    const usati = [];
    return via.map((v, k) => {
        if (k) {
            const da = via[k - 1];
            usati.push(
                G.archi.findIndex(
                    ({ a, b }, j) => !usati.includes(j) && ((a === da && b === v) || (a === v && b === da))
                )
            );
        }
        return { dispari, usati: [...usati], qui: v, via };
    });
}
export function mostra(G, passi, i, conf, q) {
    const p = passi[i],
        g = gradi(G),
        nomi = l => l.map(k => G.nomi[k]).join(', ');
    q.conti([
        ['nodi con un numero dispari di archi', nomi(p.dispari) || 'nessuno'],
        ['archi usati', `${p.usati.length} su ${G.archi.length}`],
        ...(p.via ? [['percorso', nomi(p.via.slice(0, i + 1))]] : [])
    ]);
    return {
        segni: {
            nodo: k => (k === p.qui ? 'qui' : p.dispari.includes(k) ? 'attesa' : ''),
            arco: k => (p.usati.includes(k) ? (p.usati.at(-1) === k ? 'scelto' : 'preso') : ''),
            nota: k => g[k]
        },
        bene: Boolean(p.via) && i === passi.length - 1,
        frase: !p.via
            ? p.dispari.length > 2
                ? `Impossibile: ${p.dispari.length} nodi hanno un numero dispari di archi, e possono essere soltanto due, la partenza e l’arrivo.`
                : 'Impossibile: gli archi stanno in parti separate del disegno.'
            : i === passi.length - 1
              ? p.dispari.length
                  ? 'Usati tutti gli archi: si parte da un nodo dispari e si finisce nell’altro.'
                  : 'Usati tutti gli archi, e si è tornati al punto di partenza.'
              : 'Il numero accanto a ogni nodo conta i suoi archi. Vai avanti e guarda la matita.'
    };
}
