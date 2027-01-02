/** Il teletrasporto un tempo alla volta. Tre sezioni della sfera, una per qubit: lo stato lascia il qubit di Ada, resta sospeso
 * finché Ada non legge, e ricompare su quello di Bruno, da rimettere a posto con due porte. */
import { bloch, ketTeX } from '../../circuiti.js';
import { numero } from '../../calcolo.js';
import { teletrasporto } from '../../quantistica.js';
import { Sezione } from '../miscele/sezione.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { altezzaSchema, schema } from '../registro/schema.js';

export const titolo = 'Teletrasporto di uno stato';
export const predefiniti = { stato: 60, esito: [1, 1], passo: 0 };
const ALTO = altezzaSchema(3, 32),
    CY = ALTO + 68,
    S = [380, 230, 80].map(x => new Sezione(x, CY, 40)),
    /** Le porte del disegno, con il momento in cui entrano in scena. */
    PORTE = [
        { p: 'H', su: [1], con: [], quando: 1 },
        { p: 'X', su: [0], con: [1], quando: 1 },
        { p: 'X', su: [1], con: [2], quando: 2 },
        { p: 'H', su: [2], con: [], quando: 3 },
        { p: 'M', nome: 'M', su: [2], con: [], quando: 4 },
        { p: 'M', nome: 'M', su: [1], con: [], quando: 4 },
        // le due correzioni aspettano le cifre lette: il filo scende dal qubit che le ha date
        { p: 'M', nome: 'X', su: [0], con: [1], quando: 5 },
        { p: 'M', nome: 'Z', su: [0], con: [2], quando: 6 }
    ];

export function apri(q) {
    const { conf } = q;
    let gradi = conf.stato;
    const cg = q.corsa('stato da spedire, gradi dalla verticale', gradi, {
            min: 0,
            max: 355,
            passo: 5,
            scritto: v => `${numero(v, 0)}°`,
            al: v => (gradi = v)
        }),
        P = q.passi({ nome: 'Tempi', ritmo: 1700 }),
        // oltre mezzo giro l'angolo della sfera torna indietro dall'altra parte: fase di mezzo giro
        tutti = () =>
            gradi <= 180
                ? teletrasporto((gradi * Math.PI) / 180, 0, conf.esito)
                : teletrasporto(((360 - gradi) * Math.PI) / 180, Math.PI, conf.esito);
    P.nuovi(7, conf.passo);
    return {
        disegna() {
            const passi = tutti(),
                { s } = passi[P.i],
                i = P.i,
                [m2, m1] = conf.esito,
                spedito = bloch(passi[0].s, 2),
                v = [0, 1, 2].map(k => bloch(s, k)),
                quanto = (1 + v[0].reduce((t, x, k) => t + x * spedito[k], 0)) / 2,
                saltata = g => (g.quando === 5 && !m1) || (g.quando === 6 && !m2);
            q.conti([
                ['bit spediti da Ada a Bruno', i >= 5 ? '2' : '0'],
                ['somiglianza fra il qubit di Bruno e lo stato da spedire', percento(quanto, 0)],
                ['probabilità di queste letture', i >= 4 ? '25%' : 'ancora presto']
            ]);
            return {
                figura: [
                    schema(
                        { n: 3, porte: PORTE },
                        {
                            passo: 32,
                            ket: false,
                            classe: k => {
                                const g = PORTE[k];
                                return g.quando > i || saltata(g) ? 'dopo' : g.quando === i ? 'qui' : '';
                            }
                        }
                    ),
                    ...[2, 1, 0].flatMap(k => [
                        ...S[k].fondo(),
                        S[k].freccia(spedito, 'ombra'),
                        Math.hypot(...v[k]) > 0.02
                            ? S[k].freccia(v[k], k === 0 && i === 6 ? 'totale' : '')
                            : S[k].pallino([0, 0, 0], 'due', 4),
                        sv(
                            'text',
                            { x: S[k].cx, y: CY + 80, class: 'tacca' },
                            ['qubit 0, Bruno', 'qubit 1, Ada', 'qubit 2, Ada'][k]
                        )
                    ])
                ],
                alto: CY + 94,
                bene: i === 6,
                frase: [
                    'Lo stato da spedire sta sul qubit 2 di Ada. Gli altri due qubit sono in 0.',
                    'I qubit 1 e 0 sono intrecciati: presi da soli non hanno direzione, e le loro frecce sono un punto.',
                    'Ada lega il suo stato alla coppia con una CNOT. La freccia di Bruno resta un punto.',
                    'Una porta H sul qubit 2, e Ada è pronta a leggere. A Bruno ancora non è arrivato nulla.',
                    `Ada ha letto ${m2}${m1}. Il qubit di Bruno ha una direzione, ${m2 || m1 ? 'e per ora è quella sbagliata' : 'e per caso è già quella giusta'}.`,
                    m1
                        ? 'Ada telefona le sue due cifre. La seconda è 1, e Bruno applica X.'
                        : 'Ada telefona le sue due cifre. La seconda è 0, e Bruno lascia stare X.',
                    `La prima cifra è ${m2}${m2 ? ', e Bruno applica Z' : ', e Bruno lascia stare Z'}. Lo stato è sul qubit 0, e sul qubit 2 è sparito.`
                ][i]
            };
        },
        scritta: () => `\\ket\\psi=${ketTeX(tutti()[P.i].s, 8)}`,
        riparti() {
            gradi = conf.stato;
            cg.scrivi(gradi);
            P.nuovi(7, conf.passo);
        },
        stato() {
            const passi = tutti();
            return {
                gradi,
                esito: [...conf.esito],
                passo: P.i,
                spedito: bloch(passi[0].s, 2),
                bruno: bloch(passi[P.i].s, 0)
            };
        }
    };
}
