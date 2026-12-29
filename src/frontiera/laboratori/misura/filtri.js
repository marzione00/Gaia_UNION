/** Fotoni che attraversano filtri polarizzatori in fila: ogni filtro è una misura, e chi passa esce con la direzione del
 * filtro. Aggiungerne uno può far passare più luce. */
import { proiezioni } from '../../quantistica.js';
import { casella, el, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Misure successive con filtri polarizzatori';
export const predefiniti = { stato: 0, filtri: [45, 90], tolti: [] };
const NOMI = ['primo filtro', 'secondo filtro', 'terzo filtro'],
    MASSIMO = NOMI.length;

export function apri(q) {
    const { conf } = q;
    let filtri, tolti;
    const copia = () => {
        filtri = [...conf.filtri];
        tolti = new Set(conf.tolti);
    };
    copia();
    const corse = NOMI.map((nome, k) =>
            q.corsa(nome, filtri[k] ?? 0, {
                min: 0,
                max: 180,
                passo: 5,
                scritto: v => `${v}°`,
                al: v => (filtri[k] = v)
            })
        ),
        spunte = el('div', { class: 'lab-riga' });
    q.aggiungi(spunte);
    const veste = () => {
        corse.forEach((c, k) => (c.nodo.hidden = k >= conf.filtri.length));
        spunte.replaceChildren(
            ...conf.filtri.map((_, k) =>
                casella(`togli il ${NOMI[k]}`, tolti.has(k), v => {
                    if (v) tolti.add(k);
                    else tolti.delete(k);
                    q.mostra();
                })
            )
        );
    };
    veste();
    const conti = () => {
        let [p, qui] = [1, conf.stato];
        return filtri.slice(0, conf.filtri.length).flatMap((f, k) => {
            if (tolti.has(k)) return [];
            const passa = proiezioni(qui, f)[0];
            p *= passa;
            qui = f;
            return [{ k, f, passa, p }];
        });
    };
    return {
        disegna() {
            const T = conti(),
                largo = 380 / (MASSIMO + 1),
                x = k => 40 + (k + 1) * largo,
                asta = (cx, gradi, classe, r = 34) => {
                    const a = (gradi * Math.PI) / 180;
                    return sv('line', {
                        x1: cx - r * Math.sin(a),
                        y1: 120 + r * Math.cos(a),
                        x2: cx + r * Math.sin(a),
                        y2: 120 - r * Math.cos(a),
                        class: classe
                    });
                },
                fascio = (da, a, p) =>
                    p > 1e-6
                        ? sv('rect', {
                              x: da,
                              y: 120 - 13 * Math.sqrt(p),
                              width: a - da,
                              height: 26 * Math.sqrt(p),
                              class: 'fascio-q'
                          })
                        : null,
                tappe = [{ x: 14, p: 1 }, ...T.map(t => ({ x: x(t.k), p: t.p })), { x: 446 }],
                fine = T.at(-1)?.p ?? 1;
            q.conti([
                ...T.map(t => [`passano il ${NOMI[t.k]}, di quelli che ci arrivano`, percento(t.passa)]),
                ['escono, di tutti i fotoni', percento(fine)]
            ]);
            return {
                figura: [
                    ...tappe.slice(0, -1).map((t, k) => fascio(t.x, tappe[k + 1].x, t.p)),
                    asta(26, conf.stato, 'luce-q', 20),
                    ...T.flatMap(t => [
                        sv('ellipse', { cx: x(t.k), cy: 120, rx: 17, ry: 44, class: 'filtro-q' }),
                        asta(x(t.k), t.f, 'asse-filtro'),
                        sv('text', { x: x(t.k), y: 190, class: 'tacca nome-tappa' }, `${t.f}°`),
                        sv('text', { x: x(t.k), y: 208, class: 'tacca' }, percento(t.p))
                    ]),
                    sv('text', { x: 14, y: 50, class: 'tacca sinistra' }, `fotoni polarizzati a ${conf.stato}°`)
                ],
                alto: 224,
                bene: fine < 1e-6,
                frase: !T.length
                    ? 'Senza filtri passano tutti.'
                    : fine < 1e-6
                      ? 'Buio completo: l’ultimo filtro è perpendicolare alla direzione con cui i fotoni ci arrivano.'
                      : T.length > 1
                        ? 'Ogni filtro rimette i fotoni nella propria direzione: conta soltanto l’angolo con il filtro precedente.'
                        : 'Passa una quota uguale al quadrato del coseno dell’angolo.'
            };
        },
        riparti() {
            copia();
            corse.forEach((c, k) => c.scrivi(filtri[k] ?? 0));
            veste();
        },
        stato: () => ({ filtri: [...filtri], tolti: [...tolti], escono: conti().at(-1)?.p ?? 1 })
    };
}
