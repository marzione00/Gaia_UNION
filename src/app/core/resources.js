/** Reading of files of the site (JSON, images, page indexes), export of files and copy to the clipboard. */
import { DOCUMENTS } from '../../documents.js';
import { fetchJsonWithRetry } from '../../education/resource-loader.js';
import { risorsa } from '../../lingua.js';
import { editor } from './dom.js';
import { say } from './messages.js';

/** Address of a file of the site, shared by the two editions (src/lingua.js). */
export const asset = p => risorsa(p);

export const json = path => fetchJsonWithRetry(asset(path));

/** The text of a file; `missing` opens the message of the error when it does not arrive. */
export async function text(path, missing) {
    const r = await fetch(asset(path));
    if (!r.ok) throw Error(missing + path);
    return r.text();
}

export function image(path) {
    return new Promise((yes, no) => {
        const i = new Image();
        i.onload = () => yes(i);
        i.onerror = () => no(Error('Texture mancante: ' + path));
        i.src = asset(path);
    });
}

/** Page index of a handout: mathematics is loaded at start, physics on first use. */
export const pdfIndexes = {};
const pdfLoading = {};

export function pageIndex(key) {
    if (pdfIndexes[key]) return pdfIndexes[key];
    if (!pdfLoading[key])
        pdfLoading[key] = json(DOCUMENTS[key].index)
            .then(v => {
                pdfIndexes[key] = v;
            })
            .catch(() => {
                pdfLoading[key] = null;
                say('Le pagine della dispensa non si sono caricate. Riprova.');
            });
    return null;
}

export function download(filename, value, type = 'application/json') {
    const blob = new Blob([typeof value === 'string' ? value : JSON.stringify(value, null, 2)], { type });
    const a = document.createElement('a'),
        u = URL.createObjectURL(blob);
    a.href = u;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 30000);
    say('File esportato: ' + filename);
}

export async function copyText(text) {
    try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard non disponibile');
        await navigator.clipboard.writeText(text);
        say('Testo copiato.');
    } catch {
        editor.value = text;
        editor.focus();
        editor.select();
        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch {
            /* export remains available */
        }
        editor.blur();
        if (copied) say('Testo copiato tramite editor locale.');
        else {
            download('GAIA_Testo.txt', text, 'text/plain;charset=utf-8');
            say('Copia non autorizzata dal browser: testo esportato in un file.');
        }
    }
}
