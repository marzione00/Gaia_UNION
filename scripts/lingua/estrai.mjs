/** Elenca i testi italiani del codice (3.0.0): node scripts/lingua/estrai.mjs [file…]. Senza file dice quanti ne mancano
 * a ogni dizionario di lingue/en/codice/. Con --tutti li scrive tutti, anche quelli già tradotti. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pezzi, visita, parolaMostrata } from './lettore.mjs';
export const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
/** I file che si copiano come sono: le formule in TeX, che portano da sé le due lingue, e i pesi delle reti addestrate, che
 * sono soltanto numeri. */
export const DUE_LINGUE = new Set([
    'src/models/formule.js',
    ...['cifre', 'codice', 'densa', 'filtri', 'induzione'].map(n => `src/frontiera/neurali/pesi/${n}.js`)
]);
export const sorgenti = (d = 'src') =>
    fs
        .readdirSync(path.join(radice, d), { withFileTypes: true })
        .flatMap(e =>
            e.isDirectory()
                ? sorgenti(d + '/' + e.name)
                : e.name.endsWith('.js') && !DUE_LINGUE.has(d + '/' + e.name)
                  ? [d + '/' + e.name]
                  : []
        )
        .sort();
/** Un testo da mostrare: due parole di seguito, una parola tutta maiuscola, con l'iniziale maiuscola o con un accento.
 * Identificatori, selettori, percorsi, colori e programmi della scheda grafica restano fuori. */
export function mostrabile(t) {
    // Gli attributi che un lettore di schermo pronuncia o che compaiono al passaggio del puntatore sono testo come il resto.
    const letti = [...t.matchAll(/\b(?:aria-label|title|alt|placeholder)="([^"]*)"/g)].map(m => m[1]).join(' . ');
    const n = (t.replace(/<[^>]*>/g, ' ') + (letti ? ' ' + letti : ''))
        .replace(/\{\d+\}/g, ' ')
        .replace(/&[a-z]+;/g, ' ');
    // Due valori uniti da una parola di una lettera sola, come «{0} e {1}» o «{0} a {1}°», sono un testo.
    if (/\{\d+\}[%°)]? [aeoè] \{\d+\}/.test(t)) return true;
    if (!/[A-Za-zÀ-ÿ]{2}/.test(n)) return false;
    if (/gl_|\bvec[234]\b|precision (high|medium)p|#version|void main/.test(t)) return false;
    if (/^(#|\.\/|\.\.\/|https?:|assets\/|content\/|materials\/|vendor\/|data:|M[\d. -]+)/.test(t.trim())) return false;
    if (/^[\w$.:#/@[\]=,()>*+~^-]+$/.test(t.trim()) && !/^[A-ZÀ-Ý]/.test(t.trim())) return false;
    if (/[A-Za-zÀ-ÿ’']{2,}[\s,.;:]+[A-Za-zÀ-ÿ’'(«]{2,}/.test(n) || /^[^a-z]*[A-ZÀ-Ý]/.test(n.trim()) || /[à-ý]/.test(n))
        return true;
    // Una parola accanto a un numero o a un segno: «{0} minuti», « · mancano {0}», «circa 140 m».
    return (
        /[\s{]/.test(t) &&
        /(^|[\s(·«,;:])[a-zà-ÿ’']{2,}(?=[\s).,:;·»]|$)/.test(n) &&
        !/rgba?\(|\dpx|ease|data-|^\s*(import|from)\b|obj\b|stream|^(model|region|volume|specie|luogo|constant):/.test(
            t
        )
    );
}
export function testiDi(file) {
    const s = fs.readFileSync(path.join(radice, file), 'utf8'),
        m = new Map(),
        parole = new Map();
    visita(pezzi(s).pezzi, (t, p, dentro) => {
        const dove = mostrabile(t) ? m : parolaMostrata(s, p, dentro) ? parole : null;
        if (dove && !dove.has(t)) dove.set(t, { da: p.da, riga: s.slice(0, p.da).split('\n').length });
    });
    for (const [t, v] of parole) if (!m.has(t)) m.set(t, { ...v, parola: true });
    return m;
}
export const dizionario = file => {
    const p = path.join(radice, 'lingue/en/codice', file.replace(/^src\//, '').replace(/\.js$/, '.json'));
    return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
};
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const arg = process.argv.slice(2),
        tutti = arg.includes('--tutti'),
        file = arg.filter(a => !a.startsWith('--'));
    let somma = 0,
        parole = 0;
    for (const f of file.length ? file : sorgenti()) {
        const d = dizionario(f),
            m = [...testiDi(f)].filter(([t]) => tutti || !(t in d || '!' + t in d));
        if (file.length) {
            console.log('## ' + f);
            m.forEach(([t], i) => console.log(`${i + 1}\t${JSON.stringify(t).slice(1, -1).replace(/\\"/g, '"')}`));
        } else if (m.length) console.log(`${f}\t${m.length}`);
        somma += m.length;
        parole += m.reduce((a, [t]) => a + (t.match(/[A-Za-zÀ-ÿ’']{2,}/g) || []).length, 0);
    }
    if (!file.length) console.log(`${somma} testi, ${parole} parole`);
}
