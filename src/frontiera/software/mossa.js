/** Una riga del piccolo Python eseguita in un colpo solo (3.12.0): riceve i valori dei nomi e restituisce quelli nuovi. Conosce
 * assegnamenti e scelte, che bastano ai metodi di un oggetto e alle righe di più fili. */
import { leggiProgramma } from '../algoritmi/leggi.js';
import { conto, vero } from '../algoritmi/valori.js';
import { calcola } from '../teorica/prove.js';

/** Le righe di un metodo, già lette. */
export const leggiMossa = righe => leggiProgramma(Array.isArray(righe) ? righe.join('\n') : righe);

export function mossa(istruzioni, valori) {
    let v = { ...valori };
    for (const s of istruzioni) {
        if (s.fa === 'sceglie') v = mossa(vero(calcola(s.se, v)) ? s.corpo : s.altrimenti, v);
        else if (s.fa === 'assegna') v[s.a.nome] = calcola(s.e, v);
        else if (s.fa === 'aggiorna') v[s.a.nome] = conto(s.segno, v[s.a.nome], calcola(s.e, v));
        else if (s.fa !== 'nulla') throw new Error('una mossa contiene soltanto assegnamenti e scelte');
    }
    return v;
}
/** I numeri di una configurazione, che nel piccolo Python sono interi senza limite. */
export const interi = valori => Object.fromEntries(Object.entries(valori).map(([k, v]) => [k, BigInt(v)]));
export const normali = valori =>
    Object.fromEntries(Object.entries(valori).map(([k, v]) => [k, typeof v === 'bigint' ? Number(v) : v]));
