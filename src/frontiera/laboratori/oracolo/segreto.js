/** Un numero segreto di quattro bit. A ogni domanda ordinaria la scatola dice se i bit accesi in comune sono pari o dispari;
 * una domanda quantistica consegna il numero intero. La scatola si può aprire, e i suoi CNOT si possono rovesciare. */
import { etichetta } from '../../circuiti.js';
import { generatore } from '../../probabilita.js';
import { candidatiSegreto, circuitoSegreto, paritaDi } from '../../quantistica.js';
import { casella, pulsante, sv } from '../comune.js';
import { altezzaSchema, schema } from '../registro/schema.js';

export const titolo = 'Algoritmo di Bernstein-Vazirani';
export const predefiniti = { segreto: 11, domanda: 1, aperta: false, rovescia: false };
const BIT = 4;

export function apri(q) {
    const { conf } = q;
    let { segreto, domanda, aperta, rovescia } = conf,
        fatte = [],
        letto = false;
    const caso = generatore(segreto + 5),
        cd = q.corsa('la tua domanda x', domanda, {
            min: 0,
            max: 2 ** BIT - 1,
            scritto: v => etichetta(BIT, v),
            al: v => (domanda = v)
        });
    q.comandi.append(
        pulsante('Chiedi', () => {
            fatte.push([domanda, paritaDi(domanda, segreto)]);
            q.mostra();
        }),
        pulsante('Una domanda quantistica', () => {
            letto = true;
            q.mostra();
        }),
        pulsante('Un altro segreto', () => {
            segreto = 1 + Math.floor(caso() * (2 ** BIT - 1));
            fatte = [];
            letto = false;
            q.mostra();
        })
    );
    const apre = q.aggiungi(
            casella('apri la scatola', aperta, v => {
                aperta = v;
                q.mostra();
            })
        ),
        gira = q.aggiungi(
            casella('rovescia i CNOT', rovescia, v => {
                rovescia = v;
                q.mostra();
            })
        );
    return {
        disegna() {
            const C = circuitoSegreto(BIT, segreto, aperta && rovescia),
                restano = candidatiSegreto(BIT, fatte),
                alto = altezzaSchema(BIT + 1, 32),
                coperte = !aperta;
            q.conti([
                ['domande ordinarie', String(fatte.length)],
                ['numeri ancora possibili', String(restano.length)],
                ['lettura dopo una domanda quantistica', letto ? etichetta(BIT, segreto) : '?']
            ]);
            return {
                figura: [
                    schema(C, { passo: 32, stretto: 34, a: 330 }),
                    coperte
                        ? [
                              sv('rect', { x: 126, y: 12, width: 150, height: alto - 24, rx: 8, class: 'scatola-q' }),
                              sv('text', { x: 201, y: alto / 2 + 6, class: 'tacca nome-due' }, 'la scatola')
                          ]
                        : null,
                    sv('text', { x: 346, y: 22, class: 'tacca sinistra' }, 'x, risposta'),
                    ...fatte
                        .slice(-6)
                        .map(([x, r], k) =>
                            sv(
                                'text',
                                { x: 346, y: 44 + 20 * k, class: 'tacca sinistra cifre-q' },
                                `${etichetta(BIT, x)}  ${r}`
                            )
                        )
                ],
                alto,
                bene: letto || restano.length === 1,
                frase: letto
                    ? aperta && rovescia
                        ? 'Con i CNOT rovesciati si vede perché basta una domanda: l’uscita, a 1, copia il segreto sui fili.'
                        : `Una domanda, e i quattro qubit dicono ${etichetta(BIT, segreto)}: è il segreto.`
                    : restano.length === 1
                      ? `Le tue ${fatte.length} domande lasciano un numero solo: ${etichetta(BIT, restano[0])}.`
                      : 'Ogni risposta dice se i bit accesi in comune fra x e il segreto sono pari o dispari.'
            };
        },
        riparti() {
            ({ segreto, domanda, aperta, rovescia } = conf);
            fatte = [];
            letto = false;
            cd.scrivi(domanda);
            apre.querySelector('input').checked = aperta;
            gira.querySelector('input').checked = rovescia;
        },
        stato: () => ({ segreto, fatte: fatte.length, letto, aperta, rovescia })
    };
}
