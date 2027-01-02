/** Un indirizzo virtuale diventa fisico: la parte alta sceglie una riga della tabella delle pagine, la parte bassa passa
 * com'è. */
import { traduci } from '../../sistemi.js';
import { freccia, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Traduzione degli indirizzi virtuali';
export const predefiniti = { tabella: [5, 2, null, 7, 0, null, 3, null], scarto: 4, indirizzo: 27, quadri: 8 };
const ALTO = 340,
    RIGA = 31;

export function apri(q) {
    const { conf } = q;
    let { indirizzo } = conf;
    const corsa = q.corsa('indirizzo del programma', indirizzo, {
        min: 0,
        max: conf.tabella.length * 2 ** conf.scarto - 1,
        al: v => (indirizzo = v)
    });
    function disegna() {
        const T = conf.tabella,
            S = conf.scarto,
            { pagina, dentro, quadro, fisico } = traduci(indirizzo, T, S),
            alti = Math.log2(T.length),
            bit = indirizzo.toString(2).padStart(alti + S, '0'),
            fuori = fisico === null ? null : fisico.toString(2).padStart(Math.log2(conf.quadri) + S, '0'),
            lato = 25,
            y = k => 74 + k * RIGA;
        const fila = (b, x0, y0, taglio) =>
            [...b].map((v, k) =>
                sv(
                    'g',
                    { class: `bit ${v === '1' ? 'acceso' : ''} tinta-${k < taglio ? 1 : 0}` },
                    sv('rect', { x: x0 + k * lato + 1, y: y0, width: lato - 2, height: 28, rx: 4 }),
                    sv('text', { x: x0 + (k + 0.5) * lato, y: y0 + 19.5, class: 'cifra' }, v)
                )
            );
        q.conti([
            ['pagina', `${pagina}, i primi ${alti} bit`],
            ['posto nella pagina', `${dentro}, gli ultimi ${S} bit`],
            ['quadro', quadro === null ? 'manca' : String(quadro)],
            ['indirizzo fisico', fisico === null ? 'per ora nessuno' : `${quadro} × ${2 ** S} + ${dentro} = ${fisico}`]
        ]);
        const xT = 96,
            wT = 92,
            xM = LARGO - 118;
        return {
            figura: [
                sv('text', { x: 14, y: 20, class: 'nome-dati' }, 'indirizzo del programma'),
                fila(bit, 14, 28, alti),
                sv('text', { x: LARGO - 14, y: 20, class: 'nome-dati destra' }, 'indirizzo in memoria'),
                fuori && fila(fuori, LARGO - 14 - fuori.length * lato, 28, Math.log2(conf.quadri)),
                T.map((f, p) =>
                    sv(
                        'g',
                        { class: `riga-pagine ${p === pagina ? 'qui' : ''} ${f === null ? 'assente' : ''}` },
                        sv('text', { x: xT - 10, y: y(p) + 20, class: 'nome-dati destra' }, `pagina ${p}`),
                        sv('rect', { x: xT, y: y(p), width: wT, height: RIGA - 4, rx: 5 }),
                        sv(
                            'text',
                            { x: xT + wT / 2, y: y(p) + 19, class: 'centro' },
                            f === null ? 'su disco' : `quadro ${f}`
                        )
                    )
                ),
                Array.from({ length: conf.quadri }, (_, f) =>
                    sv(
                        'g',
                        {
                            class: `riga-pagine quadro-fisico ${f === quadro ? 'qui' : ''} ${T.includes(f) ? '' : 'assente'}`
                        },
                        sv('rect', { x: xM, y: y(f), width: 104, height: RIGA - 4, rx: 5 }),
                        sv(
                            'text',
                            { x: xM + 52, y: y(f) + 19, class: 'centro' },
                            T.includes(f) ? `pagina ${T.indexOf(f)}` : 'altri'
                        )
                    )
                ),
                quadro !== null &&
                    freccia(xT + wT + 6, y(pagina) + 14, xM - 6, y(quadro) + 14, { classe: 'legame vivo', testa: 11 })
            ],
            alto: ALTO - (8 - Math.max(T.length, conf.quadri)) * RIGA,
            bene: false,
            frase:
                quadro === null
                    ? `La pagina ${pagina} è rimasta su disco: il processore si ferma, il sistema la carica, poi l’istruzione si ripete.`
                    : `La pagina ${pagina} sta nel quadro ${quadro}. Il posto nella pagina resta ${dentro}.`,
            toccato: {
                valori(svg, evento) {
                    const [x, py] = toccato(svg, evento),
                        p = Math.floor((py - 74) / RIGA);
                    return x < xT + wT && p >= 0 && p < T.length ? p : null;
                }
            }
        };
    }
    return {
        disegna,
        riparti() {
            ({ indirizzo } = conf);
            corsa.scrivi(indirizzo);
        },
        tocca(p) {
            indirizzo = p * 2 ** conf.scarto + (indirizzo % 2 ** conf.scarto);
            corsa.scrivi(indirizzo);
        },
        stato: () => ({ indirizzo, ...traduci(indirizzo, conf.tabella, conf.scarto) })
    };
}
