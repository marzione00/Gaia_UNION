/** L'algoritmo di Euclide in figura: da un rettangolo si tolgono i quadrati più grandi possibile, finché l'ultimo
 * quadrato lo riempie esattamente. */
import { euclide } from '../../discreta.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Algoritmo di Euclide: costruzione geometrica';
export const predefiniti = { a: 30, b: 21 };

/** Il nome del massimo comune divisore nelle formule, diverso nelle due lingue. */
const SIGLA = 'MCD';

export function apri(q) {
    const { conf } = q;
    let { a, b } = conf;
    const corsaA = q.corsa('base', a, { min: 1, max: 90, al: v => (a = v) }),
        corsaB = q.corsa('altezza', b, { min: 1, max: 90, al: v => (b = v) });

    /** I quadrati, ciascuno con il passo dell'algoritmo che lo ha tolto. */
    function quadrati() {
        const elenco = [];
        let [x, y, w, h, passo] = [0, 0, a, b, 0];
        while (w && h) {
            const lato = Math.min(w, h);
            elenco.push({ x, y, lato, passo });
            if (w > h) {
                x += lato;
                w -= lato;
                if (w < h) passo++;
            } else {
                y += lato;
                h -= lato;
                if (h < w) passo++;
            }
        }
        return elenco;
    }
    function disegna() {
        const { passi, d, x, y } = euclide(a, b),
            scala = Math.min((LARGO - 30) / a, 272 / b),
            [x0, y0] = [(LARGO - a * scala) / 2, 14 + (272 - b * scala) / 2],
            elenco = quadrati(),
            segno = v => (v < 0 ? `− ${-v}` : `+ ${v}`);
        q.conti([
            ...passi.map(p => [`${p.a} = ${p.q} · ${p.b} + ${p.r}`, p.r ? `resto ${p.r}` : 'finito']),
            ['massimo comune divisore', String(d)],
            ['come combinazione', `${d} = ${x < 0 ? `−${-x}` : x} · ${a} ${segno(y)} · ${b}`]
        ]);
        return {
            figura: elenco.map(({ x: i, y: j, lato, passo }, k) =>
                sv('rect', {
                    x: (x0 + i * scala).toFixed(1),
                    y: (y0 + j * scala).toFixed(1),
                    width: (lato * scala).toFixed(1),
                    height: (lato * scala).toFixed(1),
                    class: `quadro tinta-${passo % 6}${lato === elenco.at(-1).lato && k >= elenco.length - passi.at(-1).q ? ' ultimo' : ''}`
                })
            ),
            bene: d === 1,
            frase:
                d === 1
                    ? `L’ultimo quadrato ha lato 1: ${a} e ${b} sono primi fra loro.`
                    : `L’ultimo quadrato ha lato ${d}: è la piastrella più grande che riveste tutto il rettangolo ${a} × ${b}.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ a, b } = conf);
            corsaA.scrivi(a);
            corsaB.scrivi(b);
        },
        scritta: () => `\\operatorname{${SIGLA}}(${a},${b})=${euclide(a, b).d}`,
        stato: () => ({ a, b, ...euclide(a, b), quadrati: quadrati().length })
    };
}
