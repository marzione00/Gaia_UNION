/** Due versioni nate dalla stessa e da rimettere insieme: ogni tratto cambiato da uno solo passa da sé, un tratto cambiato in due
 * modi diversi chiede una decisione. */
import { unione } from '../../software.js';
import { el, pulsante } from '../comune.js';

export const titolo = 'Unione a tre di due versioni';
export const predefiniti = {
    base: ['farina 300', 'acqua 200', 'sale 5', 'lievito 3', 'forno 220'],
    a: ['farina 300', 'acqua 210', 'sale 5', 'lievito 3', 'forno 220'],
    b: ['farina 300', 'acqua 200', 'sale 5', 'lievito 3', 'forno 240', 'riposo 30']
};
const CHI = { base: '', a: 'dalla prima', b: 'dalla seconda', entrambi: 'da tutte e due' };

export function apri(q) {
    const { conf } = q;
    let testi, scelte;
    const campo = (chiave, nome) => {
        const editor = el('textarea', {
            class: 'lab-editor',
            rows: 7,
            spellcheck: 'false',
            autocapitalize: 'off',
            'aria-label': nome,
            oninput: () => {
                testi[chiave] = editor.value.trimEnd().split('\n');
                scelte = {};
                q.mostra();
            }
        });
        return { editor, nodo: el('div', {}, el('p', { class: 'nome-filo' }, nome), editor) };
    };
    const campi = {
            base: campo('base', 'antenato comune'),
            a: campo('a', 'prima versione'),
            b: campo('b', 'seconda versione')
        },
        esito = el('ol', { class: 'lab-codice con-note esito-unione' });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-tre-testi' },
            Object.values(campi).map(c => c.nodo)
        ),
        'sotto'
    );
    q.aggiungi(el('p', { class: 'nome-filo' }, 'versione unita'), 'sotto');
    q.aggiungi(esito, 'sotto');
    q.comandi.append(
        pulsante('Da capo', () => {
            parti();
            q.mostra();
        })
    );
    function parti() {
        testi = { base: conf.base, a: conf.a, b: conf.b };
        scelte = {};
        for (const [k, c] of Object.entries(campi)) {
            c.editor.value = testi[k].join('\n');
            c.editor.rows = Math.max(...['base', 'a', 'b'].map(x => testi[x].length)) + 1;
        }
    }
    parti();
    const riga = (testo, nota, classe) =>
        el('li', { class: classe }, el('code', {}, testo || ' '), el('span', { class: 'nota-riga' }, nota));
    /** Un conflitto ancora aperto, con le due proposte e i pulsanti per decidere. */
    const conflitto = (p, k) =>
        el(
            'li',
            { class: 'conflitto' },
            [
                ['a', 'Tieni la prima'],
                ['b', 'Tieni la seconda']
            ].map(([chi, t]) =>
                el(
                    'div',
                    { class: `proposta da-${chi}` },
                    p[chi].length
                        ? p[chi].map(r => el('code', {}, r || ' '))
                        : el('code', { class: 'niente' }, 'righe tolte'),
                    pulsante(
                        t,
                        () => {
                            scelte[k] = chi;
                            q.mostra();
                        },
                        { class: 'piccolo' }
                    )
                )
            )
        );
    const unisci = () => unione(testi.base, testi.a, testi.b),
        aperti = U => U.pezzi.filter((p, k) => p.da === 'conflitto' && !scelte[k]).length;
    return {
        disegna() {
            const U = unisci(),
                restano = aperti(U);
            esito.replaceChildren(
                ...U.pezzi.flatMap((p, k) => {
                    if (p.da !== 'conflitto')
                        return p.righe.length
                            ? p.righe.map(r => riga(r, CHI[p.da], p.da === 'base' ? '' : `da-${p.da[0]}`))
                            : [];
                    if (!scelte[k]) return [conflitto(p, k)];
                    return p[scelte[k]].map(r => riga(r, `scelta: ${CHI[scelte[k]]}`, `da-${scelte[k]}`));
                })
            );
            const cambiati = U.pezzi.filter(p => ['a', 'b', 'entrambi'].includes(p.da)).length;
            q.conti([
                ['cambiamenti presi da soli', String(cambiati)],
                [
                    'conflitti',
                    restano === U.conflitti ? String(U.conflitti) : `${U.conflitti}, ancora aperti ${restano}`
                ]
            ]);
            return {
                figura: null,
                bene: !restano && cambiati + U.conflitti > 0,
                frase: restano
                    ? 'Lo stesso tratto è cambiato in due modi diversi: l’unione si ferma e chiede a qualcuno di scegliere.'
                    : U.conflitti
                      ? 'Ogni conflitto ha avuto una risposta. Che il testo unito abbia senso, adesso, va controllato leggendolo.'
                      : cambiati
                        ? 'Ogni tratto è cambiato da una parte sola: l’unione è automatica. Prova a cambiare la stessa riga in tutte e due.'
                        : 'Le tre versioni sono uguali: cambia qualche riga nella prima o nella seconda.'
            };
        },
        riparti: parti,
        stato: () => {
            const U = unisci();
            return { conflitti: U.conflitti, aperti: aperti(U), pezzi: U.pezzi.map(p => p.da) };
        }
    };
}
