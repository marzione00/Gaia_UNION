/** Un transmon: i livelli dentro la sua conca, che salgono con passi sempre più corti, e un impulso che dovrebbe usarne due
 * soli. Se è troppo breve ne tocca un terzo. */
import { numero } from '../../calcolo.js';
import { impulso, transmon } from '../../quantistica.js';
import { sv } from '../comune.js';
import { aDieci } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Transmon: livelli di energia e impulsi';
export const predefiniti = { rapporto: 50, durata: 12 };
/** L'energia di carica, in gigahertz: resta ferma, e il rapporto cambia la giunzione. */
export const CARICA = 0.25;
const DURATE = Array.from({ length: 19 }, (_, k) => 4 + 2 * k),
    piccolo = p => (p > 1e-3 ? percento(p, 2) : aDieci(Math.log10(Math.max(p, 1e-12)), 1));

export function apri(q) {
    const { conf } = q;
    let { rapporto, durata } = conf,
        // le curve costano: si rifanno soltanto quando cambia il transmon
        fatto = null;
    const cr = q.corsa('energia della giunzione, divisa per quella di carica', rapporto, {
            min: 2,
            max: 100,
            al: v => (rapporto = v)
        }),
        cd = q.corsa('durata dell’impulso', durata, {
            min: 4,
            max: 40,
            scritto: v => `${numero(v, 0)} ns`,
            al: v => (durata = v)
        }),
        /** Con pochi passi, che bastano a un disegno. */
        corri = (d, a) => impulso(d, a, Math.max(200, 12 * d)),
        T = () => {
            if (fatto?.rapporto !== rapporto) {
                const t = transmon(rapporto * CARICA, CARICA);
                fatto = { rapporto, ...t, curve: DURATE.map(d => [d, corri(d, t.anarmonia)]) };
            }
            return fatto;
        };
    return {
        disegna() {
            const t = T(),
                [, uno, due] = corri(durata, t.anarmonia),
                EJ = rapporto * CARICA,
                cima = Math.max(EJ, t.livelli[3]) + 0.6,
                P = new Piano([-Math.PI, Math.PI], [-EJ - 0.4, cima], {
                    alto: 34,
                    basso: 252,
                    sinistra: 20,
                    destra: 214
                }),
                F = new Piano([4, 40], [-6, 0], { alto: 34, basso: 252, sinistra: 274, destra: 432 }),
                log = p => Math.max(-6, Math.log10(Math.max(p, 1e-12))),
                conca = Array.from({ length: 81 }, (_, k) => {
                    const x = -Math.PI + (k * Math.PI) / 40;
                    return [x, -EJ * Math.cos(x)];
                });
            q.conti([
                ['salto da 0 a 1', `${numero(t.f01, 2)} GHz`],
                ['salto da 1 a 2', `${numero(t.f12, 2)} GHz`],
                ['differenza fra i due', `${numero(1000 * t.anarmonia, 0)} MHz`],
                [
                    'quanto il salto balla con le cariche vicine',
                    `${numero(1000 * t.balla, t.balla < 0.001 ? 3 : 0)} MHz`
                ],
                ['arrivati in 1', percento(uno, 2)],
                ['fuggiti in 2', piccolo(due)]
            ]);
            return {
                figura: [
                    sv('text', { x: 20, y: 20, class: 'tacca sinistra' }, 'energia, secondo la fase'),
                    P.spezzata(conca, 'spezzata cinque'),
                    ...t.livelli.map((E, k) => {
                        const m = E < EJ ? Math.acos(Math.max(-1, -E / EJ)) : Math.PI;
                        return P.linea([-m, E], [m, E], `livello-q ${k < 2 ? 'uno' : ''}`);
                    }),
                    ...t.livelli.map((E, k) =>
                        k === 3 ? null : sv('text', { x: 117, y: P.Y(E) - 4, class: 'tacca' }, String(k))
                    ),
                    sv('text', { x: 250, y: 20, class: 'tacca sinistra' }, 'errore, secondo la durata'),
                    ...quote(F, [-6, -4, -2, 0], v => aDieci(v)),
                    F.spezzata(
                        t.curve.map(([d, p]) => [d, log(1 - p[1])]),
                        'spezzata uno'
                    ),
                    F.spezzata(
                        t.curve.map(([d, p]) => [d, log(p[2])]),
                        'spezzata due'
                    ),
                    pallino({ x: F.X(durata), y: F.Y(log(1 - uno)), r: 5 }, 'uno'),
                    pallino({ x: F.X(durata), y: F.Y(log(due)), r: 5 }, 'due'),
                    ...assi(F, { segni: [10, 20, 30, 40], scrivi: v => `${v} ns` }),
                    sv('text', { x: 444, y: 52, class: 'tacca destra nome-uno' }, 'errore in tutto'),
                    sv('text', { x: 444, y: 70, class: 'tacca destra nome-due' }, 'fuga in 2')
                ],
                alto: 284,
                bene: 1 - uno < 0.01 && t.balla < 0.001,
                frase:
                    t.balla > 0.01
                        ? 'La giunzione è troppo debole: il salto cambia con ogni carica vagante, e il qubit perde il tempo in fretta.'
                        : due > 0.01
                          ? 'L’impulso è così breve che contiene anche la frequenza del secondo salto: parte dello stato fugge in 2.'
                          : 'I livelli 0 e 1 lavorano da soli, e l’errore cala allungando l’impulso.'
            };
        },
        riparti() {
            ({ rapporto, durata } = conf);
            cr.scrivi(rapporto);
            cd.scrivi(durata);
        },
        stato: () => ({ rapporto, durata, anarmonia: T().anarmonia, arrivo: corri(durata, T().anarmonia) })
    };
}
