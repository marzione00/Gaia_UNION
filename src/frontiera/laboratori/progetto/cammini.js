/** Cammini più corti quando qualche arco fa guadagnare: si guardano tutti gli archi, un giro dopo l'altro, finché niente
 * migliora. */
import { giriDiArchi } from '../../algoritmi.js';
import { leggiGrafo } from '../../discreta.js';
import { disegno } from '../grafi/disegno.js';

export const titolo = 'Guardare tutti gli archi, più volte';
export const predefiniti = {
    nodi: { A: [0, 50], B: [35, 5], C: [35, 95], D: [70, 50], E: [100, 50] },
    archi: [
        ['A', 'B', 4],
        ['A', 'C', 2],
        ['C', 'B', 1],
        ['B', 'D', -3],
        ['C', 'D', 5],
        ['D', 'E', 2]
    ],
    da: 'A',
    passo: 0
};

export function apri(q) {
    const { conf } = q;
    const P = q.passi({ ritmo: 900, nome: 'Archi guardati' });
    let corsa = null;
    const parti = () => {
        corsa = giriDiArchi(conf.archi, conf.da);
        P.nuovi(corsa.passi.length, Math.min(conf.passo, corsa.passi.length - 1));
    };
    parti();
    const infinito = v => (v === Infinity ? '∞' : String(v).replace('-', '−'));
    return {
        disegna() {
            const p = corsa.passi[P.i],
                G = leggiGrafo({ ...conf, archi: conf.archi.map(([x, y, w]) => [x, y, infinito(w)]), orientato: true }),
                ultimo = P.i === corsa.passi.length - 1,
                [a, b] = p.arco ?? [],
                scelti = Object.entries(p.prima);
            q.conti([
                ['giro', String(p.giro)],
                ['distanze', G.nomi.map(n => `${n} ${infinito(p.d[n])}`).join(', ')]
            ]);
            return {
                figura: disegno(G, {
                    pesi: true,
                    arco: k => {
                        const [x, y] = conf.archi[k];
                        if (x === a && y === b && !ultimo) return 'scelto';
                        return scelti.some(([fine, prima]) => x === prima && y === fine) ? 'preso' : '';
                    },
                    nodo: k => (G.nomi[k] === b && p.migliora && !ultimo ? 'attesa' : ''),
                    nota: k => infinito(p.d[G.nomi[k]])
                }),
                alto: 330,
                bene: ultimo && !corsa.negativo,
                frase:
                    ultimo && corsa.negativo
                        ? 'Dopo tanti giri quanti sono i nodi qualcosa migliora ancora: c’è un ciclo che fa guadagnare ogni volta, e la distanza minima manca.'
                        : ultimo
                          ? `Un giro intero senza miglioramenti: le distanze da ${conf.da} sono definitive.`
                          : !p.arco
                            ? `Si parte da ${conf.da} con distanza zero; tutti gli altri sono ancora irraggiungibili.`
                            : p.migliora
                              ? `Passando per ${a} si arriva a ${b} con ${infinito(p.d[b])}: meglio di prima.`
                              : `L’arco da ${a} a ${b} per ora lascia tutto com’è.`
            };
        },
        riparti: parti,
        stato: () => ({ passo: P.i, quanti: corsa.passi.length, negativo: corsa.negativo, d: corsa.d })
    };
}
