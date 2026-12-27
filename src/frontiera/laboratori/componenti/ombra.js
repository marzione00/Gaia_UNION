/** Una nuvola vista di profilo: l'asse gira, i punti cadono sull'asse, e la varianza delle ombre dice quanto si vede. */
import { componenti, macchie, PETALI, varianzaLungo } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { media } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi, pallino, percento } from '../punti.js';

export const titolo = 'Componenti principali: l’ombra più lunga';
export const predefiniti = { dati: 'petali', gradi: 90 };

const centra = P => {
        const m = [0, 1].map(j => media(P.map(p => p[j])));
        return P.map(p => p.map((v, j) => v - m[j]));
    },
    /** Ogni nuvola con la metà del lato della sua finestra. */
    NUVOLE = {
        petali: [() => PETALI.flat(), 2.3],
        tonda: [() => macchie([{ centro: [0, 0], larga: [0.9, 0.9], quanti: 90 }], 12).flat(), 2.8],
        // un fiore in più, con la virgola dimenticata nella larghezza: 15 al posto di 1,5
        intruso: [() => [...PETALI.flat(), [4.5, 15]], 14]
    };
const giro = g => ((g % 180) + 180) % 180;

export function apri(q) {
    const { conf } = q;
    let { gradi } = conf,
        X,
        M,
        migliore;
    const prepara = () => {
        X = centra(NUVOLE[conf.dati][0]());
        M = componenti(X);
        migliore = giro((Math.atan2(M.assi[0][1], M.assi[0][0]) * 180) / Math.PI);
    };
    prepara();
    const c = q.corsa('direzione', gradi, { min: 0, max: 179, scritto: v => v + '°', al: v => (gradi = v) });
    return {
        disegna() {
            const m = NUVOLE[conf.dati][1],
                P = new Piano([-m, m], [-m, m], { alto: 8, basso: 288, sinistra: 8, destra: 288 }),
                t = (gradi * Math.PI) / 180,
                u = [Math.cos(t), Math.sin(t)],
                ombre = X.map(p => p[0] * u[0] + p[1] * u[1]),
                vista = varianzaLungo(X, gradi),
                tutta = M.valori[0] + M.valori[1],
                G = new Piano([0, 180], [0, tutta * 1.05], { alto: 40, basso: 230, sinistra: 330, destra: 446 }),
                scarto = Math.min(giro(gradi - migliore), giro(migliore - gradi));
            q.conti([
                ['varianza delle ombre', numero(vista, 3)],
                ['distanza media dall’asse, al quadrato', numero(tutta - vista, 3)],
                ['somma delle due', numero(tutta, 3)],
                ['ombra più lunga', `${numero(M.valori[0], 3)} a ${numero(migliore, 1)}°`],
                ['quota di varianza che si vede', percento(vista / tutta)]
            ]);
            return {
                figura: [
                    ...P.dentro(
                        P.linea([-2 * m * u[0], -2 * m * u[1]], [2 * m * u[0], 2 * m * u[1]], 'asse-ombra'),
                        ...X.map((p, i) => P.linea(p, [ombre[i] * u[0], ombre[i] * u[1]], 'filo-ombra')),
                        ...X.map(([x, y]) => pallino({ x: P.X(x), y: P.Y(y), r: 3.6 }, 'uno')),
                        ...ombre.map(s => pallino({ x: P.X(s * u[0]), y: P.Y(s * u[1]), r: 3 }, 'due'))
                    ),
                    sv('text', { x: 300, y: 24, class: 'tacca sinistra' }, 'varianza delle ombre'),
                    ...altezze(G, 4),
                    ...assi(G, { segni: [0, 90, 180], scrivi: v => v + '°' }),
                    G.curva(g => varianzaLungo(X, g), 'spezzata due', { passi: 90 }),
                    G.verticale(gradi, 'livella'),
                    pallino({ x: G.X(gradi), y: G.Y(vista), r: 5 }, 'due')
                ],
                bene: scarto < 1.6 && M.valori[0] > 1.5 * M.valori[1],
                toccato: P,
                frase:
                    M.valori[0] < 1.5 * M.valori[1]
                        ? 'Questa nuvola è quasi tonda: ogni direzione dà un’ombra lunga circa uguale, e nessun asse merita di essere preferito.'
                        : scarto < 1.6
                          ? `Ecco l’ombra più lunga: tiene ${percento(vista / tutta)} della varianza, e i fili verso l’asse sono i più corti possibile.`
                          : `A ${gradi}° l’ombra tiene ${percento(vista / tutta)} della varianza. Gira l’asse: ciò che l’ombra guadagna lo perdono i fili.`
            };
        },
        tocca([x, y]) {
            if (!x && !y) return;
            gradi = Math.round(giro((Math.atan2(y, x) * 180) / Math.PI)) % 180;
            c.scrivi(gradi);
            q.mostra();
        },
        riparti() {
            ({ gradi } = conf);
            prepara();
            c.scrivi(gradi);
        },
        stato: () => ({ gradi, migliore, vista: varianzaLungo(X, gradi), valori: M.valori })
    };
}
