/** Che cosa accende i filtri di una rete addestrata: le mappe dei tre strati davanti a una cifra, e la risposta quando
 * qualcuna delle ultime mappe si spegne. */
import { morbide } from '../../apprendimento.js';
import { NUOVE } from '../../apprendimento/cifre.js';
import { numero } from '../../calcolo.js';
import { guardaFoglio, posa, reteDeiFiltri, uscite, vince } from '../../neurali.js';
import { scelta, sv } from '../comune.js';
import { toccato } from '../piano.js';
import { percento } from '../punti.js';
import { cifra, foglio, righe } from './foglio.js';

export const titolo = 'Mappe di una rete addestrata: attivazione e risposta';
export const predefiniti = { quale: 0, strato: 1, spente: [] };
/** Quante mappe per riga e quanto è largo un quadretto, strato per strato. */
const POSTI = { 1: [4, 8], 2: [4, 8], 3: [5, 6.4] };

export function apri(q) {
    const { conf } = q;
    let { quale, strato } = conf,
        spente = new Set(conf.spente);
    const cq = q.corsa('campione numero', quale, {
            min: 0,
            max: NUOVE.length - 1,
            scritto: v => String(v + 1),
            al: v => (quale = v)
        }),
        menu = scelta(
            'Strato',
            [
                [1, 'primo, 8 mappe'],
                [2, 'secondo, 12 mappe'],
                [3, 'terzo, 20 mappe']
            ],
            strato,
            v => {
                strato = +v;
                q.mostra();
            }
        );
    q.aggiungi(menu);
    const guarda = () => {
        const { mappe, massimi } = guardaFoglio(posa(cifra(quale))),
            { fine } = reteDeiFiltri(),
            tenuti = massimi.map((v, k) => (spente.has(k) ? 0 : v)),
            p = morbide(Array.from(uscite({ strati: [fine], attivazione: 'lineare' }, tenuti)));
        return { mappe: mappe[strato - 1], massimi, p, fine };
    };
    const angolo = k => {
        const [perRiga, lato] = POSTI[strato],
            largo = 12 * lato + 10;
        return [18 + (k % perRiga) * largo, 26 + Math.floor(k / perRiga) * (largo + 6), lato];
    };
    /** Il numero della mappa sotto il dito. */
    const sottoIlDito = (disegno, evento) => {
        const [x, y] = toccato(disegno, evento),
            k = Array.from({ length: 20 }, (_, i) => angolo(i)).findIndex(
                ([a, b, lato]) => x >= a && x <= a + 12 * lato && y >= b && y <= b + 12 * lato
            );
        return k < 0 ? null : [k];
    };
    return {
        disegna() {
            const { mappe, massimi, p, fine } = guarda(),
                forte = Math.max(...mappe.flatMap(m => Array.from(m)), 1e-6),
                detta = vince(p),
                vera = NUOVE[quale].cifra,
                spinge = massimi.map((v, k) => (spente.has(k) ? 0 : v * fine.W[detta * massimi.length + k])),
                capo = vince(spinge);
            q.conti([
                ['cifra vera', String(vera)],
                ['risposta della rete', `${detta}, sicurezza ${percento(p[detta], 0)}`],
                strato === 3
                    ? ['mappa che spinge di più verso la risposta', String(capo + 1)]
                    : ['tono più alto dello strato', numero(forte, 2)],
                ['mappe spente nel terzo strato', String(spente.size)]
            ]);
            return {
                figura: mappe.flatMap((m, k) => {
                    const [x, y, lato] = angolo(k),
                        spenta = strato === 3 && spente.has(k);
                    return [
                        ...foglio(righe(m, 12), x, y, lato, {
                            massimo: forte,
                            classe: spenta ? 'spento' : strato === 3 && k === capo ? 'usato' : ''
                        }),
                        spenta
                            ? sv('path', {
                                  d: `M${x} ${y}l${12 * lato} ${12 * lato}M${x + 12 * lato} ${y}l${-12 * lato} ${12 * lato}`,
                                  class: 'croce-spenta'
                              })
                            : null,
                        sv('text', { x: x + 2, y: y - 4, class: 'tacca sinistra' }, String(k + 1))
                    ];
                }),
                alto: angolo(mappe.length - 1)[1] + 12 * POSTI[strato][1] + 12,
                toccato: strato === 3 ? { valori: sottoIlDito } : null,
                bene: detta === vera,
                frase:
                    strato === 3
                        ? 'Tocca una mappa per spegnerla e guarda se la risposta regge.'
                        : strato === 1
                          ? 'Le prime mappe segnano tratti: bordi in una direzione, tratti pieni, vuoti.'
                          : 'Le mappe del secondo strato combinano i tratti del primo in pezzi di figura.'
            };
        },
        tocca([k]) {
            if (spente.has(k)) spente.delete(k);
            else spente.add(k);
            q.mostra();
        },
        riparti() {
            ({ quale, strato } = conf);
            spente = new Set(conf.spente);
            cq.scrivi(quale);
            menu.querySelector('select').value = String(strato);
        },
        stato: () => {
            const { p } = guarda();
            return {
                quale,
                strato,
                vera: NUOVE[quale].cifra,
                detta: vince(p),
                sicura: Math.max(...p),
                spente: spente.size
            };
        }
    };
}
