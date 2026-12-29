/** Da quali colonne si ricavano le altre: si parte da alcune, e le dipendenze ne accendono di nuove finché possono. */
import { chiavi, chiusura, leggiDipendenza, violazioni } from '../../sistemi.js';
import { el, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Dipendenze funzionali: chiusura e chiavi';
export const predefiniti = {
    colonne: ['matricola', 'nome', 'corso', 'aula', 'voto'],
    dipendenze: ['matricola -> nome', 'corso -> aula', 'matricola, corso -> voto'],
    partenza: ['matricola']
};
const PER_RIGA = 3;

export function apri(q) {
    const { conf } = q;
    let partenza = new Set(conf.partenza);
    const elenco = el('ul', { class: 'lab-dipendenze' });
    q.aggiungi(elenco);

    function disegna() {
        const C = conf.colonne,
            D = conf.dipendenze.map(leggiDipendenza),
            { dentro, passi } = chiusura([...partenza], D),
            K = chiavi(C, D),
            V = violazioni(C, D),
            tutto = dentro.length === C.length,
            chiave = tutto && K.some(k => k.length === partenza.size && k.every(x => partenza.has(x)));
        elenco.replaceChildren(
            ...D.map((d, k) =>
                el(
                    'li',
                    { class: passi.some(p => p.k === k) ? 'usata' : '' },
                    el('span', {}, `${d.da.join(', ')} → ${d.a.join(', ')}`),
                    V.some(v => v.k === k) && el('small', {}, 'parte da colonne che da sole non sono una chiave')
                )
            )
        );
        q.conti([
            ['ricavate', dentro.filter(x => !partenza.has(x)).join(', ') || 'nessuna'],
            ['chiavi della tabella', K.map(k => `{${k.join(', ')}}`).join(' ')],
            [
                'forma',
                !V.length
                    ? 'ogni freccia parte da una chiave'
                    : V.some(v => v.terza)
                      ? 'dati ripetuti: da dividere'
                      : 'terza forma normale'
            ]
        ]);
        const w = (LARGO - 24) / PER_RIGA;
        return {
            figura: C.map((c, k) => {
                const x = 12 + (k % PER_RIGA) * w,
                    y = 20 + Math.floor(k / PER_RIGA) * 74,
                    giro = passi.findIndex(p => p.nuove.includes(c));
                return sv(
                    'g',
                    { class: `colonna-db ${partenza.has(c) ? 'scelta' : giro >= 0 ? 'ricavata' : ''}` },
                    sv('rect', { x: x + 4, y, width: w - 8, height: 52, rx: 9 }),
                    sv('text', { x: x + w / 2, y: y + 24 }, c),
                    sv(
                        'text',
                        { x: x + w / 2, y: y + 42, class: 'nota-colonna' },
                        partenza.has(c) ? 'scelta da te' : giro >= 0 ? `ricavata al passo ${giro + 1}` : 'da ricavare'
                    )
                );
            }),
            alto: 28 + Math.ceil(C.length / PER_RIGA) * 74,
            bene: chiave,
            frase: chiave
                ? 'Queste colonne determinano tutte le altre, e senza una di loro non basterebbero: sono una chiave.'
                : tutto
                  ? 'Si ricava tutto, e qualche colonna scelta è di troppo: prova a toglierne una.'
                  : 'Tocca le colonne per sceglierle: le frecce accendono quelle che ne dipendono.',
            toccato: {
                valori(svg, evento) {
                    const [x, y] = toccato(svg, evento),
                        k = Math.floor((x - 12) / w) + PER_RIGA * Math.floor((y - 16) / 74);
                    return x > 12 && x < LARGO - 12 && C[k] ? C[k] : null;
                }
            }
        };
    }
    return {
        disegna,
        riparti: () => (partenza = new Set(conf.partenza)),
        tocca: c => (partenza.has(c) ? partenza.delete(c) : partenza.add(c)),
        stato: () => ({ partenza: [...partenza], ...chiusura([...partenza], conf.dipendenze.map(leggiDipendenza)) })
    };
}
