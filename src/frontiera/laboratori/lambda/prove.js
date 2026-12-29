/** Dal fondo alla cima: per ogni riga, che cosa deve valere prima perché dopo valga la proprietà. Un ciclo chiede una proprietà
 * che ogni giro conserva, e lascia due obblighi da controllare. */
import { leggiEspressione } from '../../algoritmi.js';
import { controesempio, risaliProgramma, scriviEspressione } from '../../teorica.js';
import { el, pulsante } from '../comune.js';

export const titolo = 'Condizione più debole di un programma';
export const predefiniti = {
    codice: ['x = x + 1', 'y = 2 * x'],
    fine: 'y > 6',
    proprieta: null,
    /** Che cosa è garantito all'inizio. */
    inizio: null,
    passo: 0
};
const VERO = { op: 'valore', v: true };

export function apri(q) {
    const { conf } = q;
    let R, righe, ordine, obblighi, mio;
    const P = q.passi({ ritmo: 1300, nome: 'Righe risalite' }),
        lista = q.aggiungi(el('ol', { class: 'lab-prova-righe' }), 'sotto'),
        fila = q.aggiungi(el('ul', { class: 'lab-obblighi' }), 'sotto'),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        editor = el('textarea', {
            class: 'lab-editor',
            rows: 6,
            spellcheck: 'false',
            autocapitalize: 'off',
            'aria-label': 'Programma'
        }),
        voce = nome =>
            el('input', {
                type: 'text',
                class: 'lab-termine-scritto',
                spellcheck: 'false',
                autocapitalize: 'none',
                autocomplete: 'off',
                'aria-label': nome
            }),
        [inizio, fine, proprieta] = ['Garantito all’inizio', 'Da ottenere alla fine', 'Conservata dal ciclo'].map(voce);
    q.aggiungi(
        el(
            'details',
            { class: 'lab-altro' },
            el('summary', {}, 'Cambia programma e proprietà'),
            editor,
            el(
                'div',
                { class: 'lab-colonna' },
                [inizio, fine, proprieta].map(v =>
                    el('label', { class: 'lab-campo' }, el('span', {}, v.getAttribute('aria-label')), v)
                )
            ),
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Risali', () => {
                    const vecchio = mio;
                    mio = {
                        codice: editor.value.trimEnd().split('\n'),
                        fine: fine.value,
                        inizio: inizio.value.trim() || null,
                        proprieta: proprieta.value.trim() || null
                    };
                    try {
                        calcola(0);
                        avviso.textContent = '';
                    } catch (e) {
                        mio = vecchio;
                        calcola(0);
                        avviso.textContent = `Da rivedere: ${e.message}.`;
                    }
                    q.mostra();
                })
            ),
            avviso
        ),
        'sotto'
    );
    function calcola(da) {
        R = risaliProgramma(mio.codice, mio.fine, mio.proprieta);
        ordine = Object.keys(R.note)
            .map(Number)
            .sort((a, b) => b - a);
        const garantito = mio.inizio ? leggiEspressione(mio.inizio) : VERO;
        obblighi = [{ nome: 'inizio', prima: garantito, dopo: R.inizio }, ...R.obblighi].map(o => ({
            ...o,
            contro: controesempio(o.prima, o.dopo)
        }));
        righe = mio.codice.map((r, k) =>
            el(
                'li',
                {},
                el('span', { class: 'nota' }, R.note[k + 1] ? scriviEspressione(R.note[k + 1]) : ''),
                el('code', {}, r)
            )
        );
        lista.replaceChildren(
            // dopo l'ultima riga di un giro torna a valere la proprietà del ciclo
            ...righe.flatMap((li, k) =>
                R.giri.includes(k + 1)
                    ? [
                          li,
                          el('li', { class: 'fine giro' }, el('span', { class: 'nota' }, scriviEspressione(R.promessa)))
                      ]
                    : [li]
            ),
            el('li', { class: 'fine' }, el('span', { class: 'nota' }, scriviEspressione(leggiEspressione(mio.fine))))
        );
        P.nuovi(ordine.length + 2, da);
    }
    function parti() {
        mio = { codice: conf.codice, fine: conf.fine, proprieta: conf.proprieta, inizio: conf.inizio };
        editor.value = mio.codice.join('\n');
        editor.rows = mio.codice.length + 1;
        inizio.value = mio.inizio ?? '';
        fine.value = mio.fine;
        proprieta.value = mio.proprieta ?? '';
        avviso.textContent = '';
        calcola(conf.passo);
    }
    parti();
    const NOMI = {
            inizio: 'All’inizio',
            giro: 'Un giro conserva la proprietà',
            uscita: 'All’uscita del ciclo'
        },
        ROTTURE = { inizio: 'all’inizio', giro: 'dopo un giro', uscita: 'all’uscita del ciclo' },
        valori = c =>
            Object.entries(c)
                .map(([n, v]) => `${n} = ${v}`)
                .join(', ');
    return {
        disegna() {
            const fatte = ordine.slice(0, P.i),
                ultimo = P.i === ordine.length + 1,
                male = obblighi.filter(o => o.contro);
            righe.forEach((li, k) => {
                li.classList.toggle('nota-vista', fatte.includes(k + 1));
                li.classList.toggle('qui', fatte.at(-1) === k + 1 && !ultimo);
            });
            fila.hidden = !ultimo;
            fila.replaceChildren(
                ...obblighi.map(o =>
                    el(
                        'li',
                        { class: o.contro ? 'no' : 'si' },
                        el('strong', {}, `${NOMI[o.nome]}: `),
                        el('code', {}, `${scriviEspressione(o.prima)} ⇒ ${scriviEspressione(o.dopo)}`),
                        el(
                            'span',
                            {},
                            o.contro ? ` Falso con ${valori(o.contro)}.` : ' Nessun controesempio fra i valori piccoli.'
                        )
                    )
                )
            );
            const r = fatte.at(-1),
                riga = r && mio.codice[r - 1].trim();
            return {
                figura: null,
                bene: ultimo && !male.length,
                frase: ultimo
                    ? male.length
                        ? `La prova si rompe ${ROTTURE[male[0].nome]}, per esempio con ${valori(male[0].contro)}.`
                        : 'Tutti gli obblighi reggono: resta da dimostrarli per ogni valore, e di solito basta un po’ di algebra.'
                    : !r
                      ? `Si parte da ciò che si vuole ottenere: ${scriviEspressione(leggiEspressione(mio.fine))}.`
                      : riga.startsWith('while')
                        ? 'Davanti a un ciclo deve valere la proprietà che ogni giro conserva.'
                        : riga.startsWith('if')
                          ? 'Le due strade si riuniscono: o vale la condizione con ciò che chiede il primo ramo, o vale il contrario con ciò che chiede il secondo.'
                          : `Prima di ${riga} deve valere la stessa frase, con ${riga.split(/[-+*/%]*=/)[1].trim()} al posto di ${riga.split(/\s*[-+*/%]*=/)[0]}.`
            };
        },
        riparti: parti,
        stato: () => ({
            inizio: scriviEspressione(R.inizio),
            passo: P.i,
            obblighi: obblighi.map(o => [o.nome, !o.contro])
        })
    };
}
