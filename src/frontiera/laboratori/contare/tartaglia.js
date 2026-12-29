/** Il triangolo di Tartaglia: ogni casella conta i percorsi che scendono fino a lei, e si può colorare secondo i resti. */
import { binomiale, tartaglia } from '../../discreta.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Triangolo di Tartaglia: percorsi e resti';
/** `modulo` 0 mostra i numeri; da 2 in su colora le caselle secondo il resto. */
export const predefiniti = { righe: 9, n: 6, k: 2, modulo: 0 };

const n0 = x => numero(x, 0),
    ALTO = 14,
    BASSO = 318;

export function apri(q) {
    const { conf } = q;
    let { n, k, modulo } = conf;
    const righe = () => (modulo ? Math.max(conf.righe, 23) : conf.righe),
        corsaN = q.corsa('riga n', n, {
            min: 0,
            max: 23,
            al: v => {
                n = Math.min(v, righe());
                k = Math.min(k, n);
                corsaN.scrivi(n);
                corsaK.scrivi(k);
            }
        }),
        corsaK = q.corsa('posto k', k, {
            min: 0,
            max: 23,
            al: v => {
                k = Math.min(v, n);
                corsaK.scrivi(k);
            }
        }),
        corsaM = q.corsa('colora secondo il resto nella divisione per', modulo, {
            min: 0,
            max: 9,
            scritto: v => (v < 2 ? 'spento' : String(v)),
            al: v => {
                modulo = v < 2 ? 0 : v;
                n = Math.min(n, righe());
                k = Math.min(k, n);
                corsaN.scrivi(n);
                corsaK.scrivi(k);
            }
        });
    const passo = () => (BASSO - ALTO) / (righe() + 1),
        larga = () => Math.min(passo() * 1.5, (LARGO - 16) / (righe() + 1)),
        posto = (i, j) => [LARGO / 2 + (j - i / 2) * larga(), ALTO + (i + 0.5) * passo()];

    function disegna() {
        const T = tartaglia(righe(), modulo),
            [w, h] = [larga() - (modulo ? 0.6 : 3), passo() - (modulo ? 0.6 : 3)],
            sopra = (i, j) => i <= n && j <= k && i - j <= n - k,
            c = binomiale(n, k),
            [prima, dopo] = [binomiale(n - 1, k - 1), binomiale(n - 1, k)];
        q.conti([
            ['posizione', `n = ${n}, k = ${k}`],
            ['percorsi dalla cima', n0(c)],
            ['somma delle due caselle sopra', n && k && k < n ? `${n0(prima)} + ${n0(dopo)}` : 'è sul bordo'],
            ['somma di tutta la riga', n0(2 ** n)],
            ...(modulo ? [[`resto nella divisione per ${modulo}`, String(T[n][k])]] : [])
        ]);
        return {
            toccato: { valori: toccato },
            figura: T.flatMap((riga, i) =>
                riga.map((v, j) => {
                    const [x, y] = posto(i, j),
                        classe =
                            i === n && j === k
                                ? 'casella scelta'
                                : modulo
                                  ? `casella resto-${v ? 1 + ((v - 1) % 6) : 0}`
                                  : sopra(i, j)
                                    ? 'casella sopra'
                                    : 'casella';
                    return [
                        sv('rect', {
                            x: (x - w / 2).toFixed(1),
                            y: (y - h / 2).toFixed(1),
                            width: w.toFixed(1),
                            height: h.toFixed(1),
                            rx: modulo ? 1 : 5,
                            class: classe
                        }),
                        !modulo && sv('text', { x, y: y + 5, class: 'dentro' }, v)
                    ];
                })
            ),
            bene: false,
            frase: modulo
                ? `Le caselle spente sono i multipli di ${modulo}: nel triangolo compaiono altri triangoli.`
                : `Per arrivare qui servono ${n} passi, di cui ${k} a destra: si può fare in ${n0(c)} modi.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ n, k, modulo } = conf);
            corsaN.scrivi(n);
            corsaK.scrivi(k);
            corsaM.scrivi(modulo);
        },
        tocca([x, y]) {
            const i = Math.floor((y - ALTO) / passo()),
                j = Math.round((x - LARGO / 2) / larga() + i / 2);
            if (i < 0 || i > righe() || j < 0 || j > i) return;
            [n, k] = [i, j];
            corsaN.scrivi(n);
            corsaK.scrivi(k);
        },
        scritta: () => `\\binom{${n}}{${k}}=${binomiale(n, k)}`,
        stato: () => ({ n, k, modulo, valore: binomiale(n, k) })
    };
}
