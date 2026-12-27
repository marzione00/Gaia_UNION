/** Un albero di domande disegnato dall'alto in basso: le foglie si dividono la larghezza, ogni nodo sta sopra i suoi rami. */
import { numero } from '../../calcolo.js';
import { altezzaDi, foglie } from '../../apprendimento.js';
import { sv } from '../comune.js';
import { TINTE } from '../punti.js';

/** Quante foglie stanno nella larghezza con la domanda ancora leggibile. */
const LEGGIBILI = 6;

export function disegnaAlbero(radice, { x0, x1, y0, y1, nomi, segnata = null }) {
    const F = foglie(radice),
        passo = (x1 - x0) / F.length,
        alto = (y1 - y0) / Math.max(1, altezzaDi(radice)),
        parla = F.length <= LEGGIBILI,
        posto = new Map(F.map((f, i) => [f, x0 + (i + 0.5) * passo])),
        figli = [],
        nodi = [];
    const visita = (N, livello) => {
        const y = y0 + livello * alto;
        if (N.si) {
            const [a, b] = [visita(N.si, livello + 1), visita(N.no, livello + 1)];
            posto.set(N, (a.x + b.x) / 2);
            for (const f of [a, b])
                figli.push(
                    sv('line', { x1: posto.get(N), y1: y, x2: f.x, y2: f.y, class: `ramo${f.vivo ? ' vivo' : ''}` })
                );
            const vivo = a.vivo || b.vivo;
            if (parla)
                nodi.push(
                    sv(
                        'text',
                        { x: posto.get(N).toFixed(1), y: y - 9, class: `tacca domanda${vivo ? ' viva' : ''}` },
                        `${nomi[N.variabile]} ≤ ${numero(N.soglia, 2)}`
                    )
                );
            nodi.push(sv('circle', { cx: posto.get(N), cy: y, r: 4, class: `giunto${vivo ? ' vivo' : ''}` }));
            return { x: posto.get(N), y, vivo };
        }
        const x = posto.get(N),
            r = Math.max(3.5, Math.min(11, passo / 2 - 2)),
            vivo = N === segnata;
        nodi.push(
            sv('circle', { cx: x.toFixed(1), cy: y, r, class: `dato ${TINTE[N.classe]}${vivo ? ' votante' : ''}` }),
            passo > 26 ? sv('text', { x: x.toFixed(1), y: y + r + 13, class: 'tacca' }, N.conteggi.join(':')) : null
        );
        return { x, y, vivo };
    };
    visita(radice, 0);
    return [...figli, ...nodi];
}
