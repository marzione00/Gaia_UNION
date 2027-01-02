/** Una tabella letta in tre ordini diversi: ogni casella dice se il suo valore era già nella cache. */
import { bilancio, segui, tabella, tempoMedio } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Località: ordine di lettura di una tabella';
export const predefiniti = {
    lato: 16,
    byte: 4,
    ordine: 'righe',
    blocco: 16,
    blocchi: 8,
    quadretto: 4,
    passo: undefined,
    veloce: 1,
    lenta: 100
};

export function apri(q) {
    const { conf } = q;
    let { ordine, blocco, blocchi } = conf,
        passi = [];
    const P = q.passi({ ritmo: 60, nome: 'Letture' });
    const rifai = () => {
        passi = segui(tabella(ordine, conf.lato, conf.lato, conf.byte, conf.quadretto), {
            blocco,
            insiemi: 1,
            vie: blocchi
        });
        P.nuovi(passi.length + 1, conf.passo ?? passi.length);
    };
    const campo = scelta(
        'Ordine',
        [
            ['righe', 'per righe'],
            ['colonne', 'per colonne'],
            ['quadretti', 'a quadretti']
        ],
        ordine,
        v => {
            ordine = v;
            rifai();
            q.mostra();
        }
    );
    q.comandi.append(campo);
    const potenza = { da: x => 2 ** x, a: x => Math.log2(x) },
        corsaB = q.corsa('byte per blocco', blocco, { min: 2, max: 6, ...potenza, al: v => ((blocco = v), rifai()) }),
        corsaN = q.corsa('blocchi nella cache', blocchi, {
            min: 1,
            max: 6,
            ...potenza,
            al: v => ((blocchi = v), rifai())
        });
    const leggi = () => {
        ({ ordine, blocco, blocchi } = conf);
        campo.querySelector('select').value = ordine;
        corsaB.scrivi(blocco);
        corsaN.scrivi(blocchi);
        rifai();
    };
    rifai();

    function disegna() {
        const n = conf.lato,
            w = Math.min(21, (LARGO - 40) / n),
            x0 = (LARGO - w * n) / 2,
            fatti = passi.slice(0, P.i),
            b = bilancio(fatti),
            finita = P.i === passi.length;
        const esiti = Array(n * n).fill('');
        fatti.forEach(p => (esiti[p.indirizzo / conf.byte] = p.esito === 'preso' ? 'preso' : 'mancato'));
        q.conti([
            ['a segno', `${b.preso} su ${P.i}`],
            ['mancati', P.i ? `${b.mancati}, il ${numero(100 * b.quota, 1)}%` : '0'],
            [
                'tempo medio',
                P.i
                    ? `${numero(tempoMedio([{ tempo: conf.veloce, mancati: b.quota }], conf.lenta), 1)} cicli`
                    : 'si parte'
            ],
            ['grandezza della cache', `${blocco * blocchi} byte su ${n * n * conf.byte}`]
        ]);
        return {
            figura: Array.from({ length: n * n }, (_, k) =>
                sv('rect', {
                    x: x0 + (k % n) * w + 0.8,
                    y: 14 + Math.floor(k / n) * w + 0.8,
                    width: w - 1.6,
                    height: w - 1.6,
                    rx: 3,
                    class: `lettura ${esiti[k]} ${!finita && P.i && passi[P.i - 1].indirizzo === k * conf.byte ? 'ora' : ''}`
                })
            ),
            alto: 28 + n * w,
            bene: finita && b.quota <= conf.byte / blocco + 1e-9,
            frase: !finita
                ? 'Verde se il valore era già nella cache, rosso se si è dovuto aspettare la memoria.'
                : ordine === 'righe'
                  ? `In fila, un mancato porta dentro anche i vicini: si aspetta una volta ogni ${blocco / conf.byte} letture.`
                  : b.quota > 0.99
                    ? 'Ogni lettura cade in un blocco diverso, e quando si torna al primo è già uscito: si aspetta sempre.'
                    : `Mancate ${b.mancati} letture su ${n * n}. I blocchi restano abbastanza a lungo da servire più di una volta.`
        };
    }
    return { disegna, riparti: leggi, stato: () => ({ ordine, blocco, blocchi, ...bilancio(passi) }) };
}
