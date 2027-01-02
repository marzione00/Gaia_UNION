/** File di caselle che cambiano tutte insieme, guardando soltanto le vicine: otto risposte bastano a scrivere la regola. */
import { caso } from '../../algoritmi/ordina.js';
import { cellule } from '../../teorica.js';
import { casella, el, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Automi cellulari elementari';
export const predefiniti = { regola: 110, partenza: 'una', larga: 92, righe: 60 };

export function apri(q) {
    const { conf } = q;
    let { regola } = conf,
        aCaso = conf.partenza === 'caso';
    const spunta = casella('partenza a caso', aCaso, v => {
            aCaso = v;
            q.mostra();
        }),
        corsa = q.corsa('numero della regola', regola, {
            min: 0,
            max: 255,
            al: v => {
                regola = v;
                scrivi();
            }
        }),
        otto = q.aggiungi(el('div', { class: 'lab-terne' }));
    q.comandi.append(spunta);
    /** Le otto terne con la risposta sotto: toccandone una la risposta cambia, e cambia il numero della regola. */
    function scrivi() {
        otto.replaceChildren(
            ...[7, 6, 5, 4, 3, 2, 1, 0].map(k => {
                const quadri = [4, 2, 1].map(b => el('i', { class: k & b ? 'su' : '' })),
                    vale = (regola >> k) & 1;
                return el(
                    'button',
                    {
                        type: 'button',
                        class: 'lab-terna',
                        'aria-label': `${k.toString(2).padStart(3, '0')} diventa ${vale}`,
                        onclick: () => {
                            regola ^= 1 << k;
                            corsa.scrivi(regola);
                            scrivi();
                            q.mostra();
                        }
                    },
                    el('span', {}, quadri),
                    el('span', {}, el('i', { class: vale ? 'su' : '' }))
                );
            })
        );
    }
    scrivi();
    /** La prima riga: una casella accesa a destra, dove la regola 110 ha spazio per crescere, oppure valori a caso. */
    function prima() {
        const r = caso(110);
        return Array.from({ length: conf.larga }, (_, k) =>
            Number(aCaso ? r() < 0.5 : k === (regola & 2 && !(regola & 16) ? conf.larga - 2 : conf.larga >> 1))
        );
    }
    return {
        disegna() {
            const righe = cellule(regola, prima(), conf.righe - 1),
                c = (LARGO - 12) / conf.larga;
            let via = '';
            righe.forEach((r, t) =>
                r.forEach((v, k) => {
                    if (v)
                        via += `M${(6 + k * c).toFixed(1)} ${(6 + t * c).toFixed(1)}h${c.toFixed(2)}v${c.toFixed(2)}h-${c.toFixed(2)}z`;
                })
            );
            q.conti([['regola in binario', regola.toString(2).padStart(8, '0')]]);
            return {
                figura: [
                    sv('rect', { x: 5, y: 5, width: LARGO - 10, height: conf.righe * c + 2, class: 'fondo-cellule' }),
                    sv('path', { d: via || 'M0 0', class: 'cellula' })
                ],
                alto: 12 + conf.righe * c,
                bene: false,
                frase: `Regola ${regola}: ogni riga nasce da quella sopra, tutte le caselle insieme. Tocca una terna per cambiarne la risposta.`
            };
        },
        riparti() {
            ({ regola } = conf);
            aCaso = conf.partenza === 'caso';
            spunta.querySelector('input').checked = aCaso;
            corsa.scrivi(regola);
            scrivi();
        },
        stato: () => ({ regola, aCaso })
    };
}
