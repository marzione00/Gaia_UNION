/** Il codice scritto a mano nel laboratorio del compilatore (3.12.0): un campo che si può cambiare e un avviso se non si legge. */
import { el, pulsante } from '../comune.js';

/** Le istruzioni della macchina a pila come si leggono nel laboratorio. */
const ISTRUZIONI = {
    metti: 'metti',
    leggi: 'leggi',
    scrivi: 'scrivi',
    fai: 'fai',
    salta: 'salta a',
    evita: 'se falso salta a'
};
export const segno = v => (typeof v === 'boolean' ? (v ? 'vero' : 'falso') : String(v).replace('-', '−'));
/** Un salto dice il numero della riga di arrivo, contata da uno come nell'elenco. */
export const scriviPasso = ({ cosa, x }) =>
    `${ISTRUZIONI[cosa]} ${['salta', 'evita'].includes(cosa) ? x + 1 : typeof x === 'number' ? segno(x) : x}`;

/** `al(testo)` riceve ciò che è stato scritto; se lancia un errore, il messaggio compare sotto e resta il codice di prima. */
export function scritto(nome, al) {
    const avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        editor = el('textarea', {
            class: 'lab-editor',
            rows: 4,
            spellcheck: 'false',
            autocapitalize: 'off',
            'aria-label': nome
        }),
        prova = () => {
            try {
                al(editor.value.trimEnd());
                avviso.textContent = '';
            } catch (e) {
                avviso.textContent = `Da rivedere: ${e.message}${e.riga ? `, riga ${e.riga}` : ''}.`;
            }
        };
    return {
        nodo: el(
            'details',
            { class: 'lab-altro' },
            el('summary', {}, 'Scrivi tu il codice'),
            editor,
            el('div', { class: 'lab-riga' }, pulsante('Usa questo codice', prova)),
            avviso
        ),
        metti(testo) {
            editor.value = testo;
            editor.rows = testo.split('\n').length + 1;
            avviso.textContent = '';
        }
    };
}
