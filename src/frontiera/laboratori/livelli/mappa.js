/** La mappa di una funzione di due variabili: tinte più chiare dove è alta e curve di livello con il loro valore. Le due
 * scale sono uguali, così un gradiente si vede perpendicolare alla sua curva. */
import { isolinea } from '../../analisi.js';
import { sv } from '../comune.js';
import { tacche } from '../leggi.js';
import { Piano } from '../piano.js';

const COLONNE = 46,
    RIGHE = 32,
    BASSO = [16, 34, 66],
    ALTO = [88, 130, 190];

/** Un piano largo quanto dice `x`, centrato in `cy`, con le stesse unità sui due assi. */
export function pianoUguale(x, cy = 0, margini = {}) {
    const P = new Piano(x, [0, 1], margini),
        mezza = (((x[1] - x[0]) / (P.destra - P.sinistra)) * (P.basso - P.alto)) / 2;
    return new Piano(x, [cy - mezza, cy + mezza], margini);
}

const tinta = t => `rgb(${BASSO.map((b, k) => Math.round(b + (ALTO[k] - b) * t)).join(' ')})`;

/** Le tinte e le curve, da disegnare una volta per funzione. */
export function mappa(P, f, { quante = 11, livelli } = {}) {
    const dx = (P.x1 - P.x0) / COLONNE,
        dy = (P.y1 - P.y0) / RIGHE,
        celle = [];
    for (let j = 0; j < RIGHE; j++)
        for (let i = 0; i < COLONNE; i++) celle.push([i, j, f(P.x0 + (i + 0.5) * dx, P.y0 + (j + 0.5) * dy)]);
    const ordinati = celle
            .map(c => c[2])
            .filter(Number.isFinite)
            .sort((a, b) => a - b),
        basso = ordinati[Math.floor(ordinati.length * 0.01)],
        alto = ordinati[Math.ceil(ordinati.length * 0.97) - 1],
        parte = v => Math.min(1, Math.max(0, (v - basso) / (alto - basso || 1))),
        larga = (P.destra - P.sinistra) / COLONNE,
        alta = (P.basso - P.alto) / RIGHE,
        sfondo = celle.map(([i, j, v]) =>
            sv('rect', {
                x: (P.sinistra + i * larga).toFixed(1),
                y: (P.basso - (j + 1) * alta).toFixed(1),
                width: (larga + 0.6).toFixed(1),
                height: (alta + 0.6).toFixed(1),
                fill: tinta(parte(v))
            })
        ),
        curve = (livelli || tacche(basso, alto, quante)).map(v => livello(P, f, v, 'isolinea'));
    return [sv('g', { class: 'tinte', 'aria-hidden': 'true' }, ...sfondo), ...curve];
}

/** Una curva di livello come tracciato. */
export function livello(P, f, valore, classe) {
    const d = isolinea(f, { x: [P.x0, P.x1], y: [P.y0, P.y1] }, valore)
        .map(tratto => 'M' + tratto.map(([x, y]) => `${P.X(x).toFixed(1)} ${P.Y(y).toFixed(1)}`).join('L'))
        .join('');
    return sv('path', { d: d || 'M0 0', class: classe });
}
