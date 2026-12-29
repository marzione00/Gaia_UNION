/** Un albero che cresce: ogni domanda divide il piano con una linea dritta, e ogni foglia è un rettangolo. Toccando il piano
 * si segue la strada delle risposte. */
import { altezzaDi, cresci, foglia, foglie } from '../../apprendimento.js';
import { sv } from '../comune.js';
import { nomiAssi, percento } from '../punti.js';
import { dipingi, legenda, nuvola, pianoDi, RACCOLTE } from '../zone.js';
import { disegnaAlbero } from './disegno.js';

export const titolo = 'Albero di decisione: regioni e profondità';
export const predefiniti = { dati: 'petali', profondita: 1, minimo: 1, punto: null };

/** L'errore lasciando fuori un punto alla volta, quando mancano dati nuovi. */
const senzaUno = (D, opzioni) =>
    D.X.filter(
        (x, i) =>
            foglia(cresci(D.X, D.y, { ...opzioni, chi: D.X.map((_, j) => j).filter(j => j !== i) }), x).classe !==
            D.y[i]
    ).length / D.X.length;

export function apri(q) {
    const { conf } = q;
    let { profondita, minimo, punto } = conf,
        D = RACCOLTE[conf.dati](),
        A,
        E;
    const prepara = () => {
        const opzioni = { profondita, minimo };
        A = cresci(D.X, D.y, opzioni);
        const sbaglia = (X, y) => X.filter((x, i) => foglia(A, x).classe !== y[i]).length / X.length;
        E = { visti: sbaglia(D.X, D.y), nuovi: D.nuovi ? sbaglia(D.nuovi.X, D.nuovi.y) : senzaUno(D, opzioni) };
    };
    prepara();
    const cp = q.corsa('domande in fila, al massimo', profondita, {
            min: 0,
            max: 10,
            al: v => {
                profondita = v;
                prepara();
            }
        }),
        cm = q.corsa('punti per foglia, almeno', minimo, {
            min: 1,
            max: 20,
            al: v => {
                minimo = v;
                prepara();
            }
        });
    return {
        disegna() {
            const P = pianoDi(D, { alto: 26, basso: 214 }),
                qui = punto && foglia(A, punto),
                nomi = D.nomi ?? ['prima classe', 'seconda classe'];
            q.conti([
                ['foglie', String(foglie(A).length)],
                ['domande in fila', String(altezzaDi(A))],
                ['errori sui punti visti', percento(E.visti)],
                [D.nuovi ? 'errori su punti mai visti' : 'errori lasciandone fuori uno alla volta', percento(E.nuovi)]
            ]);
            return {
                figura: [
                    ...dipingi(P, x => foglia(A, x).classe),
                    ...P.assi({ ny: 5 }),
                    ...nuvola(P, D.X, D.y, { r: 4 }),
                    punto && sv('circle', { cx: P.X(punto[0]), cy: P.Y(punto[1]), r: 7, class: 'dato forte' }),
                    ...(D.assi ? nomiAssi(P, D.assi) : []),
                    ...legenda(nomi),
                    ...disegnaAlbero(A, {
                        x0: 20,
                        x1: 440,
                        y0: 266,
                        y1: 372,
                        nomi: D.assi ? ['lunghezza', 'larghezza'] : ['x', 'y'],
                        segnata: qui
                    })
                ],
                alto: 402,
                toccato: P,
                frase: qui
                    ? `Il punto toccato finisce in una foglia con ${qui.conteggi[0]} «${nomi[0]}» e ${qui.conteggi[1]} «${nomi[1]}».`
                    : E.visti < 0.005 && profondita > 3
                      ? 'L’albero ha imparato a memoria: nessun errore sui punti visti, e rettangoli costruiti attorno a un punto solo.'
                      : 'Ogni domanda taglia il piano con una linea dritta. Tocca un punto per seguirne la strada.'
            };
        },
        tocca(dove) {
            punto = dove.slice(0, 2);
        },
        riparti() {
            ({ profondita, minimo, punto } = conf);
            D = RACCOLTE[conf.dati]();
            prepara();
            cp.scrivi(profondita);
            cm.scrivi(minimo);
        },
        stato: () => ({ profondita, minimo, foglie: foglie(A).length, ...E })
    };
}
