/** La struttura che accorcia le chiavi: una matrice intera di numeri contro un polinomio solo, che la genera spingendosi in giù e
 * cambiando segno a ogni rientro. Accanto, i byte delle tre taglie di ML-KEM. */
import { numero } from '../../calcolo.js';
import { matriceDelPolinomio, misureMlkem, MLKEM, perPolinomi } from '../../quantistica.js';
import { casella, sv } from '../comune.js';

export const titolo = 'Reticoli strutturati e ML-KEM';
export const predefiniti = { taglia: 1, potenza: 0, struttura: true };
const N = 8,
    L = 24,
    [X0, Y0] = [20, 40],
    /** Un polinomio di esempio con i coefficienti modulo 17. */
    A = [3, 14, 1, 9, 6, 0, 12, 5],
    M = 17;

export function apri(q) {
    const { conf } = q;
    let { potenza, struttura } = conf;
    const cp = q.corsa('colonna, cioè potenza di x', potenza, { min: 0, max: N - 1, al: v => (potenza = v) }),
        spunta = casella('con la struttura dei polinomi', struttura, v => {
            struttura = v;
            q.mostra();
        });
    q.aggiungi(spunta);
    /** La colonna j della matrice è il prodotto di a per x alla j. */
    const colonna = j =>
        perPolinomi(
            A,
            A.map((_, k) => +(k === j)),
            M
        );
    return {
        disegna() {
            const T = MLKEM[conf.taglia],
                m = misureMlkem(T),
                S = matriceDelPolinomio(A),
                C = colonna(potenza),
                lato = 256 * T.k,
                liberi = struttura ? 256 * T.k ** 2 : lato ** 2,
                barre = [
                    ['chiave pubblica', m.pubblica, 'uno'],
                    ['messaggio cifrato', m.cifrato, 'zero'],
                    ['chiave segreta', m.segreta, 'quarto']
                ];
            q.conti([
                ['matrice dei coefficienti', `${lato} × ${lato}`],
                ['numeri da scegliere', numero(liberi, 0)],
                ['byte per scriverli', numero((liberi * 12) / 8, 0)],
                ['errori di decifratura', `uno su 2^${numero(-T.fallisce, 1)}`]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: X0, y: 26, class: 'tacca sinistra' },
                        struttura ? 'matrice di un polinomio' : 'matrice qualunque'
                    ),
                    ...S.flatMap((riga, i) =>
                        riga.map(({ k, segno }, j) => {
                            const acceso = j === potenza,
                                v = struttura
                                    ? (segno * A[k] + M) % M
                                    : (7 * i * i + 5 * j * j * j + 3 * i * j + 11 * i + 2 * j + 4) % M;
                            return [
                                sv('rect', {
                                    x: X0 + L * j,
                                    y: Y0 + L * i,
                                    width: L - 2,
                                    height: L - 2,
                                    rx: 3,
                                    class: struttura
                                        ? segno < 0
                                            ? 'zona-s due'
                                            : `zona-s ${k === 0 ? 'tre' : 'uno'}`
                                        : 'cella-q'
                                }),
                                acceso && struttura
                                    ? sv('rect', {
                                          x: X0 + L * j,
                                          y: Y0 + L * i,
                                          width: L - 2,
                                          height: L - 2,
                                          rx: 3,
                                          class: 'filo-c scelto'
                                      })
                                    : null,
                                sv(
                                    'text',
                                    { x: X0 + L * j + 11, y: Y0 + L * i + 15.5, class: 'tacca cifre-q' },
                                    String(acceso && struttura ? C[i] : v)
                                )
                            ];
                        })
                    ),
                    sv(
                        'text',
                        { x: X0, y: Y0 + L * N + 18, class: 'tacca sinistra' },
                        struttura ? 'arancio: rientri con il segno cambiato' : 'ogni numero è scelto a parte'
                    ),
                    sv('text', { x: 244, y: 26, class: 'tacca sinistra' }, `${T.nome}, byte`),
                    ...barre.flatMap(([nome, byte, classe], k) => {
                        const y = 52 + 62 * k;
                        return [
                            sv('text', { x: 244, y, class: 'tacca sinistra' }, nome),
                            sv('rect', { x: 244, y: y + 8, width: 150, height: 22, rx: 4, class: 'corsia-q' }),
                            sv('rect', {
                                x: 244,
                                y: y + 8,
                                width: ((150 * byte) / 3168).toFixed(1),
                                height: 22,
                                rx: 4,
                                class: `barra-q ${classe}`
                            }),
                            sv('text', { x: 402, y: y + 24, class: 'tacca sinistra' }, String(byte))
                        ];
                    })
                ],
                alto: 262,
                bene: struttura,
                frase: struttura
                    ? potenza
                        ? `La colonna ${potenza} è la prima spinta in giù di ${potenza}: ${potenza === 1 ? 'un numero è rientrato' : `${potenza} numeri sono rientrati`} dall’alto con il segno cambiato.`
                        : 'Otto numeri bastano per tutta la matrice: ogni colonna è la precedente spinta in giù di un posto.'
                    : `Senza struttura la matrice chiede ${numero(m.semplice / 1000, 0)} mila byte, e andrebbe spedita a ogni chiave.`
            };
        },
        riparti() {
            ({ potenza, struttura } = conf);
            cp.scrivi(potenza);
            spunta.querySelector('input').checked = struttura;
        },
        stato: () => ({
            taglia: MLKEM[conf.taglia].nome,
            potenza,
            struttura,
            colonna: colonna(potenza),
            ...misureMlkem(MLKEM[conf.taglia])
        })
    };
}
