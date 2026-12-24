/** What the reader types in the hidden field over the canvas, and the diary read from a file. */
import { editor } from '../core/dom.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { importJournal } from '../screens/journal/journal.js';

const MAX_FILE = 8000000;

export function fieldChanged() {
    if (state.editing === 'search') {
        state.query = editor.value.slice(0, 140);
        state.catalogPage = 0;
    }
    if (state.editing === 'terminale') state.termInput = editor.value.replace(/[\r\n]+/g, '').slice(0, 90);
    if (state.editing === 'notes') {
        store.data.notes[state.journalTab] = editor.value.slice(0, 30000);
        state.journalAutoEnd = true;
        store.save();
    }
}

/** The file replaces the diary; with notes or progress in the browser the student confirms first (1.105.0). */
function mayReplaceDiary() {
    const d = store.data,
        notes = Object.values(d.notes || {}).filter(t => String(t).trim()).length,
        read = (d.read || []).length;
    if (!notes && !read) return true;
    if (typeof globalThis.confirm !== 'function') return true;
    return globalThis.confirm(
        `Il diario del file sostituirà quello di questo browser (${notes} ${notes === 1 ? 'nota' : 'note'}, ${read} ${read === 1 ? 'sezione studiata' : 'sezioni studiate'}). Per conservarlo, annulla ed esporta prima una copia. Vuoi continuare?`
    );
}

export async function importFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
        if (file.size > MAX_FILE) throw Error('File troppo grande');
        const diary = JSON.parse(await file.text());
        if (mayReplaceDiary()) importJournal(diary);
        else say('Importazione annullata: il diario resta quello di prima.');
    } catch (err) {
        say('Importazione rifiutata: ' + err.message);
    }
    e.target.value = '';
}
