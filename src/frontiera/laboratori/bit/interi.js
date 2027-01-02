/** Una fila di bit come numero: ogni posto ha un peso, e con il segno il primo pesa in negativo. */
import { conSegno, esadecimale, pesi, senzaSegno } from '../../sistemi.js';
import { casella, pulsante, el, sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { fila, ribalta, tocco } from './fila.js';

export const titolo = 'Interi: lettura con e senza segno';
export const predefiniti = { bit: '00101101', segno: false };
const Y = 58;

export function apri(q) {
    const { conf } = q;
    let { bit, segno } = conf;
    const spunta = casella('con il segno', segno, v => {
        segno = v;
        q.mostra();
    });
    q.comandi.append(spunta);
    const muovi = (nome, passo) =>
        pulsante(nome, () => {
            const n = 2 ** bit.length;
            bit = ((senzaSegno(bit) + passo + n) % n).toString(2).padStart(bit.length, '0');
            q.mostra();
        });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            muovi('− 1', -1),
            muovi('+ 1', 1),
            pulsante('Ribalta tutti', () => {
                bit = [...bit].map(b => (b === '1' ? '0' : '1')).join('');
                q.mostra();
            })
        )
    );

    function disegna() {
        const P = pesi(bit.length, segno),
            accesi = P.filter((_, k) => bit[k] === '1'),
            valore = segno ? conSegno(bit) : senzaSegno(bit),
            conto = accesi.length
                ? accesi.map((p, k) => (k ? (p < 0 ? ' − ' : ' + ') : p < 0 ? '−' : '') + Math.abs(p)).join('')
                : '0';
        q.conti([
            ['senza segno', String(senzaSegno(bit))],
            ['con il segno', String(conSegno(bit)).replace('-', '−')],
            ['in esadecimale', `0x${esadecimale(bit)}`],
            [
                'valori possibili',
                segno ? `da −${2 ** (bit.length - 1)} a ${2 ** (bit.length - 1) - 1}` : `da 0 a ${2 ** bit.length - 1}`
            ]
        ]);
        return {
            figura: [
                fila(bit, Y, {
                    tinta: k => (segno && k === 0 ? 'tinta-4' : 'tinta-0'),
                    sopra: k => String(P[k]).replace('-', '−')
                }),
                Array.from({ length: bit.length / 4 }, (_, k) => {
                    const lato = Math.min(46, (LARGO - 24) / bit.length),
                        x = (LARGO - lato * bit.length) / 2 + lato * 4 * k;
                    return [
                        sv('path', { d: `M${x + 5} 118v7h${4 * lato - 10}v-7`, class: 'graffa' }),
                        sv(
                            'text',
                            { x: x + 2 * lato, y: 148, class: 'esito-fila' },
                            esadecimale(bit.slice(4 * k, 4 * k + 4))
                        )
                    ];
                }),
                sv(
                    'text',
                    { x: LARGO / 2, y: 200, class: 'conto-fila' },
                    `${conto} = ${String(valore).replace('-', '−')}`
                )
            ],
            bene: false,
            frase: segno
                ? bit[0] === '1'
                    ? 'Il primo bit è acceso e pesa in negativo: tutti gli altri insieme non arrivano a compensarlo.'
                    : 'Il primo bit è spento: il numero è lo stesso nelle due letture.'
                : 'Tocca una casella per accenderla o spegnerla: ogni posto vale il doppio di quello alla sua destra.',
            toccato: tocco(bit.length, [Y])
        };
    }
    return {
        disegna,
        riparti() {
            ({ bit, segno } = conf);
            spunta.querySelector('input').checked = segno;
        },
        tocca([, k]) {
            bit = ribalta(bit, k);
        },
        stato: () => ({ bit, segno, valore: segno ? conSegno(bit) : senzaSegno(bit) })
    };
}
