/** Due bit dentro un qubit: Ada agisce sulla sua metà della coppia, la spedisce, e Bruno legge quale dei quattro stati di Bell ha
 * in mano. Con una coppia imperfetta le letture sbagliano e i bit che passano calano. */
import { etichetta, ketTeX, probabilita } from '../../circuiti.js';
import { numero } from '../../calcolo.js';
import { bitSuperdensi, CODIFICHE, coppiaCon, portesuperdense, superdensa } from '../../quantistica.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { schema } from '../registro/schema.js';

export const titolo = 'Codifica superdensa';
export const predefiniti = { messaggio: '10', fedelta: 1, passo: 0 };
const ALTO = 84,
    /** Che cosa significa ogni errore della coppia per le due cifre lette: quali si rovesciano. */
    ROVESCI = [0, 2, 1, 3];

export function apri(q) {
    const { conf } = q;
    let F = conf.fedelta,
        tempi;
    const cf = q.corsa('fedeltà della coppia', F, {
            min: 0.25,
            max: 1,
            passo: 0.01,
            scritto: v => numero(v, 2),
            al: v => (F = v)
        }),
        P = q.passi({ nome: 'Tempi', ritmo: 1500 }),
        parti = () => {
            const n = CODIFICHE[conf.messaggio].length;
            tempi = [0, 2, 2 + n, 4 + n];
            P.nuovi(4, conf.passo);
        };
    parti();
    /** Le probabilità delle quattro letture, con la coppia imperfetta. */
    const letture = () => {
        const giusta = parseInt(conf.messaggio, 2),
            p = [0, 0, 0, 0];
        coppiaCon(F).forEach((peso, k) => (p[giusta ^ ROVESCI[k]] += peso));
        return p;
    };
    return {
        disegna() {
            const s = superdensa(conf.messaggio)[tempi[P.i]],
                fine = P.i === 3,
                p = fine ? letture() : probabilita(s),
                bit = bitSuperdensi(coppiaCon(F));
            q.conti([
                ['qubit spediti da Ada dopo la scelta', P.i >= 3 ? '1' : '0'],
                ['lettura giusta', fine ? percento(F, 0) : 'ancora presto'],
                ['bit che passano per ogni qubit spedito', numero(bit, 3)]
            ]);
            return {
                figura: [
                    schema(
                        { n: 2, porte: portesuperdense(conf.messaggio) },
                        { classe: k => (k >= tempi[P.i] ? 'dopo' : k >= tempi[P.i - 1] ? 'qui' : '') }
                    ),
                    sv(
                        'text',
                        { x: 24, y: ALTO + 22, class: 'tacca sinistra' },
                        fine ? 'che cosa legge Bruno' : 'probabilità, se si leggesse ora'
                    ),
                    ...p.flatMap((v, i) => {
                        const y = ALTO + 32 + 34 * i,
                            suo = etichetta(2, i) === conf.messaggio;
                        return [
                            sv(
                                'text',
                                { x: 40, y: y + 18, class: `tacca cifre-q ${v < 0.005 ? 'spente' : ''}` },
                                etichetta(2, i)
                            ),
                            sv('rect', { x: 64, y, width: 300, height: 26, rx: 4, class: 'corsia-q' }),
                            v > 0.002
                                ? sv('rect', {
                                      x: 64,
                                      y,
                                      width: (300 * v).toFixed(1),
                                      height: 26,
                                      rx: 4,
                                      class: `barra-q ${fine ? (suo ? 'terzo' : 'caso') : 'zero'}`
                                  })
                                : null,
                            sv('text', { x: 374, y: y + 18, class: 'tacca sinistra' }, percento(v, 0))
                        ];
                    })
                ],
                alto: ALTO + 172,
                bene: fine && F === 1,
                frase: [
                    'Due qubit in 0. Ada terrà il qubit 1, Bruno lo 0.',
                    'La coppia è intrecciata, e le due metà partono verso Ada e Bruno. Il messaggio ancora non c’è.',
                    conf.messaggio === '00'
                        ? 'Ada vuole dire 00: lascia stare il suo qubit, e lo spedisce a Bruno.'
                        : `Ada ha scritto ${conf.messaggio} agendo soltanto sul suo qubit, e ora lo spedisce a Bruno.`,
                    F === 1
                        ? 'Bruno ha tutti e due i qubit, disfa il legame e legge due cifre: il messaggio, ogni volta.'
                        : bit > 1
                          ? 'La coppia è imperfetta, e qualche lettura sbaglia: passa comunque più di un bit.'
                          : 'La coppia è troppo rovinata: passa meno di un bit, e un qubit spedito da solo farebbe meglio.'
                ][P.i]
            };
        },
        scritta: () => `\\ket\\psi=${ketTeX(superdensa(conf.messaggio)[tempi[P.i]], 4)}`,
        riparti() {
            F = conf.fedelta;
            cf.scrivi(F);
            parti();
        },
        stato: () => ({
            messaggio: conf.messaggio,
            passo: P.i,
            F,
            letture: letture(),
            bit: bitSuperdensi(coppiaCon(F))
        })
    };
}
