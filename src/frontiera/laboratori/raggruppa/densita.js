/** Gruppi come zone fitte: chi ha abbastanza vicini si unisce a loro, chi resta solo viene lasciato fuori. Per confronto, i
 * centri che si spostano. */
import { densita, kMedieMigliore } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { nuvola } from '../zone.js';
import { FINESTRA, NUVOLE } from './nuvole.js';

export const titolo = 'Raggruppamento: seguire le zone fitte';
export const predefiniti = { dati: 'lune', raggio: 0.3, minimo: 4, centri: false, scelto: 0 };

export function apri(q) {
    const { conf } = q;
    let { raggio, minimo, centri, scelto } = conf,
        X = NUVOLE[conf.dati]();
    const cr = q.corsa('raggio del vicinato', raggio, {
            min: 0.1,
            max: 2,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (raggio = v)
        }),
        cm = q.corsa('vicini necessari, sé compreso', minimo, { min: 1, max: 12, al: v => (minimo = v) }),
        spunta = casella('Mostra i gruppi trovati con i centri', centri, v => {
            centri = v;
            q.mostra();
        });
    q.aggiungi(spunta);
    return {
        disegna() {
            const P = new Piano(...FINESTRA, { alto: 8, basso: 300, sinistra: 14, destra: 446 }),
                D = densita(X, raggio, minimo),
                soli = D.gruppi.filter(g => g < 0).length,
                g = centri ? kMedieMigliore(X, 2, { seme: 3 }).gruppi : D.gruppi,
                r = P.X(raggio) - P.X(0);
            q.conti([
                ['gruppi', centri ? '2' : String(D.quanti)],
                ['punti interni', String(D.interno.filter(Boolean).length)],
                ['punti lasciati fuori', centri ? '0' : String(soli)]
            ]);
            return {
                figura: [
                    centri
                        ? null
                        : sv('circle', {
                              cx: P.X(X[scelto][0]),
                              cy: P.Y(X[scelto][1]),
                              r: Math.max(1, r),
                              class: 'vicinato'
                          }),
                    ...nuvola(P, X, g, { r: 5, segna: i => (!centri && !D.interno[i] ? 'pallido' : '') })
                ],
                alto: 308,
                bene: !centri && D.quanti === 2 && soli < X.length * 0.05,
                toccato: P,
                frase: centri
                    ? 'I centri tagliano il piano con una linea dritta, e spezzano ogni forma allungata.'
                    : D.quanti === 0
                      ? 'Il raggio è troppo piccolo: nessun punto ha abbastanza vicini, e tutti restano fuori.'
                      : D.quanti === 1
                        ? `Un gruppo solo: con questo raggio le zone fitte si toccano. Restano fuori ${soli} punti.`
                        : `${D.quanti} zone fitte, e ${soli} punti lasciati fuori. Il cerchio mostra il vicinato di un punto.`
            };
        },
        tocca([x, y]) {
            const d = X.map(p => Math.hypot(p[0] - x, p[1] - y));
            scelto = d.indexOf(Math.min(...d));
        },
        riparti() {
            ({ raggio, minimo, centri, scelto } = conf);
            X = NUVOLE[conf.dati]();
            cr.scrivi(raggio);
            cm.scrivi(minimo);
            spunta.querySelector('input').checked = centri;
        },
        stato: () => {
            const D = densita(X, raggio, minimo);
            return { raggio, minimo, gruppi: D.quanti, fuori: D.gruppi.filter(g => g < 0).length };
        }
    };
}
