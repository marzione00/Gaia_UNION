/** Lo scheletro degli strumenti sui grafi: i comandi per andare avanti e indietro fra i passi di un algoritmo. Ogni
 * strumento esporta `titolo`, `predefiniti`, `calcola(G, conf)` con i passi e `mostra(G, passi, i, conf)` con il disegno;
 * `comandi(q, rifai)` aggiunge le scelte sue e restituisce come riportarle alla configurazione, `parte` dice che un tocco
 * cambia il nodo di partenza. */
import { passi } from '../comune.js';
import { daToccare, disegno, nodoToccato } from './disegno.js';

export const esecuzione = strumento => ({
    titolo: strumento.titolo,
    predefiniti: strumento.predefiniti,
    apri(q) {
        let tutti = [],
            pronto = false;
        const P = passi(() => pronto && q.mostra(), { ritmo: 1100, nome: 'Passi dell’algoritmo' });
        const rifai = (da = 0) => {
            tutti = strumento.calcola(q.grafo, q.conf);
            pronto = false;
            P.nuovi(tutti.length, da);
            pronto = true;
        };
        q.aggiungi(P.nodo, 'guida');
        const allinea = strumento.comandi?.(q, () => {
            rifai();
            q.mostra();
        });
        rifai(q.conf.passo ?? 0);
        return {
            disegna() {
                const { segni, ...resto } = strumento.mostra(q.grafo, tutti, P.i, q.conf, q);
                return { ...resto, figura: disegno(q.grafo, segni), toccato: daToccare };
            },
            riparti() {
                allinea?.();
                rifai(q.conf.passo ?? 0);
            },
            tocca: strumento.parte
                ? punto => {
                      const k = nodoToccato(q.grafo, punto);
                      if (k === null) return;
                      q.conf.da = q.grafo.nomi[k];
                      rifai();
                  }
                : undefined,
            stato: () => ({ passo: P.i, quanti: tutti.length, ultimo: tutti.at(-1) })
        };
    }
});
/** Il numero del nodo da cui si parte. */
export const partenza = (G, { da }) => Math.max(0, G.nomi.indexOf(da));
