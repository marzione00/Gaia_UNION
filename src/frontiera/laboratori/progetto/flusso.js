/** Il flusso massimo in una rete: a ogni passo un cammino con posto libero, e alla fine il taglio che dimostra che di più non
 * passa. */
import { flussoMassimo } from '../../algoritmi.js';
import { leggiGrafo } from '../../discreta.js';
import { disegno } from '../grafi/disegno.js';

export const titolo = 'Flusso massimo e taglio minimo';
export const predefiniti = {
    nodi: { S: [0, 50], A: [35, 5], B: [35, 95], C: [68, 5], D: [68, 95], T: [100, 50] },
    archi: [
        ['S', 'A', 10],
        ['S', 'B', 8],
        ['A', 'B', 3],
        ['A', 'C', 6],
        ['B', 'D', 9],
        ['C', 'D', 2],
        ['C', 'T', 7],
        ['D', 'T', 8]
    ],
    da: 'S',
    a: 'T',
    passo: 0
};

export function apri(q) {
    const { conf } = q,
        P = q.passi({ ritmo: 1500, nome: 'Cammini trovati' });
    let corsa = null;
    const parti = () => {
        corsa = flussoMassimo(conf.archi, conf.da, conf.a);
        P.nuovi(corsa.passi.length, Math.min(conf.passo, corsa.passi.length - 1));
    };
    parti();
    return {
        disegna() {
            const p = corsa.passi[P.i],
                archi = conf.archi.map(([a, b, c], k) => [a, b, c, p.f[k]]),
                G = leggiGrafo({ ...conf, archi: conf.archi, orientato: true });
            G.archi.forEach((e, k) => (e.peso = `${archi[k][3]}/${archi[k][2]}`));
            const usati = p.cammino?.map(x => x.k) ?? [],
                indietro = p.cammino?.filter(x => !x.avanti).map(x => x.k) ?? [];
            q.conti([
                ['passa', String(p.valore)],
                p.cammino
                    ? ['posto libero sul cammino', String(p.spinta)]
                    : ['capienza del taglio', p.taglio.map(k => conf.archi[k][2]).join(' + ') + ` = ${p.valore}`]
            ]);
            const strada = p.cammino && [conf.da, ...p.cammino.map(({ k, avanti }) => conf.archi[k][avanti ? 1 : 0])];
            return {
                figura: disegno(G, {
                    pesi: true,
                    arco: k =>
                        p.taglio?.includes(k)
                            ? 'taglio'
                            : indietro.includes(k)
                              ? 'indietro'
                              : usati.includes(k)
                                ? 'scelto'
                                : p.f[k]
                                  ? 'preso'
                                  : '',
                    nodo: k => (p.lato?.includes(G.nomi[k]) ? 'fatto' : '')
                }),
                alto: 330,
                bene: !p.cammino,
                frase: !p.cammino
                    ? `Nessun cammino ha più posto. Gli archi che escono dai nodi accesi sono pieni e portano in tutto ${p.valore}: di più è impossibile.`
                    : indietro.length
                      ? `Il cammino ${strada.join(', ')} ha posto per ${p.spinta}, e percorre un arco al contrario: rimanda indietro una parte di ciò che ci passava.`
                      : `Il cammino ${strada.join(', ')} ha ancora posto per ${p.spinta}: al prossimo passo si riempie.`
            };
        },
        riparti: parti,
        stato: () => ({ passo: P.i, quanti: corsa.passi.length, valore: corsa.valore, taglio: corsa.taglio })
    };
}
