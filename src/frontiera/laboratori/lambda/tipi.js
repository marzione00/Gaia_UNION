/** Dedurre un tipo: ogni parte del termine riceve un'incognita, ogni applicazione un'equazione, e le equazioni si risolvono una
 * alla volta. */
import { CON_TIPO, deduci, leggiTermine, scriviTipo, tipoPulito } from '../../teorica.js';
import { el } from '../comune.js';

export const titolo = 'Il tipo si scopre da solo';
export const predefiniti = { termine: '\\f x. f (f x)', passo: 0 };

export function apri(q) {
    const { conf } = q;
    let corsa;
    const P = q.passi({ ritmo: 1200, nome: 'Equazioni risolte' }),
        campo = el('input', {
            type: 'text',
            class: 'lab-termine-scritto',
            spellcheck: 'false',
            autocapitalize: 'none',
            autocomplete: 'off',
            maxlength: 60,
            oninput: () => prova(campo.value)
        }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        parti0 = el('tbody', {}),
        eq = el('ul', { class: 'lab-equazioni' });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-colonna' },
            el('label', { class: 'lab-campo' }, el('span', {}, 'Termine'), campo),
            avviso
        )
    );
    q.aggiungi(
        el(
            'div',
            { class: 'lab-due-colonne' },
            el(
                'div',
                { class: 'lab-scorre' },
                el(
                    'table',
                    { class: 'lab-righe stretta tabella-tipi' },
                    el(
                        'thead',
                        {},
                        el(
                            'tr',
                            {},
                            ['parte', 'tipo'].map(t => el('th', { scope: 'col' }, t))
                        )
                    ),
                    parti0
                )
            ),
            el('div', {}, el('p', { class: 'lab-titoletto' }, 'Equazioni ancora da risolvere'), eq)
        ),
        'sotto'
    );
    q.aggiungi(
        el(
            'p',
            { class: 'lab-spiega' },
            `Nomi con il tipo già deciso: ${'zero, succ, pari, somma, vero'
                .split(', ')
                .map(n => `${n} : ${scriviTipo(CON_TIPO[n])}`)
                .join('; ')}.`
        ),
        'sotto'
    );
    function esegui(testo, da) {
        corsa = deduci(leggiTermine(testo, () => null));
        P.nuovi(corsa.passi.length, Math.min(da, corsa.passi.length - 1));
    }
    function prova(testo) {
        try {
            esegui(testo, 0);
            avviso.textContent = '';
        } catch (e) {
            avviso.textContent = `Da rivedere: ${e.message}.`;
        }
        q.mostra();
    }
    function parti() {
        campo.value = conf.termine;
        avviso.textContent = '';
        esegui(conf.termine, conf.passo);
    }
    parti();
    /** Le incognite scritte con un indice: t₁, t₂. */
    const bello = t => scriviTipo(t, v => `t${[...v.slice(1)].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('')}`);
    function racconta(p, ultimo) {
        const equazione = p.s && `${bello(p.s)} = ${bello(p.d)}`;
        if (p.fa === 'giro') return `${equazione}: un tipo dovrebbe contenere sé stesso. Questo termine non ha tipo.`;
        if (p.fa === 'scontro')
            return `${equazione}: sono tipi diversi, e nessuna sostituzione li rende uguali. Il programma viene rifiutato.`;
        if (ultimo) return `Nessuna equazione resta: il tipo è ${tipoPulito(corsa.tipo)}.`;
        return {
            parte: 'Ogni nome legato ha un’incognita, ogni applicazione dà un’equazione: la funzione deve accettare proprio quell’argomento.',
            sostituisce: `Da ${equazione} si ricava ${bello({ v: p.v ?? 't0' })}, e si sostituisce dappertutto.`,
            divide: `${equazione}: due frecce uguali hanno uguali le partenze e gli arrivi.`,
            uguali: `${equazione} è già vera.`
        }[p.fa];
    }
    return {
        disegna() {
            const p = corsa.passi[P.i],
                ultimo = P.i === corsa.passi.length - 1;
            parti0.replaceChildren(
                ...p.parti.map(({ t, tipo }) =>
                    el('tr', {}, el('td', { class: 'parola' }, t), el('td', { class: 'parola' }, bello(tipo)))
                )
            );
            eq.replaceChildren(
                ...(p.eq.length
                    ? p.eq.map(({ s, d }, k) => el('li', { class: k ? '' : 'qui' }, `${bello(s)} = ${bello(d)}`))
                    : [el('li', {}, 'nessuna')])
            );
            return {
                figura: null,
                bene: ultimo && Boolean(corsa.tipo),
                frase: racconta(p, ultimo && Boolean(corsa.tipo))
            };
        },
        riparti: parti,
        stato: () => ({ tipo: corsa.tipo && tipoPulito(corsa.tipo), passi: corsa.passi.length, passo: P.i })
    };
}
