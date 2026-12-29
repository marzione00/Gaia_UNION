/** Parole di H, S e T sempre più lunghe: a ogni T in più le porte raggiungibili raddoppiano, e la migliore si avvicina a quella
 * voluta. A sinistra dove le parole mandano |0⟩ e |+⟩, a destra la distanza della migliore. */
import { faseTeX, numero } from '../../calcolo.js';
import { conT, giro, piuVicine, porta, quanteConT, smentita } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, quote } from '../punti.js';
import { Palla } from '../giri/palla.js';

export const titolo = 'Approssimazione di una porta con H, S e T';
export const predefiniti = { asse: [0, 0, 1], angolo: 30, lettere: 4 };
const MASSIMO = 12,
    /** Oltre questo numero di lettere i punti sulla sfera sarebbero troppi per distinguersi. */
    DISEGNATE = 5,
    X = [1, 0, 0];

export function apri(q) {
    const { conf } = q;
    let { angolo, lettere } = conf,
        vicine;
    const cerca = () => (vicine = piuVicine(giro(conf.asse, angolo), MASSIMO));
    cerca();
    const ca = q.corsa('angolo della porta voluta', angolo, {
            min: 5,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => {
                angolo = v;
                cerca();
            }
        }),
        cl = q.corsa('lettere T, al massimo', lettere, { min: 0, max: MASSIMO, al: v => (lettere = v) });
    const nuvola = Array.from({ length: DISEGNATE + 1 }, (_, t) => {
        const visti = new Set();
        return [...conT(t)].flatMap(v => {
            const p = porta(v.q, X),
                chiave = p.map(x => x.toFixed(3)).join();
            if (visti.has(chiave)) return [];
            visti.add(chiave);
            return [p];
        });
    });
    return {
        disegna() {
            const S = new Palla(112, 146, 92),
                g = giro(conf.asse, angolo),
                M = vicine[lettere],
                F = new Piano([0, MASSIMO], [-2, 2.1], { alto: 46, basso: 240, sinistra: 276, destra: 440 }),
                alta = v => Math.log10(Math.max(0.01, v)),
                scala = vicine.flatMap((v, t) =>
                    (t ? [[t, alta(vicine[t - 1].divario)]] : []).concat([[t, alta(v.divario)]])
                );
            q.conti([
                ['porte diverse a disposizione', String(quanteConT(lettere))],
                ['giro che manca, con la parola migliore', `${numero(M.divario, 2)}°`],
                ['errore nel caso peggiore', percento(smentita(M.q, g), 2)],
                ['la parola', M.parola || 'nessuna porta']
            ]);
            return {
                figura: [
                    ...S.fondo({ nomi: false }),
                    ...nuvola
                        .slice(0, Math.min(lettere, DISEGNATE) + 1)
                        .flat()
                        .filter(p => p[0] + p[1] * 0.4 > -0.15)
                        .map(p => S.pallino(p, 'arrivo-q', 1.5)),
                    S.pallino(porta(g, X), 'anello-giro due', 8),
                    S.pallino(porta(M.q, X), 'punta-q due', 4),
                    sv('text', { x: 112, y: 268, class: 'tacca' }, 'dove va |+⟩'),
                    sv('text', { x: 276, y: 26, class: 'tacca sinistra' }, 'giro che manca, in gradi'),
                    ...quote(F, [-2, -1, 0, 1, 2], v => numero(10 ** v, 2)),
                    F.spezzata(scala, 'spezzata uno'),
                    sv('circle', {
                        cx: F.X(lettere),
                        cy: F.Y(alta(M.divario)),
                        r: 5,
                        class: 'dato due'
                    }),
                    ...assi(F, { segni: [0, 4, 8, 12] }),
                    sv('text', { x: 358, y: 274, class: 'tacca' }, 'lettere T')
                ],
                alto: 286,
                bene: M.divario < 5,
                frase:
                    M.divario < 1e-4
                        ? 'Questa porta si scrive esattamente con le lettere disponibili.'
                        : M.divario < 5
                          ? 'Mancano meno di cinque gradi: nessuna parola è esatta, e più avanti ce n’è sempre una migliore.'
                          : 'Aggiungi qualche T: le porte a disposizione raddoppiano a ogni lettera.'
            };
        },
        scritta: () => `R_z\\left(${faseTeX((angolo * Math.PI) / 180) || `${angolo}°`}\\right)`,
        riparti() {
            ({ angolo, lettere } = conf);
            cerca();
            ca.scrivi(angolo);
            cl.scrivi(lettere);
        },
        stato: () => ({ angolo, lettere, manca: vicine[lettere].divario, parola: vicine[lettere].parola })
    };
}
