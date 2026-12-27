/** Esegue i programmi in assembly delle lezioni con il motore del laboratorio: legge da standard input un elenco JSON di
 * programmi e scrive un elenco JSON con ciò che ciascuno stampa. I registri di partenza stanno nella prima riga,
 * `# rdi = 5, rsi = 7`; in fondo si scrive il valore di rax. */
import { readFileSync } from 'node:fs';
import { esegui } from '../../src/frontiera/sistemi.js';

export function registriDi(codice) {
    const prima = codice.split('\n')[0];
    if (!prima.startsWith('#')) return {};
    return Object.fromEntries([...prima.matchAll(/\b(r\w{1,2}) = (-?\d+)/g)].map(m => [m[1], m[2]]));
}
export function stampa(codice) {
    const { finale, guasto, sospeso } = esegui(codice, { registri: registriDi(codice), massimo: 20000 });
    if (guasto || sospeso) throw new Error(guasto || 'il programma continua a girare');
    const rax = `rax = ${BigInt.asIntN(64, finale.r.rax)}`;
    return finale.uscita ? `${finale.uscita.trimEnd()}\n${rax}` : rax;
}
if (process.argv[1]?.endsWith('esegui_asm.mjs'))
    process.stdout.write(JSON.stringify(JSON.parse(readFileSync(0, 'utf8')).map(stampa)));
