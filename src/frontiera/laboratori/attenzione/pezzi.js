/** Dalle lettere ai pezzi: a ogni fusione la coppia di vicini più frequente diventa un pezzo solo, e le parole si accorciano. */
import { numero } from '../../calcolo.js';
import { fondi, parole, taglia, unisci } from '../../neurali.js';
import { el, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino } from '../punti.js';
import { aspetta, testo } from './testo.js';

export const titolo = 'Scomposizione in token: fusioni successive';
export const predefiniti = { parola: 'campionamento', fusioni: 60 };
const MASSIMO = 400;
let imparate = null;

/** Quanti pezzi servono in media per una parola del testo nuovo, dopo ogni fusione. */
function lunghezze(F, nuovo) {
    const quante = new Map();
    for (const p of parole(nuovo)) quante.set(p, (quante.get(p) ?? 0) + 1);
    let voci = [...quante].map(([p, n]) => [[...p, '_'], n]);
    const tot = voci.reduce((s, [, n]) => s + n, 0),
        media = () => voci.reduce((s, [p, n]) => s + p.length * n, 0) / tot,
        fuori = [media()];
    for (const { a, b } of F) {
        voci = voci.map(([p, n]) => [unisci(p, a, b), n]);
        fuori.push(media());
    }
    return fuori;
}
/** Le fusioni e le lunghezze si calcolano una volta sola. */
export function impara({ visto, nuovo }) {
    if (!imparate) {
        const F = fondi(visto, MASSIMO);
        imparate = {
            F,
            lunghe: lunghezze(F, nuovo),
            lettere: new Set([...parole(visto).join(''), '_']).size
        };
    }
    return imparate;
}

export function apri(q) {
    const { conf } = q;
    let { parola, fusioni } = conf;
    const cf = q.corsa('fusioni imparate', fusioni, { min: 0, max: MASSIMO, passo: 5, al: v => (fusioni = v) }),
        campo = el('input', {
            type: 'text',
            value: parola,
            maxlength: 24,
            autocomplete: 'off',
            spellcheck: 'false',
            oninput: () => {
                parola = parole(campo.value)[0] ?? '';
                q.mostra();
            }
        });
    q.aggiungi(el('label', { class: 'lab-scelta' }, 'Una parola a piacere', campo));
    const conti = () => {
        const T = testo(q.mostra);
        if (!T) return null;
        const I = impara(T);
        return { ...I, pezzi: parola ? taglia(parola, I.F.slice(0, fusioni)) : [] };
    };
    return {
        disegna() {
            const C = conti();
            if (!C) return aspetta();
            const { F, lunghe, lettere, pezzi } = C,
                P = new Piano([0, MASSIMO], [0, 6.2], { alto: 190, basso: 300 }),
                largo = 14.5;
            let x = 20;
            const ultime = F.slice(Math.max(0, fusioni - 6), fusioni);
            q.conti([
                ['pezzi di questa parola', String(pezzi.length)],
                ['pezzi diversi nel vocabolario', String(lettere + fusioni)],
                ['pezzi per parola, in un testo nuovo', numero(lunghe[fusioni], 2)]
            ]);
            return {
                figura: [
                    ...pezzi.flatMap((p, k) => {
                        const w = [...p].length * largo + 10,
                            y = 26,
                            g = [
                                sv('rect', {
                                    x,
                                    y,
                                    width: w,
                                    height: 34,
                                    rx: 6,
                                    class: `frammento ${k % 2 ? 'pari' : ''}`
                                }),
                                sv('text', { x: x + w / 2, y: y + 22, class: 'tacca lettere' }, p)
                            ];
                        x += w + 3;
                        return g;
                    }),
                    sv(
                        'text',
                        { x: 20, y: 90, class: 'tacca sinistra' },
                        'ultime fusioni, con quante volte la coppia compare'
                    ),
                    ...ultime.flatMap(({ a, b, quante }, k) => {
                        const u = 22 + (k % 3) * 146,
                            v = 112 + Math.floor(k / 3) * 26;
                        return [
                            sv('text', { x: u, y: v, class: 'tacca sinistra nome-tappa' }, `${a} + ${b}`),
                            sv('text', { x: u + 78, y: v, class: 'tacca sinistra' }, String(quante))
                        ];
                    }),
                    sv('text', { x: 52, y: 182, class: 'tacca sinistra' }, 'pezzi per parola nel testo nuovo'),
                    ...[2, 4, 6].flatMap(v => [
                        P.orizzontale(v, 'fine'),
                        sv('text', { x: P.sinistra - 6, y: P.Y(v) + 4, class: 'tacca destra' }, String(v))
                    ]),
                    ...assi(P, { segni: [0, 100, 200, 300, 400] }),
                    P.spezzata(
                        lunghe.map((v, k) => [k, v]),
                        'spezzata due'
                    ),
                    pallino({ x: P.X(fusioni), y: P.Y(lunghe[fusioni]), r: 5 }, 'due')
                ],
                alto: 326,
                frase: !pezzi.length
                    ? 'Scrivi una parola: verrà tagliata con le fusioni imparate finora.'
                    : fusioni
                      ? `«${parola}» si scrive con ${pezzi.length === 1 ? 'un pezzo solo' : `${pezzi.length} pezzi`}. Il segno _ chiude la parola.`
                      : 'Senza fusioni ogni lettera è un pezzo, più il segno _ che chiude la parola.'
            };
        },
        riparti() {
            ({ parola, fusioni } = conf);
            campo.value = parola;
            cf.scrivi(fusioni);
        },
        stato: () => {
            const C = conti();
            return { fusioni, parola, pezzi: C?.pezzi ?? [], media: C?.lunghe[fusioni] };
        }
    };
}
