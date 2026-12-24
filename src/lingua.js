// La lingua del sito (3.0.0). I sorgenti sono in italiano; la costruzione (scripts/lingua/costruisci.mjs) ne ricava
// l'edizione inglese in en/, dove questo file dice «en» e le risorse comuni si leggono dalla cartella di sopra. Il
// diario è lo stesso, perché le due edizioni stanno sulla stessa origine e nominano le unità con gli stessi codici.
export const LINGUA = 'it';
/** Dove stanno immagini, dispense e librerie rispetto alla pagina: accanto in italiano, una cartella più su in inglese. */
export const SALITA = '';
export const inglese = LINGUA === 'en';
/** Le parole che il programma usa anche come nomi interni («erbivoro», «respinta», «matematica»): restano le stesse nel
 * codice e nel diario, e qui prendono la forma da mostrare. L'edizione inglese riempie la tavola. */
const PAROLE = {};
export const parola = w => PAROLE[w] ?? w;
/** Un contenuto non ancora tradotto porta, nell'edizione inglese, il segno `italiano` (scripts/lingua/contenuti.mjs):
 * chi lo mostra aggiunge questo avviso e dichiara la lingua del testo a chi usa un lettore di schermo. */
export const AVVISO_ITALIANO = 'Questo testo per ora esiste soltanto in italiano.';
export const avviso = x => (inglese && x?.italiano ? AVVISO_ITALIANO : '');
export const risorsa = p => (/^(assets|materials|vendor)\//.test(p) ? SALITA + p : p);
/** La stessa pagina nell'altra lingua, con la vista aperta: `pagina` è index.html o leggera.html. */
export const altraLingua = (pagina = 'index.html', hash = globalThis.location?.hash || '') =>
    (inglese ? '../' : 'en/') + (pagina === 'index.html' ? '' : pagina) + hash;
export const CHIAVE_LINGUA = 'gaia.lingua';
/** Passa all'altra lingua e lo ricorda: da allora l'indirizzo principale si apre in quella. */
export function cambiaLingua(pagina = 'index.html') {
    try {
        globalThis.localStorage?.setItem(CHIAVE_LINGUA, inglese ? 'it' : 'en');
    } catch {
        /* senza memoria vale il solo collegamento */
    }
    globalThis.location.href = altraLingua(pagina);
}
