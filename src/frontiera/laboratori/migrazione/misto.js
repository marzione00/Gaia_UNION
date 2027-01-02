/** I byte di una stretta di mano TLS 1.3, pacchetto per pacchetto, secondo lo scambio di chiavi e la firma dei certificati: dove
 * pesa il passaggio, e quando serve un viaggio in più. */
import { numero } from '../../calcolo.js';
import { FIRME, SCAMBI, stretta } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Stretta di mano ibrida';
export const predefiniti = { scambio: 'X25519MLKEM768', firma: 'ECDSA P-256', viaggio: 80 };
const PACCO = 1460,
    PRIMI = 10,
    [L, H, PER_RIGA] = [34, 20, 12];

export function apri(q) {
    const { conf } = q;
    let { scambio, firma, viaggio } = conf;
    const cv = q.corsa('andata e ritorno della rete', viaggio, {
            min: 5,
            max: 300,
            passo: 5,
            scritto: v => `${numero(v, 0)} ms`,
            al: v => (viaggio = v)
        }),
        cs = scelta(
            'Scambio',
            Object.keys(SCAMBI).map(n => [n, n]),
            scambio,
            v => {
                scambio = v;
                q.mostra();
            }
        ),
        cf = scelta(
            'Firma',
            Object.keys(FIRME).map(n => [n, n]),
            firma,
            v => {
                firma = v;
                q.mostra();
            }
        );
    q.comandi.append(cs, cf);
    return {
        disegna() {
            const S = stretta({ scambio, firma }),
                V = stretta({ scambio: 'X25519', firma: 'ECDSA P-256' }),
                ibrido = scambio !== 'X25519',
                nuova = /DSA-\d/.test(firma),
                pacchetti = (byte, y, classe) =>
                    Array.from({ length: Math.ceil(byte / PACCO) }, (_, k) => {
                        const pieno = Math.min(1, (byte - k * PACCO) / PACCO),
                            [x, yy] = [20 + (L + 2) * (k % PER_RIGA), y + (H + 4) * Math.floor(k / PER_RIGA)];
                        return [
                            sv('rect', { x, y: yy, width: L, height: H, rx: 3, class: 'corsia-q' }),
                            sv('rect', {
                                x,
                                y: yy,
                                width: (L * pieno).toFixed(1),
                                height: H,
                                rx: 3,
                                class: `barra-q ${k >= PRIMI ? 'uno' : classe}`
                            })
                        ];
                    }).flat();
            q.conti([
                ['byte spediti dal cliente', numero(S.cliente, 0)],
                ['byte spediti dal servizio', numero(S.server, 0)],
                ['in più rispetto a oggi', percento((S.cliente + S.server) / (V.cliente + V.server) - 1, 0)],
                ['attesa prima del primo dato', `${numero(viaggio * S.giri, 0)} ms`]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 20, y: 22, class: 'tacca sinistra' },
                        `dal cliente: ${S.pacchettiCliente === 1 ? 'un pacchetto' : `${S.pacchettiCliente} pacchetti`}`
                    ),
                    ...pacchetti(S.cliente, 30, 'zero'),
                    sv(
                        'text',
                        { x: 20, y: 82, class: 'tacca sinistra' },
                        `dal servizio: ${S.pacchettiServer === 1 ? 'un pacchetto' : `${S.pacchettiServer} pacchetti`}`
                    ),
                    ...pacchetti(S.server, 90, 'terzo'),
                    ...[
                        [
                            'le conversazioni registrate oggi',
                            ibrido,
                            'protette da chi avrà la macchina',
                            'leggibili quando arriverà la macchina'
                        ],
                        [
                            'l’identità del servizio',
                            nuova,
                            'al sicuro anche dopo',
                            'falsificabile quando arriverà la macchina'
                        ]
                    ].flatMap(([nome, va, si, no], k) => [
                        sv('circle', { cx: 28, cy: 196 + 42 * k, r: 7, class: `luce-tre ${va ? 'verde' : 'rossa'}` }),
                        sv('text', { x: 44, y: 192 + 42 * k, class: 'tacca sinistra' }, nome),
                        sv(
                            'text',
                            { x: 44, y: 209 + 42 * k, class: `tacca sinistra ${va ? 'esito-si' : 'esito-no'}` },
                            va ? si : no
                        )
                    ]),
                    S.giri > 1
                        ? sv(
                              'text',
                              { x: 20, y: 172, class: 'tacca sinistra nome-due' },
                              'gialli: partono dopo una risposta del cliente'
                          )
                        : null
                ],
                alto: 262,
                bene: ibrido,
                frase: !ibrido
                    ? 'Lo scambio è quello di prima: chi registra oggi potrà leggere domani.'
                    : S.giri === 1
                      ? 'Lo scambio ibrido pesa due chilobyte, e la rete quasi non se ne accorge.'
                      : 'Le firme nuove superano il primo invio: il servizio aspetta una risposta, e l’attesa raddoppia.'
            };
        },
        riparti() {
            ({ scambio, firma, viaggio } = conf);
            cv.scrivi(viaggio);
            cs.querySelector('select').value = scambio;
            cf.querySelector('select').value = firma;
        },
        stato: () => ({ scambio, firma, viaggio, ...stretta({ scambio, firma }) })
    };
}
