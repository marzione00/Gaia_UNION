/** Un'interrogazione in SQL eseguita una clausola alla volta, nell'ordine in cui le clausole agiscono. */
import { interroga } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { el, pulsante } from '../comune.js';

export const titolo = 'Interrogazioni in SQL: ordine delle clausole';
export const predefiniti = {
    base: {
        t: {
            colonne: ['a', 'b'],
            righe: [
                [1, 10],
                [2, 20],
                [3, 20]
            ]
        }
    },
    sql: 'SELECT a, b FROM t WHERE a > 1',
    passo: 0
};
/** Che cosa fa ogni clausola, con le righe che restano. */
const FRASI = {
    FROM: n => `Si parte dalla tabella intera: ${n} righe.`,
    JOIN: n => `Ogni riga si unisce a quelle dell’altra tabella che soddisfano la condizione: ${n} righe.`,
    WHERE: (n, p) => `Si guarda una riga alla volta: ne restano ${n}, tolte ${p.tolte}.`,
    'GROUP BY': (n, p) =>
        `Le righe si raccolgono in gruppi, qui di grandezza ${p.gruppi.join(', ') || 'nulla'}: ogni gruppo darà una riga.`,
    HAVING: (n, p) => `Si guarda un gruppo alla volta: ne restano ${p.gruppi.length}.`,
    SELECT: n => `Solo adesso si calcolano le colonne richieste: ${n} righe.`,
    'ORDER BY': () => 'Le righe si mettono in ordine: prima di qui l’ordine era casuale.',
    LIMIT: n => `Si tengono le prime ${n}.`
};
const cella = v => (v === null ? '∅' : typeof v === 'number' ? numero(v, 2) : String(v));

function tabella({ colonne, righe, gruppi }, titoletto) {
    let restano = gruppi?.[0],
        g = 0;
    return el(
        'figure',
        { class: 'lab-tabella' },
        titoletto && el('figcaption', { class: 'lab-titoletto' }, titoletto),
        el(
            'div',
            { class: 'lab-scorre' },
            el(
                'table',
                { class: 'lab-righe stretta' },
                el(
                    'thead',
                    {},
                    el(
                        'tr',
                        {},
                        colonne.map(c => el('th', { scope: 'col' }, c))
                    )
                ),
                el(
                    'tbody',
                    {},
                    righe.map(r => {
                        while (gruppi && restano === 0) restano = gruppi[++g];
                        if (gruppi) restano--;
                        return el(
                            'tr',
                            { class: gruppi ? `gruppo-${g % 2}` : '' },
                            r.map(v =>
                                el(
                                    'td',
                                    { class: v === null ? 'mancante' : typeof v === 'number' ? 'numero' : '' },
                                    cella(v)
                                )
                            )
                        );
                    })
                )
            )
        ),
        !righe.length && el('p', { class: 'lab-spiega' }, 'nessuna riga')
    );
}

export function apri(q) {
    const { conf } = q;
    let esito = null;
    const P = q.passi({ ritmo: 1600, nome: 'Clausole eseguite' }),
        campo = el('textarea', { class: 'lab-editor', rows: 4, spellcheck: 'false', 'aria-label': 'Interrogazione' }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        ordine = el('ol', { class: 'lab-clausole' }),
        sinistra = el('div', { class: 'lab-colonna' }),
        destra = el('div'),
        sorgenti = el('details', { class: 'lab-altro' }, el('summary', {}, 'Le tabelle di partenza'));
    q.aggiungi(campo);
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Esegui', () => prova(campo.value, 0) && q.mostra())
        )
    );
    q.aggiungi(avviso);
    q.aggiungi(ordine);
    q.aggiungi(el('div', { class: 'lab-esecuzione' }, sinistra, destra), 'sotto');
    q.aggiungi(sorgenti, 'sotto');

    function prova(sql, da) {
        try {
            esito = interroga(sql, conf.base);
        } catch (e) {
            avviso.textContent = `Da rivedere: ${e.message}.`;
            return false;
        }
        avviso.textContent = '';
        P.nuovi(esito.passi.length, da);
        return true;
    }
    const leggi = () => {
        campo.value = conf.sql
            .replace(/ (FROM|LEFT JOIN|JOIN|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT) /g, '\n$1 ')
            .replace('LEFT\nJOIN', 'LEFT JOIN');
        campo.rows = campo.value.split('\n').length + 1;
        sorgenti.replaceChildren(
            sorgenti.firstChild,
            el('div', { class: 'lab-esecuzione' }, ...Object.entries(conf.base).map(([nome, t]) => tabella(t, nome)))
        );
        prova(conf.sql, conf.passo);
    };
    leggi();

    return {
        disegna() {
            const p = esito.passi[P.i],
                prima = esito.passi[P.i - 1];
            ordine.replaceChildren(
                ...esito.passi.map((x, k) =>
                    el(
                        'li',
                        {
                            class: k === P.i ? 'qui' : k < P.i ? 'fatta' : '',
                            'aria-current': k === P.i ? 'step' : null
                        },
                        x.clausola
                    )
                )
            );
            sinistra.hidden = !prima;
            sinistra.replaceChildren(prima ? tabella(prima, `dopo ${prima.clausola}`) : '');
            destra.replaceChildren(tabella(p, `dopo ${p.clausola}`));
            q.conti([]);
            return { figura: null, bene: P.i === esito.passi.length - 1, frase: FRASI[p.clausola](p.righe.length, p) };
        },
        riparti: leggi,
        stato: () => ({ passo: P.i, clausole: esito.passi.map(p => p.clausola), righe: esito.righe })
    };
}
