/** Quando una relazione è una funzione, e quando è iniettiva, suriettiva, biunivoca. */
import { frecce } from '../../discreta.js';
import { caselle } from './caselle.js';
import { insiemi } from './due.js';

export const titolo = 'Funzioni: iniettività e suriettività';
export const predefiniti = { righe: ['100', '001', '001'], x: ['a', 'b', 'c'], y: ['1', '2', '3'] };

export function apri(q) {
    const C = caselle(() => q.mostra());
    C.leggi(q.conf);
    q.aggiungi(C.nodo);

    function disegna() {
        const { R, x, y } = C,
            f = frecce(R),
            scontro = f.funzione && f.scontro >= 0 ? R.flatMap((r, a) => (r[f.scontro] ? [[a, f.scontro]] : [])) : [];
        C.segna(scontro);
        const risposta = (si, no) => (f.funzione ? (si ? 'sì' : no) : 'nessuna funzione');
        q.conti([
            [
                'funzione',
                f.funzione
                    ? 'sì'
                    : f.senza >= 0
                      ? `no: ${x[f.senza]} è senza freccia`
                      : `no: ${x[f.doppio]} ne ha più di una`
            ],
            ['iniettiva', risposta(f.iniettiva, `no: in ${y[f.scontro]} ne arriva più di una`)],
            ['suriettiva', risposta(f.suriettiva, `no: ${y[f.scoperto]} resta scoperto`)]
        ]);
        const due = f.iniettiva && f.suriettiva;
        return {
            figura: insiemi(R, x, y, {
                accese: scontro,
                spenti: {
                    x: f.senza >= 0 ? [f.senza] : [],
                    y: f.funzione && f.scoperto >= 0 ? R[0].flatMap((_, b) => (R.some(r => r[b]) ? [] : [b])) : []
                }
            }),
            bene: due,
            frase: !f.funzione
                ? 'Una funzione dà a ogni elemento di sinistra una freccia, e una sola.'
                : due
                  ? 'Iniettiva e suriettiva insieme: è una corrispondenza biunivoca, e si può percorrere al contrario.'
                  : f.iniettiva
                    ? 'Arrivi tutti diversi, e a destra avanza qualcuno: iniettiva, manca la suriettività.'
                    : f.suriettiva
                      ? 'A destra sono raggiunti tutti, e due frecce si incontrano: suriettiva, manca l’iniettività.'
                      : 'Due frecce si incontrano e a destra avanza qualcuno: né iniettiva né suriettiva.'
        };
    }
    return { disegna, riparti: () => C.leggi(q.conf), stato: () => frecce(C.R) };
}
