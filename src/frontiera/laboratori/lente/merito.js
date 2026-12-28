/** Dalla media di tutti alla risposta per una persona: quanto merito tocca a ogni misura, in un ordine di arrivo o nella media
 * di tutti gli ordini. */
import { modelloTitanic, ordini, arrivi, shapley } from '../../neurali.js';
import { numero } from '../../calcolo.js';
import { el, scelta, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Lente: dividere il merito di una risposta';
export const predefiniti = { chi: [2, 1, 0], ordine: 0 };
const CLASSI = ['prima classe', 'seconda classe', 'terza classe', 'equipaggio'];
const SESSI = ['uomo', 'donna'];
const ETA = ['adulto', 'bambino'];
const VOCI = ['classe', 'sesso', 'età'];
const ORDINI = ordini(3);
const punti = v => `${v < 0 ? '−' : '+'}${numero(100 * Math.abs(v), 1)}`;
/** I conti per una persona: il valore di ogni insieme di misure, i contributi in ogni ordine e la loro media. */
export function merito(chi) {
    const { modello, gioco, gruppi } = modelloTitanic(),
        vale = gioco(chi),
        g = gruppi.find(x => x.chi.join() === chi.join());
    return {
        base: vale(0),
        risposta: modello(chi),
        media: shapley(vale, 3),
        perOrdine: ORDINI.map(o => arrivi(vale, o)),
        quanti: g?.quanti ?? 0,
        salvi: g?.salvi ?? 0
    };
}

export function apri(q) {
    const { conf } = q;
    let chi = [...conf.chi],
        ordine = conf.ordine;
    const nomi = ORDINI.map(o => o.map(j => VOCI[j]).join(', '));
    const menu = [CLASSI, SESSI, ETA].map((voci, j) =>
            scelta(
                ['Classe', 'Sesso', 'Età'][j],
                voci.map((v, k) => [k, v]),
                chi[j],
                v => {
                    chi[j] = +v;
                    q.mostra();
                }
            )
        ),
        arrivo = scelta(
            'Ordine di arrivo',
            [[0, 'media dei sei ordini'], ...nomi.map((n, k) => [k + 1, n])],
            ordine,
            v => {
                ordine = +v;
                q.mostra();
            }
        );
    q.aggiungi(el('div', { class: 'lab-riga' }, ...menu, arrivo));
    return {
        disegna() {
            const M = merito(chi),
                parti = ordine ? M.perOrdine[ordine - 1] : M.media,
                fila = ordine ? ORDINI[ordine - 1] : [0, 1, 2],
                X = v => 120 + 300 * v,
                nome = [CLASSI[chi[0]], SESSI[chi[1]], ETA[chi[2]]];
            let qui = M.base;
            q.conti([
                ['risposta media su tutte le persone', percento(M.base)],
                ['risposta per questa persona', percento(M.risposta)],
                ...VOCI.map((v, j) => [`merito di: ${v}`, `${punti(parti[j])} punti`]),
                ['persone come questa a bordo', M.quanti ? `${M.quanti}, salve ${M.salvi}` : 'nessuna']
            ]);
            const riga = (k, a, b, etichetta, classe) => {
                const y = 40 + k * 42;
                return [
                    sv('text', { x: 112, y: y + 17, class: 'tacca destra' }, etichetta),
                    sv('rect', {
                        x: Math.min(X(a), X(b)).toFixed(1),
                        y: y + 2,
                        width: Math.max(1.5, Math.abs(X(b) - X(a))).toFixed(1),
                        height: 22,
                        rx: 3,
                        class: `quota ${classe}`
                    }),
                    sv(
                        'text',
                        { x: Math.max(X(a), X(b)) + 7, y: y + 17, class: 'tacca sinistra' },
                        classe === 'uno' ? percento(b) : punti(b - a)
                    )
                ];
            };
            const righe = [riga(0, 0, M.base, 'media di tutti', 'uno')];
            fila.forEach((j, k) => {
                righe.push(riga(k + 1, qui, qui + parti[j], nome[j], parti[j] < 0 ? 'cinque' : 'tre'));
                qui += parti[j];
            });
            righe.push(riga(4, 0, M.risposta, 'questa persona', 'uno'));
            const capo = parti.map(Math.abs).indexOf(Math.max(...parti.map(Math.abs)));
            return {
                figura: [
                    sv(
                        'text',
                        { x: 120, y: 22, class: 'tacca sinistra' },
                        'probabilità di salvarsi secondo il modello'
                    ),
                    ...[0.25, 0.5, 0.75, 1].map(v =>
                        sv('line', { x1: X(v), x2: X(v), y1: 34, y2: 250, class: 'fine' })
                    ),
                    ...righe.flat(),
                    ...[0, 0.25, 0.5, 0.75, 1].map(v => sv('text', { x: X(v), y: 268, class: 'tacca' }, percento(v, 0)))
                ],
                alto: 280,
                frase: ordine
                    ? 'In un ordine solo chi arriva prima prende il merito che divide con chi arriva dopo.'
                    : `Nella media dei sei ordini pesa di più: ${nome[capo]}, ${punti(parti[capo])} punti.`
            };
        },
        riparti() {
            chi = [...conf.chi];
            ordine = conf.ordine;
            menu.forEach((m, j) => (m.querySelector('select').value = String(chi[j])));
            arrivo.querySelector('select').value = String(ordine);
        },
        stato: () => {
            const M = merito(chi);
            return {
                chi,
                ordine,
                base: M.base,
                risposta: M.risposta,
                parti: ordine ? M.perOrdine[ordine - 1] : M.media
            };
        }
    };
}
