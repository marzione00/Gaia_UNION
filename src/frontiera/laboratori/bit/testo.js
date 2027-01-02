/** Un testo in UTF-8: ogni carattere ha un numero, e il numero si distribuisce su uno, due, tre o quattro byte. */
import { esadecimale, utf8 } from '../../sistemi.js';
import { el, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Codifica UTF-8: dal carattere ai byte';
export const predefiniti = { testo: 'caffè', scelto: 4 };

export function apri(q) {
    const { conf } = q;
    let { testo, scelto } = conf;
    const campo = el('input', {
            type: 'text',
            value: testo,
            maxlength: 16,
            'aria-label': 'Testo da codificare',
            oninput: () => {
                testo = campo.value || ' ';
                scelto = Math.min(scelto, [...testo].length - 1);
                q.mostra();
            }
        }),
        righe = el('tbody'),
        tabella = el(
            'table',
            { class: 'lab-righe' },
            el(
                'thead',
                {},
                el(
                    'tr',
                    {},
                    ['carattere', 'numero', 'byte'].map(t => el('th', { scope: 'col' }, t))
                )
            ),
            righe
        );
    q.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'Testo'), campo));
    q.aggiungi(el('div', { class: 'lab-scorre' }, tabella), 'lato');

    function disegna() {
        const C = utf8(testo),
            c = C[scelto],
            quanti = c.byte.length,
            tutti = C.reduce((s, x) => s + x.byte.length, 0),
            utili = c.byte.map(b => 8 - b.prefisso),
            lato = 13.2,
            largoByte = 8 * lato;
        righe.replaceChildren(
            ...C.map((x, k) =>
                el(
                    'tr',
                    {
                        tabindex: '0',
                        class: k === scelto ? 'qui' : '',
                        'aria-selected': String(k === scelto),
                        onclick: () => {
                            scelto = k;
                            q.mostra();
                        },
                        onkeydown: e => {
                            if (e.key !== 'Enter' && e.key !== ' ') return;
                            e.preventDefault();
                            scelto = k;
                            q.mostra();
                        }
                    },
                    el('td', {}, x.carattere === ' ' ? '␣' : x.carattere),
                    el('td', {}, `U+${x.punto.toString(16).toUpperCase().padStart(4, '0')}`),
                    el('td', {}, x.byte.map(b => esadecimale(b.bit)).join(' '))
                )
            )
        );
        q.conti([
            ['caratteri', String(C.length)],
            ['byte in tutto', String(tutti)]
        ]);
        const numero = c.punto.toString(2).padStart(
            utili.reduce((s, x) => s + x, 0),
            '0'
        );
        let da = 0;
        const sinistra = (LARGO - quanti * largoByte - (quanti - 1) * 8) / 2;
        return {
            figura: [
                sv('text', { x: LARGO / 2, y: 40, class: 'glifo' }, c.carattere === ' ' ? '␣' : c.carattere),
                sv('text', { x: LARGO / 2, y: 74, class: 'conto-fila piccola' }, `${c.punto} = ${numero}`),
                c.byte.map((b, i) => {
                    const x0 = sinistra + i * (largoByte + 8),
                        inizio = da;
                    da += utili[i];
                    return [
                        sv('path', {
                            d: `M${LARGO / 2 + (inizio + utili[i] / 2 - numero.length / 2) * 9} 84C${LARGO / 2} 110 ${x0 + largoByte / 2} 104 ${x0 + largoByte / 2} 130`,
                            class: `legame-bit tinta-${i}`
                        }),
                        [...b.bit].map((v, k) =>
                            sv(
                                'g',
                                {
                                    class: `bit ${v === '1' ? 'acceso' : ''} ${k < b.prefisso ? 'segnale' : `tinta-${i}`}`
                                },
                                sv('rect', { x: x0 + k * lato + 0.6, y: 134, width: lato - 1.2, height: 30, rx: 3 }),
                                sv('text', { x: x0 + k * lato + lato / 2, y: 154, class: 'cifra piccolo' }, v)
                            )
                        ),
                        sv('text', { x: x0 + largoByte / 2, y: 186, class: 'esito-fila' }, esadecimale(b.bit))
                    ];
                })
            ],
            bene: false,
            frase:
                quanti === 1
                    ? 'Numero sotto 128: un byte solo, uguale a quello del vecchio ASCII. Il primo bit è zero.'
                    : `Il primo byte comincia con ${'1'.repeat(quanti)}0 e dice di leggere ${quanti} byte; gli altri cominciano con 10. I bit grigi sono segnaletica.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ testo, scelto } = conf);
            campo.value = testo;
        },
        stato: () => ({ testo, byte: utf8(testo).flatMap(c => c.byte.map(b => parseInt(b.bit, 2))) })
    };
}
