/** The HTML pages over the canvas, the library of the modules and the book, kept in step with the scene. */
import { book, library, moduleShelf } from '../core/context.js';
import { state } from '../core/state.js';
import { selected } from '../core/units.js';
import { goBack } from './history.js';
import { route } from './routes.js';

/** The library of the modules (1.91.0) is HTML over the canvas too: shown in the 'moduli' scene while no module is
 * open, hidden while a canvas menu is open. */
export function syncLibrary() {
    if (!library) return;
    if (state.scene !== 'moduli' || moduleShelf?.open) {
        library.hide();
        return;
    }
    library.show();
    library.setVisible(!state.menu && !state.settings);
}

/** Closing the library goes back to the view it was opened from. */
export function leaveLibrary() {
    if (goBack()) return;
    const back = state.libraryFrom && !['moduli', 'libro'].includes(state.libraryFrom) ? state.libraryFrom : 'galaxy';
    route(back);
}

/** The book page is HTML over the canvas: shown in the 'libro' scene, hidden while a canvas menu is open. */
export function syncBook() {
    if (!book) return;
    if (state.scene !== 'libro') {
        book.hide();
        return;
    }
    book.show(selected().id, state.bookSection || null);
    book.root.style.visibility = state.menu || state.settings ? 'hidden' : '';
}
