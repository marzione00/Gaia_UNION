/** Un messaggio attraversa gli strati: ciascuno aggiunge la sua intestazione, e un messaggio lungo parte a pezzi. */
import { imbusta, STRATI } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Incapsulamento: intestazioni dei quattro strati';
export const predefiniti = { byte: 1000, massimo: 1500, passo: 3 };
const NOMI = ['messaggio', 'segmento', 'pacchetto', 'trama'],
    SCRITTE = ['porte, numero di sequenza', 'indirizzi da capo a capo', 'indirizzi di questo tratto'];

export function apri(q) {
    const { conf } = q;
    let { byte } = conf;
    const P = q.passi({ ritmo: 1200, nome: 'Strati attraversati' }),
        corsa = q.corsa('byte del messaggio', byte, {
            min: 0,
            max: 5,
            passo: 0.1,
            da: x => Math.round(10 ** x),
            a: x => Math.log10(x),
            al: v => (byte = v)
        });
    P.nuovi(4, conf.passo);
    function disegna() {
        const { pezzi, peso, totale, quota } = imbusta(byte, { massimo: conf.massimo }),
            i = P.i,
            primo = pezzi[0];
        q.conti([
            ['trame spedite', String(pezzi.length)],
            ['byte aggiunti a ciascuna', String(peso)],
            ['byte sul filo', String(totale)],
            ['quota utile', `${numero(100 * quota, 1)}%`]
        ]);
        const riga = r => {
            // le intestazioni sono larghe sempre uguali: in scala sparirebbero accanto ai dati
            const attive = STRATI.slice(0, r),
                T = 50,
                larghe = attive.map(() => T).toReversed(),
                coda = r === 3 ? 24 : 0,
                x0 = 14 + (3 - r) * T,
                fine = LARGO - 14 - 24,
                y = 34 + r * 62;
            let x = x0;
            const spento = r > i ? 'dopo' : '';
            return sv(
                'g',
                { class: `busta ${spento}` },
                sv('text', { x: 14, y: y - 7, class: 'nome-dati' }, NOMI[r]),
                r > 0 && sv('text', { x: fine + coda, y: y - 7, class: 'nome-dati destra tenue' }, SCRITTE[r - 1]),
                larghe.flatMap((w, k) => {
                    const s = attive.length - 1 - k,
                        casella = [
                            sv('rect', { x: x + 1, y, width: w - 2, height: 30, rx: 5, class: `tinta-${s + 1}` }),
                            sv('text', { x: x + w / 2, y: y + 20, class: 'dentro' }, `${STRATI[s].testa}`)
                        ];
                    x += w;
                    return casella;
                }),
                sv('rect', { x: 14 + 3 * T + 1, y, width: fine - 14 - 3 * T - 2, height: 30, rx: 5, class: 'tinta-0' }),
                sv(
                    'text',
                    { x: (14 + 3 * T + fine) / 2, y: y + 20, class: 'dentro' },
                    pezzi.length > 1 && r > 0 ? `${primo} di ${byte} byte` : byte === 1 ? '1 byte' : `${byte} byte`
                ),
                coda > 0 && [
                    sv('rect', { x: fine + 1, y, width: coda - 2, height: 30, rx: 5, class: 'tinta-3' }),
                    sv('text', { x: fine + coda / 2, y: y + 20, class: 'dentro' }, '4')
                ]
            );
        };
        return {
            figura: [0, 1, 2, 3].map(riga),
            bene: false,
            frase: [
                'Il messaggio come lo vuole il programma. Vai avanti: ogni strato aggiunge ciò che gli serve.',
                pezzi.length > 1
                    ? `Il messaggio è troppo lungo per una trama: parte in ${pezzi.length} pezzi numerati, e il primo ne porta ${primo} byte.`
                    : 'Il trasporto aggiunge le porte, per sapere a quale programma consegnare, e il numero di sequenza.',
                'La rete aggiunge gli indirizzi di chi manda e di chi riceve: restano gli stessi per tutto il viaggio.',
                'Il collegamento aggiunge gli indirizzi delle due schede vicine e un controllo in coda: a ogni tratto si rifanno.'
            ][i]
        };
    }
    return {
        disegna,
        riparti() {
            ({ byte } = conf);
            corsa.scrivi(byte);
            P.nuovi(4, conf.passo);
        },
        stato: () => ({ byte, passo: P.i, ...imbusta(byte, { massimo: conf.massimo }) })
    };
}
