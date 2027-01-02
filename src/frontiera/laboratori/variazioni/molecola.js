/** La molecola di idrogeno su un qubit: un angolo decide quanto si mescolano le due configurazioni, e l'energia media sta
 * sempre sopra quella vera. */
import { numero } from '../../calcolo.js';
import { angoloMigliore, energiaMolecola, idrogeno, PRECISIONE_CHIMICA } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Molecola di idrogeno: energia e stato di prova';
export const predefiniti = { distanza: 0.75, gradi: 0 };
const [VICINI, LONTANI] = [0.4, 3],
    FONDO = [-1.2, -0.6];
const CURVE = Array.from({ length: 53 }, (_, k) => {
    const d = VICINI + (k * (LONTANI - VICINI)) / 52;
    return [d, idrogeno(d)];
});

export function apri(q) {
    const { conf } = q;
    let { distanza, gradi } = conf;
    const cd = q.corsa('distanza fra i nuclei', distanza, {
            min: VICINI,
            max: LONTANI,
            passo: 0.05,
            scritto: v => `${numero(v, 2)} Å`,
            al: v => (distanza = v)
        }),
        cg = q.corsa('angolo θ dello stato di prova', gradi, {
            min: -180,
            max: 180,
            scritto: v => `${numero(v, 0)}°`,
            al: v => (gradi = v)
        }),
        conto = () => {
            const m = idrogeno(distanza),
                theta = (gradi * Math.PI) / 180;
            return { m, theta, energia: energiaMolecola(m, theta), scarto: energiaMolecola(m, theta) - m.esatta };
        };
    return {
        disegna() {
            const { m, theta, energia, scarto } = conto(),
                E = new Piano([-180, 180], [-1.2, 1], { alto: 40, basso: 232, sinistra: 48, destra: 214 }),
                D = new Piano([VICINI, LONTANI], FONDO, { alto: 40, basso: 232, sinistra: 284, destra: 444 }),
                dentro = p => p.filter(([, y]) => y <= FONDO[1] && y >= FONDO[0]);
            q.conti([
                ['energia media', `${numero(energia, 4)} hartree`],
                ['energia vera del modello', `${numero(m.esatta, 4)} hartree`],
                ['distanza dal vero', `${numero(1000 * scarto, 2)} millesimi`],
                ['probabilità della seconda configurazione', numero(Math.sin(theta / 2) ** 2, 4)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 22, class: 'tacca sinistra' }, 'energia, secondo l’angolo'),
                    ...quote(E, [-1, 0, 1], v => numero(v, 0)),
                    E.orizzontale(m.esatta, 'limite-q vera'),
                    E.curva(g => energiaMolecola(m, (g * Math.PI) / 180), 'spezzata uno'),
                    pallino({ x: E.X(gradi), y: E.Y(energia), r: 6 }, 'due'),
                    ...assi(E, { segni: [-180, 0, 180], scrivi: v => `${v}°` }),
                    sv('text', { x: 250, y: 22, class: 'tacca sinistra' }, 'energia, secondo la distanza'),
                    ...quote(D, [-1.2, -1, -0.8, -0.6], v => numero(v, 1)),
                    D.spezzata(dentro(CURVE.map(([d, c]) => [d, c.esatta])), 'spezzata uno'),
                    D.spezzata(dentro(CURVE.map(([d, c]) => [d, c.media])), 'spezzata grigia'),
                    energia <= FONDO[1] ? pallino({ x: D.X(distanza), y: D.Y(energia), r: 6 }, 'due') : null,
                    ...assi(D, { segni: [1, 2, 3], scrivi: v => `${v} Å` }),
                    sv('text', { x: 444, y: 266, class: 'tacca destra nome-uno' }, 'linea piena: vera'),
                    sv('text', { x: 444, y: 282, class: 'tacca destra' }, 'grigia: θ = 0, un orbitale solo')
                ],
                alto: 292,
                bene: scarto < PRECISIONE_CHIMICA,
                frase:
                    scarto < PRECISIONE_CHIMICA
                        ? 'Precisione chimica raggiunta: lo scarto è sotto 1,6 millesimi di hartree.'
                        : Math.abs(gradi) < 1
                          ? 'Con θ = 0 i due elettroni stanno nello stesso orbitale: va bene da vicino, malissimo da lontano.'
                          : 'L’energia media sta sopra quella vera. Muovi l’angolo per scendere: sotto la linea tratteggiata è impossibile andare.'
            };
        },
        riparti() {
            ({ distanza, gradi } = conf);
            cd.scrivi(distanza);
            cg.scrivi(gradi);
        },
        stato: () => ({
            distanza,
            gradi,
            scarto: conto().scarto,
            migliore: (angoloMigliore(idrogeno(distanza)) * 180) / Math.PI
        })
    };
}
