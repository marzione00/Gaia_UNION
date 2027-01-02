/** Il voto dei vicini: un punto nuovo prende la classe più frequente fra i k punti più vicini. Toccando il piano si vede chi
 * vota. */
import { erroreSuiVisti, erroreVicini, vicini } from '../../apprendimento.js';
import { sv } from '../comune.js';
import { nomiAssi, percento } from '../punti.js';
import { dipingi, legenda, nuvola, pianoDi, RACCOLTE } from '../zone.js';

export const titolo = 'Vicini più prossimi: regioni di decisione';
export const predefiniti = { dati: 'petali', k: 1, punto: null };

export function apri(q) {
    const { conf } = q;
    let { k, punto } = conf,
        D = RACCOLTE[conf.dati]();
    const c = q.corsa('quanti vicini votano', k, { min: 1, max: 61, passo: 2, al: v => (k = v) });
    /** Quanto sbaglia: sui punti mai visti se ci sono, altrimenti lasciandone fuori uno alla volta. */
    const errori = () => ({
        visti: erroreSuiVisti(D.X, D.y, k),
        nuovi: D.nuovi
            ? D.nuovi.X.filter((x, i) => vicini(D.X, D.y, x, k).classe !== D.nuovi.y[i]).length / D.nuovi.X.length
            : erroreVicini(D.X, D.y, k)
    });
    return {
        disegna() {
            const P = pianoDi(D, { alto: 26 }),
                E = errori(),
                V = punto && vicini(D.X, D.y, punto, k),
                nomi = D.nomi ?? ['prima classe', 'seconda classe'];
            q.conti([
                ['errori sui punti visti', percento(E.visti)],
                [D.nuovi ? 'errori su punti mai visti' : 'errori lasciandone fuori uno alla volta', percento(E.nuovi)],
                ['voti nel punto toccato', V ? `${V.voti[0]} a ${V.voti[1]}` : 'nessuno']
            ]);
            return {
                figura: [
                    ...dipingi(P, x => vicini(D.X, D.y, x, k).classe),
                    ...P.assi(),
                    ...(V ? V.chi.map(i => P.linea(punto, D.X[i], 'filo-voto')) : []),
                    ...nuvola(P, D.X, D.y, { segna: i => (V?.chi.includes(i) ? 'votante' : '') }),
                    punto && sv('circle', { cx: P.X(punto[0]), cy: P.Y(punto[1]), r: 7, class: 'dato forte' }),
                    ...(D.assi ? nomiAssi(P, D.assi) : []),
                    ...legenda(nomi)
                ],
                toccato: P,
                frase: V
                    ? `Nel punto toccato votano ${k}: ${V.voti[0]} per «${nomi[0]}», ${V.voti[1]} per «${nomi[1]}».`
                    : k === 1
                      ? 'Con un vicino solo ogni punto comanda attorno a sé, anche quello sbagliato. Tocca il piano per vedere chi vota.'
                      : `Con ${k} vicini il confine diventa più liscio. Tocca il piano per vedere chi vota.`
            };
        },
        tocca(dove) {
            punto = dove.slice(0, 2);
        },
        riparti() {
            ({ k, punto } = conf);
            D = RACCOLTE[conf.dati]();
            c.scrivi(k);
        },
        stato: () => ({ k, punto, ...errori() })
    };
}
