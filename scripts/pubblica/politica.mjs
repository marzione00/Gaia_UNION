/** La politica di sicurezza delle pagine: che cosa il browser può caricare ed eseguire. La scrive `npm run build` nelle
 * quattro pagine pubblicate; GitHub Pages non permette di mandarla come intestazione.
 *
 * Tutto viene dal sito. Gli script sono file, tranne quelli scritti nella pagina, ammessi uno per uno con la loro
 * impronta: un testo che riuscisse a diventare marcatura non potrebbe eseguire nulla. Gli stili nel testo restano
 * ammessi, perché MathJax e le viste li usano per disegnare. */
import { createHash } from 'node:crypto';

const REGOLE = {
    'default-src': "'none'",
    'script-src': "'self'",
    'script-src-attr': "'none'",
    'style-src': "'self' 'unsafe-inline'",
    // «data:» serve all'icona vuota delle pagine.
    'img-src': "'self' data:",
    'connect-src': "'self'",
    'worker-src': "'self'",
    'font-src': "'none'",
    'media-src': "'none'",
    'object-src': "'none'",
    'frame-src': "'none'",
    'manifest-src': "'none'",
    'base-uri': "'none'",
    'form-action': "'none'"
};

/** La politica di una pagina, con le impronte dei suoi script. */
export function politica(pagina) {
    const impronte = [...pagina.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
        ([, testo]) => ` 'sha256-${createHash('sha256').update(testo).digest('base64')}'`
    );
    return Object.entries(REGOLE)
        .map(([regola, valore]) => `${regola} ${valore}${regola === 'script-src' ? impronte.join('') : ''}`)
        .join('; ');
}

/** La pagina con la sua politica, scritta prima di ogni cosa che il browser potrebbe caricare. */
export function proteggi(pagina) {
    const inizio = /<meta charset="utf-8">/;
    if (!inizio.test(pagina)) throw Error('La pagina non dichiara i caratteri: la politica non ha posto');
    return pagina.replace(inizio, m => `${m}<meta http-equiv="Content-Security-Policy" content="${politica(pagina)}">`);
}
