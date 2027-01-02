/** Il lavoro di un attacco, in potenze di due, per le categorie di sicurezza del NIST: una macchina ordinaria contro una
 * quantistica che può lavorare in fila soltanto per un certo numero di porte. */
import { numero } from '../../calcolo.js';
import { CATEGORIE, porteQuantistiche } from '../../quantistica.js';
import { sv } from '../comune.js';
import { aDieci, durata } from '../periodo/misure.js';

export const titolo = 'Categorie di sicurezza e profondità dei circuiti';
export const predefiniti = { profondita: 64, nanosecondi: 1000 };
const SCELTE = CATEGORIE.filter(c => c.quantistico),
    [DA, LARGA, MASSIMO] = [92, 300, 300],
    alta = v => (LARGA * v) / MASSIMO,
    due = v => `2^${numero(v, 0)}`;

export function apri(q) {
    const { conf } = q;
    let { profondita, nanosecondi } = conf;
    const cp = q.corsa('porte in fila, al massimo', profondita, {
            min: 30,
            max: 100,
            passo: 2,
            scritto: due,
            al: v => (profondita = v)
        }),
        cn = q.corsa('durata di una porta', nanosecondi, {
            min: 0,
            max: 4,
            da: x => 10 ** x,
            a: v => Math.log10(v),
            scritto: v => durata(v * 1e-9),
            al: v => (nanosecondi = v)
        });
    return {
        disegna() {
            const secondi = 2 ** profondita * nanosecondi * 1e-9,
                Q = SCELTE.map(c => porteQuantistiche(c.quantistico, profondita)),
                vince = SCELTE.map((c, k) => Q[k] < c.ordinario),
                macchine = Math.max(0, Q[0] - profondita);
            q.conti([
                [
                    'quanto lavora ogni macchina',
                    secondi > 3.156e13 ? `${aDieci(Math.log10(secondi / 3.156e7))} anni` : durata(secondi)
                ],
                ['macchine quantistiche per AES-128', macchine < 0.5 ? 'una' : due(macchine)],
                ['porte in tutto per AES-128', due(Q[0])],
                ['un attacco ordinario ad AES-128', due(SCELTE[0].ordinario)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, 'porte per riuscire, in potenze di due'),
                    ...SCELTE.flatMap((c, k) => {
                        const y = 34 + 74 * k,
                            barra = (dy, v, classe) => [
                                sv('rect', {
                                    x: DA,
                                    y: y + dy,
                                    width: alta(v).toFixed(1),
                                    height: 18,
                                    rx: 3,
                                    class: `barra-q ${classe}`
                                }),
                                sv(
                                    'text',
                                    { x: DA + alta(v) + 8, y: y + dy + 14, class: 'tacca sinistra' },
                                    numero(v, 0)
                                )
                            ];
                        return [
                            sv('text', { x: 14, y: y + 20, class: 'tacca sinistra' }, `categoria ${c.categoria}`),
                            sv('text', { x: 14, y: y + 38, class: 'tacca sinistra' }, c.come),
                            ...barra(0, c.ordinario, 'zero'),
                            ...barra(21, Q[k], 'uno'),
                            ...barra(42, c.mlkem, 'caso')
                        ];
                    }),
                    sv('text', { x: 14, y: 270, class: 'tacca sinistra nome-uno' }, 'ordinario'),
                    sv('text', { x: 104, y: 270, class: 'tacca sinistra nome-due' }, 'quantistico, con Grover'),
                    sv('text', { x: 446, y: 270, class: 'tacca destra' }, 'grigio: ML-KEM, ordinario')
                ],
                alto: 282,
                bene: !vince.some(Boolean),
                frase: !vince[0]
                    ? 'Con macchine che lavorano così poco in fila, la ricerca quantistica costa quanto quella ordinaria.'
                    : secondi > 3.156e10
                      ? 'Sulla carta la macchina quantistica vince. Dovrebbe però lavorare senza sosta per più di mille anni.'
                      : 'La macchina quantistica fa meno porte: ognuna costa però molto più di una porta ordinaria.'
            };
        },
        riparti() {
            ({ profondita, nanosecondi } = conf);
            cp.scrivi(profondita);
            cn.scrivi(nanosecondi);
        },
        stato: () => ({
            profondita,
            nanosecondi,
            secondi: 2 ** profondita * nanosecondi * 1e-9,
            porte: SCELTE.map(c => porteQuantistiche(c.quantistico, profondita))
        })
    };
}
