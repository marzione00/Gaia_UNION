/** I testimoni di un numero composto: ogni base è una domanda al numero, e molte lo smascherano senza trovarne i divisori. */
import { numero } from '../../calcolo.js';
import { testimoni } from '../../teorica.js';
import { caso } from '../../algoritmi/ordina.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Test di primalità: testimoni di un numero composto';
export const predefiniti = { n: 91 };
const primo = n => {
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return n > 1;
};

export function apri(q) {
    const { conf } = q;
    let { n } = conf,
        v,
        estratte,
        sorte;
    const parti = () => {
        v = testimoni(n);
        estratte = [];
        sorte = caso(n + 7);
    };
    parti();
    const corsa = q.corsa('numero dispari', n, {
        min: 9,
        max: 341,
        passo: 2,
        al: x => {
            n = x;
            parti();
        }
    });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Estrai una base', () => {
                if (estratte.length < 12) estratte.push(1 + Math.floor(sorte() * (n - 1)));
                q.mostra();
            }),
            pulsante('Ricomincia', () => {
                parti();
                q.mostra();
            })
        )
    );
    return {
        disegna() {
            const quanti = v.filter(Boolean).length,
                colonne = Math.min(25, Math.ceil(Math.sqrt((n - 1) * 1.7))),
                c = (LARGO - 12) / colonne,
                righe = Math.ceil((n - 1) / colonne),
                ultima = estratte.at(-1),
                scoperto = estratte.some(a => v[a - 1]),
                Y = Math.min(c, 26);
            q.conti([
                ['basi che lo smascherano', `${quanti} su ${n - 1}`],
                ['basi estratte', estratte.join(', ') || 'nessuna']
            ]);
            return {
                figura: v.map((si, k) => {
                    const [i, j] = [Math.floor(k / colonne), k % colonne];
                    return sv(
                        'g',
                        { class: `base-test ${si ? 'si' : 'no'} ${estratte.includes(k + 1) ? 'qui' : ''}` },
                        sv('rect', { x: 6 + j * c + 0.8, y: 6 + i * Y, width: c - 1.6, height: Y - 1.6, rx: 3 }),
                        c > 24 && sv('text', { x: 6 + (j + 0.5) * c, y: 6 + (i + 0.5) * Y + 4 }, String(k + 1))
                    );
                }),
                alto: 12 + righe * Y,
                bene: scoperto,
                frase: ultima
                    ? scoperto
                        ? `La base ${estratte.find(a => v[a - 1])} dimostra che ${n} è composto, senza dirne i divisori.`
                        : primo(n)
                          ? `${estratte.length} basi, nessun testimone. Se ${n} fosse composto capiterebbe al più una volta su ${numero(4 ** estratte.length, 0)}.`
                          : `La base ${ultima} tace: ${n} è composto, e questa è una delle poche basi ingannate. Estrai ancora.`
                    : quanti
                      ? `Caselle accese: le basi che dimostrano che ${n} è composto. Sono ${numero((100 * quanti) / (n - 1), 0)} su cento: una a caso di solito basta.`
                      : `${n} è primo: nessuna base testimonia contro di lui.`
            };
        },
        riparti() {
            ({ n } = conf);
            corsa.scrivi(n);
            parti();
        },
        stato: () => ({ n, quanti: v.filter(Boolean).length, estratte })
    };
}
