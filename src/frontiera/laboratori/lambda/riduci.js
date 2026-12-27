/** Un termine di sole funzioni che si riduce: a ogni passo una funzione riceve il suo argomento, e il nome sparisce. */
import { eFunzione, eNome, grandezza, leggiTermine, numeroDi, riduci, scriviTermine } from '../../teorica.js';
import { el, scelta } from '../comune.js';
import { disegnaTermine } from './disegno.js';

export const titolo = 'Una sostituzione alla volta';
export const predefiniti = { termine: '(\\x. x x) (\\y. y)', strategia: 'fuori', passo: 0 };
const STRATEGIE = [
    ['fuori', 'prima la più esterna'],
    ['dentro', 'prima gli argomenti'],
    ['valore', 'per valore, fuori dalle funzioni']
];
/** Fino a quanti nodi si disegna anche l'albero. */
const DISEGNABILE = 34;

/** Il termine scritto, con la funzione e l'argomento della prossima riduzione colorati. */
function scritta(t, strada) {
    if (strada === null) return [scriviTermine(t)];
    if (strada === '') return [parte(t.f, true, 'funzione'), ' ', parte(t.a, !eNome(t.a), 'argomento')];
    const [r, resto] = [strada[0], strada.slice(1)];
    if (r === 'c') return [`λ${t.x}. `, scritta(t.corpo, resto)];
    if (r === 'f') return [scritta(t.f, resto), ' ', testo(t.a, !eNome(t.a))];
    return [testo(t.f, eFunzione(t.f)), ' (', scritta(t.a, resto), ')'];
}
const testo = (t, chiuso) => (chiuso ? `(${scriviTermine(t)})` : scriviTermine(t)),
    parte = (t, chiuso, classe) => el('mark', { class: classe }, testo(t, chiuso));

export function apri(q) {
    const { conf } = q;
    let corsa,
        strategia,
        partenza,
        guasto = '';
    const P = q.passi({ ritmo: 1000, nome: 'Riduzioni' }),
        campo = el('input', {
            type: 'text',
            class: 'lab-termine-scritto',
            spellcheck: 'false',
            autocapitalize: 'none',
            autocomplete: 'off',
            maxlength: 90,
            oninput: () => prova(campo.value)
        }),
        come = scelta('Che cosa si riduce', STRATEGIE, conf.strategia, v => {
            strategia = v;
            prova(campo.value);
        }),
        riga = q.aggiungi(el('p', { class: 'lab-termine' }), 'sotto'),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-colonna' },
            el('label', { class: 'lab-campo' }, el('span', {}, 'Termine'), campo),
            come,
            avviso
        )
    );
    q.aggiungi(
        el(
            'details',
            { class: 'lab-altro' },
            el('summary', {}, 'Come si scrive'),
            el(
                'p',
                { class: 'lab-spiega' },
                'Scrivi \\ al posto di λ: \\x y. x vale λx. λy. x. I numeri e queste parole sono abbreviazioni:'
            ),
            el(
                'ul',
                { class: 'lab-note-lambda' },
                'I K S VERO FALSO NON E O SUCC PIU PER ALLA EZERO COPPIA PRIMO SECONDO OMEGA Y'
                    .split(' ')
                    .map(k => el('li', {}, `${k} = ${scriviTermine(leggiTermine(k))}`))
            )
        ),
        'sotto'
    );
    function esegui(t, da) {
        partenza = t;
        corsa = riduci(leggiTermine(t), { strategia, massimo: 60, largo: 260 });
        P.nuovi(corsa.passi.length, Math.min(da, corsa.passi.length - 1));
    }
    function prova(t) {
        try {
            esegui(t, 0);
            guasto = '';
        } catch (e) {
            guasto = `Da rivedere: ${e.message}.`;
        }
        avviso.textContent = guasto;
        q.mostra();
    }
    function parti() {
        ({ strategia } = conf);
        campo.value = conf.termine;
        come.querySelector('select').value = strategia;
        avviso.textContent = '';
        esegui(conf.termine, conf.passo);
    }
    parti();
    return {
        disegna() {
            const { t, strada } = corsa.passi[P.i],
                ultimo = P.i === corsa.passi.length - 1,
                fine = ultimo && corsa.finito,
                n = fine ? numeroDi(t) : null;
            riga.replaceChildren(...[scritta(t, ultimo && !corsa.finito ? null : strada)].flat(9));
            q.conti([['pezzi del termine', String(grandezza(t))]]);
            return {
                ...(grandezza(t) <= DISEGNABILE ? disegnaTermine(t, strada) : { figura: null }),
                bene: fine,
                frase: fine
                    ? `Nulla da ridurre: è la forma finale${n === null ? '' : `, il numero ${n}`}.`
                    : ultimo
                      ? `Dopo ${P.i} riduzioni si va ancora avanti: qui la dimostrazione si ferma.`
                      : 'La funzione colorata riceve l’argomento accanto: lo mette al posto del suo nome.'
            };
        },
        riparti: parti,
        stato: () => ({
            partenza,
            strategia,
            finito: corsa.finito,
            passi: corsa.passi.length - 1,
            fine: scriviTermine(corsa.passi.at(-1).t)
        })
    };
}
