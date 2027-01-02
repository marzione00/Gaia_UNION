/** I conti di una pila di filtri: quanto è grande ogni mappa, quanti pesi servono, quanta immagine vede un quadretto. */
import { numero } from '../../calcolo.js';
import { misura } from '../../neurali.js';
import { casella, el, sv } from '../comune.js';
import { tabellina } from '../punti.js';

export const titolo = 'Dimensioni, pesi e zona vista degli strati';
export const predefiniti = { lato: 32, canali: 3, strati: 3, k: 3, quanti: 16, riduci: false };
const intero = n => numero(n, 0);

export function apri(q) {
    const { conf } = q;
    let { strati, k, riduci } = conf;
    const cs = q.corsa('strati di filtri', strati, { min: 1, max: 6, al: v => (strati = v) }),
        ck = q.corsa('lato di ogni filtro', k, { min: 3, max: 7, passo: 2, al: v => (k = v) }),
        spunta = casella('Dimezzare la mappa dopo ogni strato', riduci, v => {
            riduci = v;
            q.mostra();
        }),
        tabella = q.aggiungi(el('div'), 'sotto');
    q.aggiungi(spunta);
    const pila = () => {
        const s = [];
        for (let i = 0; i < strati; i++) {
            s.push({ tipo: 'filtri', k, quanti: conf.quanti * 2 ** Math.min(i, 3), bordo: (k - 1) / 2 });
            if (riduci && i < strati - 1 && conf.lato / 2 ** (i + 1) >= 2) s.push({ tipo: 'riduci', k: 2 });
        }
        return misura({ alto: conf.lato, largo: conf.lato, canali: conf.canali }, s);
    };
    const riassunto = () => {
        const M = pila(),
            filtri = M.filter(m => m.tipo === 'filtri'),
            primo = filtri[0],
            somma = v => v.reduce((a, b) => a + b, 0);
        return {
            M,
            pesi: somma(M.map(m => m.pesi)),
            conti: somma(M.map(m => m.conti)),
            vede: M.at(-1).vede,
            densa: (conf.lato ** 2 * conf.canali + 1) * primo.dopo.reduce((a, b) => a * b, 1),
            primo: primo.pesi
        };
    };
    return {
        disegna() {
            const { M, pesi, conti, vede, densa, primo } = riassunto(),
                largo = 190,
                u = largo / conf.lato,
                viste = M.filter(m => m.tipo === 'filtri').map(m => m.vede);
            q.conti([
                ['pesi in tutto', intero(pesi)],
                ['moltiplicazioni per immagine', intero(conti)],
                ['pesi del primo strato', intero(primo)],
                ['pesi dello stesso strato, se denso', intero(densa)]
            ]);
            tabella.replaceChildren(
                tabellina(
                    ['strato', 'mappa', 'mappe', 'pesi', 'vede'],
                    M.map(m => [
                        m.tipo === 'filtri' ? `filtri ${k} × ${k}` : 'dimezza',
                        `${m.dopo[0]} × ${m.dopo[1]}`,
                        String(m.dopo[2]),
                        intero(m.pesi),
                        `${m.vede} × ${m.vede}`
                    ])
                )
            );
            return {
                figura: [
                    sv('rect', { x: 24, y: 34, width: largo, height: largo, class: 'foglio-cifra' }),
                    ...viste.toReversed().map((v, i) => {
                        const l = v * u,
                            m = 24 + largo / 2 - l / 2;
                        return sv('rect', {
                            x: m.toFixed(1),
                            y: (m + 10).toFixed(1),
                            width: l.toFixed(1),
                            height: l.toFixed(1),
                            class: `vista-strato ${i ? '' : 'ultima'}`
                        });
                    }),
                    sv('text', { x: 24, y: 24, class: 'tacca sinistra' }, `immagine, ${conf.lato} × ${conf.lato}`),
                    sv(
                        'text',
                        { x: 24, y: 244, class: 'tacca sinistra' },
                        'zona vista da un quadretto, strato per strato'
                    ),
                    ...viste.map((v, i) =>
                        sv('text', { x: 250, y: 52 + i * 24, class: 'tacca sinistra' }, `strato ${i + 1}: ${v} × ${v}`)
                    )
                ],
                alto: 256,
                bene: vede >= conf.lato,
                frase:
                    vede >= conf.lato
                        ? 'Un quadretto dell’ultima mappa vede l’immagine intera.'
                        : `Un quadretto dell’ultima mappa vede una zona di ${vede} per ${vede}.`
            };
        },
        riparti() {
            ({ strati, k, riduci } = conf);
            cs.scrivi(strati);
            ck.scrivi(k);
            spunta.querySelector('input').checked = riduci;
        },
        stato: () => {
            const { pesi, conti, vede, densa, primo } = riassunto();
            return { strati, k, riduci, pesi, conti, vede, densa, primo };
        }
    };
}
