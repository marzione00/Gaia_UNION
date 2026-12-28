/** Un asse e un angolo, e la matrice che ne nasce: le sue due colonne dicono dove vanno |0⟩ e |1⟩. Si cercano le porte che
 * hanno un nome. */
import { vettore } from '../../bloch.js';
import { faseTeX, matriceTeX, numero } from '../../calcolo.js';
import { divario, giro, matriceDi, nota, NOTE, porta, strada } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { Palla } from './palla.js';
import { NOMI } from './porta.js';

export const titolo = 'Giri: un asse, un angolo, una matrice';
export const predefiniti = { teta: 90, fi: 0, angolo: 90 };
const RAD = Math.PI / 180;

export function apri(q) {
    const { conf } = q;
    let { teta, fi, angolo } = conf;
    const gradi = (nome, valore, max, passo, al) =>
            q.corsa(nome, valore, { min: 0, max, passo, scritto: v => `${v}°`, al }),
        ct = gradi('asse: angolo dal polo nord', teta, 180, 15, v => (teta = v)),
        cf = gradi('asse: angolo attorno alla verticale', fi, 345, 15, v => (fi = v)),
        ca = gradi('quanto si gira', angolo, 360, 15, v => (angolo = v)),
        scrivi = () => {
            ct.scrivi(teta);
            cf.scrivi(fi);
            ca.scrivi(angolo);
        },
        qui = () => giro(vettore(teta * RAD, fi * RAD), angolo),
        /** La porta con un nome che coincide con questo giro, a meno di una fase. */
        nome = () => Object.keys(NOMI).find(n => divario(nota(n), qui()) < 1e-4);
    q.comandi.append(
        ...['X', 'H', 'T'].map(n =>
            pulsante(`Mostra ${n}`, () => {
                const [asse, a] = NOTE[n];
                teta = Math.round(Math.acos(asse[2]) / RAD);
                fi = Math.round(Math.atan2(asse[1], asse[0]) / RAD);
                angolo = a;
                scrivi();
                q.mostra();
            })
        )
    );
    return {
        disegna() {
            const S = new Palla(130, 154, 104),
                g = qui(),
                [zero, uno] = [
                    [0, 0, 1],
                    [0, 0, -1]
                ].map(v => porta(g, v)),
                n = nome();
            q.conti([
                ['traccia della matrice', numero(2 * g[0], 3)],
                ['probabilità di passare da 0 a 1', `${numero(50 * (1 - zero[2]), 1)}%`],
                ['punti che restano fermi', 'i due estremi dell’asse']
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    ...S.asse(vettore(teta * RAD, fi * RAD)),
                    S.via(strada(g, [0, 0, 1]), 'traccia-giro'),
                    S.via(strada(g, [0, 0, -1]), 'traccia-giro seconda'),
                    S.stato(zero, 'freccia-q'),
                    S.stato(uno, 'freccia-q totale'),
                    sv('text', { x: 276, y: 96, class: 'tacca sinistra nome-uno' }, 'prima colonna:'),
                    sv('text', { x: 276, y: 114, class: 'tacca sinistra' }, 'dove va |0⟩'),
                    sv('text', { x: 276, y: 146, class: 'tacca sinistra nome-due' }, 'seconda colonna:'),
                    sv('text', { x: 276, y: 164, class: 'tacca sinistra' }, 'dove va |1⟩')
                ],
                alto: 304,
                bene: Boolean(n),
                frase: n
                    ? `È la porta ${NOMI[n]}, a meno di una fase comune.`
                    : angolo % 360
                      ? 'Una porta senza nome, buona quanto le altre.'
                      : angolo
                        ? 'Un giro intero: ogni punto torna al suo posto, e la matrice è meno l’identità.'
                        : 'Nessun giro: la matrice è l’identità.'
            };
        },
        scritta: () => `R(${faseTeX(angolo * RAD) || numero(angolo * RAD)})=${matriceTeX(matriceDi(qui()))}`,
        riparti() {
            ({ teta, fi, angolo } = conf);
            scrivi();
        },
        stato: () => ({ teta, fi, angolo, nome: nome() ?? null })
    };
}
