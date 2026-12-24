/** The fields where the reader types. */
import { docKey, DOCUMENTS } from '../../documents.js';
import { canvas, editor } from '../core/dom.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { updateHash } from '../navigation/routes.js';

export function startEdit(mode) {
    state.editing = mode;
    editor.value =
        mode === 'search'
            ? state.query
            : mode === 'page'
              ? String(state.pdfPage)
              : mode === 'terminale'
                ? state.termInput
                : store.data.notes[state.journalTab] || '';
    editor.focus();
    if (mode === 'page') editor.select();
    else editor.setSelectionRange(editor.value.length, editor.value.length);
    say(
        mode === 'page'
            ? 'Scrivi un numero di pagina e premi Invio.'
            : mode === 'search'
              ? 'Digita per cercare; Esc termina la ricerca.'
              : mode === 'terminale'
                ? 'Scrivi il comando e premi Invio; Esc lascia la console.'
                : 'Scrivi gli appunti. Salva o premi Esc per tornare alla navigazione.'
    );
}

export function finishEdit(save = true) {
    if (state.editing === 'notes' && save) {
        store.data.notes[state.journalTab] = editor.value.slice(0, 30000);
        store.save();
        say('Appunti salvati' + (store.persistent ? ' nel browser.' : ' per la sessione; esporta una copia.'));
    }
    if (state.editing === 'page') {
        const n = Number(editor.value);
        const pages = DOCUMENTS[docKey(state.pdfDoc)].pages;
        if (Number.isInteger(n) && n >= 1 && n <= pages) {
            state.pdfPage = n;
            state.scroll = 0;
            updateHash();
        } else say('La pagina deve essere compresa tra 1 e ' + pages + '.');
    }
    state.editing = null;
    editor.blur();
    canvas.focus();
}
